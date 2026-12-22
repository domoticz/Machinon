/* touch-scroll-guard.js - a scroll that starts on a dimmer only scrolls.

   Buttons, icons and toggles act on a click, which a browser never fires after
   a scroll. Dimmers do not wait for one:

   - Card sliders (.dimslider) are jQuery UI sliders driven by core's
     touch-punch, which turns the touchstart itself into a mousedown: the level
     jumps to the finger and the scroll is blocked.
   - The Dynamic Dashboard's range inputs (.dd-qa-dim-range-h) move on touchstart
     in Chromium, and core sends their level on every touchend.

   Both wait here until the gesture shows what it is: up or down is a scroll and
   sends nothing, sideways is a drag, and a release without movement is a tap.
   There is no timer, so a tap acts on release. css/cards.css gives the sliders
   touch-action: pan-y, without which the browser could not start the scroll. */

/* Travel in px before a gesture has a direction; less is a tap. */
var DZ_TOUCH_SLOP = 8;

/* dx/dy: travel since touchstart. A move that cannot be cancelled belongs to a
   scroll the browser has already started. */
function dzTouchIntent(dx, dy, cancelable) {
    if (!cancelable) return "scroll";
    if (Math.max(Math.abs(dx), Math.abs(dy)) < DZ_TOUCH_SLOP) return "pending";
    return Math.abs(dx) > Math.abs(dy) ? "drag" : "scroll";
}

function dzTouchGesture(touchEvent) {
    var t = touchEvent.changedTouches[0];
    return { x: t.clientX, y: t.clientY, intent: touchEvent.touches.length > 1 ? "scroll" : "pending" };
}

/* The first direction is final: a scroll that later drifts sideways stays one. */
function dzTouchTrack(gesture, touchEvent) {
    if (gesture.intent !== "pending") return;
    var t = touchEvent.changedTouches[0];
    gesture.intent = touchEvent.touches.length > 1
        ? "scroll"
        : dzTouchIntent(t.clientX - gesture.x, t.clientY - gesture.y, touchEvent.cancelable);
}

/* touch-punch binds these prototype methods as each widget is created, so the
   wrap has to be in place before the first card renders; THEME_MODULES run
   before Angular boots. Older touch-punch builds pass a jQuery event. */
function dzPatchSliderTouch() {
    var proto = window.jQuery && window.jQuery.ui && window.jQuery.ui.mouse && window.jQuery.ui.mouse.prototype;
    if (!proto || !proto._touchStart || !proto._touchMove || !proto._touchEnd) return;
    var start = proto._touchStart, move = proto._touchMove, end = proto._touchEnd;

    function isDimmer(widget) {
        return widget.element[0].classList.contains("dimslider");
    }

    proto._touchStart = function (event) {
        if (!isDimmer(this)) return start.call(this, event);
        var self = this;
        if (!self._dzCancelBound) {
            self._dzCancelBound = true;
            /* touch-punch has no touchcancel handler, and its "a widget is being
               dragged" flag is global: a drag that never ends blocks them all. */
            self.element[0].addEventListener("touchcancel", function (e) {
                var gesture = self._dzTouch;
                self._dzTouch = null;
                if (gesture && gesture.intent === "drag") end.call(self, e);
            });
        }
        if (self._dzTouch && self._dzTouch.intent === "drag") return;
        self._dzTouch = dzTouchGesture(event.originalEvent || event);
    };

    proto._touchMove = function (event) {
        if (!isDimmer(this)) return move.call(this, event);
        var gesture = this._dzTouch;
        if (!gesture) return;
        var wasPending = gesture.intent === "pending";
        dzTouchTrack(gesture, event.originalEvent || event);
        if (gesture.intent !== "drag") return;
        if (wasPending) start.call(this, event);
        move.call(this, event);
    };

    proto._touchEnd = function (event) {
        if (!isDimmer(this)) return end.call(this, event);
        var gesture = this._dzTouch;
        this._dzTouch = null;
        if (!gesture || gesture.intent === "scroll") return;
        if (gesture.intent === "pending") start.call(this, event);
        end.call(this, event);
    };
}

/* Capture phase on document, because core's own touchend listener sits on the
   input. All passive: nothing here may hold up a scroll. */
function dzGuardRangeTouch() {
    var gesture = null;
    var opts = { capture: true, passive: true };

    document.addEventListener("touchstart", function (e) {
        var input = e.target.closest && e.target.closest(".dd-qa-dim-range-h");
        if (gesture && input === gesture.input && e.touches.length > 1) {
            if (gesture.intent === "pending") gesture.intent = "scroll";
            return;
        }
        gesture = input ? dzTouchGesture(e) : null;
        if (gesture) {
            gesture.input = input;
            gesture.value = input.value;
        }
    }, opts);

    document.addEventListener("touchmove", function (e) {
        if (gesture) dzTouchTrack(gesture, e);
    }, opts);

    function finish(e) {
        var done = gesture;
        gesture = null;
        if (!done || done.intent !== "scroll") return;
        if (done.input.value !== done.value) {
            done.input.value = done.value;
            done.input.dispatchEvent(new Event("input", { bubbles: true }));
        }
        e.stopPropagation();
    }
    document.addEventListener("touchend", finish, opts);
    document.addEventListener("touchcancel", finish, opts);
}

dzPatchSliderTouch();
dzGuardRangeTouch();
