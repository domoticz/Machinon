var DZ_TOUCH_SLOP = 8;
function dzTouchIntent(dx, dy, cancelable) {
if (!cancelable) return "scroll";
if (Math.max(Math.abs(dx), Math.abs(dy)) < DZ_TOUCH_SLOP) return "pending";
return Math.abs(dx) > Math.abs(dy) ? "drag" : "scroll";
}
function dzTouchGesture(touchEvent) {
var t = touchEvent.changedTouches[0];
return { x: t.clientX, y: t.clientY, intent: touchEvent.touches.length > 1 ? "scroll" : "pending" };
}
function dzTouchTrack(gesture, touchEvent) {
if (gesture.intent !== "pending") return;
var t = touchEvent.changedTouches[0];
gesture.intent = touchEvent.touches.length > 1
? "scroll"
: dzTouchIntent(t.clientX - gesture.x, t.clientY - gesture.y, touchEvent.cancelable);
}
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
