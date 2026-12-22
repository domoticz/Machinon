import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

/* Plain browser script: run the SHIPPING file in a vm context with a stand-in
   for jQuery UI's touch-punched mouse widget, and drive the wrapped handlers. */
const SRC = readFileSync("src/js/touch-scroll-guard.js", "utf8");

function rig(isDimmer) {
    const calls = [];
    const proto = {
        _touchStart() { calls.push("start"); },
        _touchMove() { calls.push("move"); },
        _touchEnd() { calls.push("end"); }
    };
    const docListeners = {};
    const document = { addEventListener(type, fn) { docListeners[type] = fn; } };
    const jq = { ui: { mouse: { prototype: proto } } };
    const ctx = vm.createContext({ console, Event, document, window: { jQuery: jq }, jQuery: jq, $: jq });
    vm.runInContext(SRC, ctx, { filename: "src/js/touch-scroll-guard.js" });
    const elListeners = {};
    const widget = Object.create(proto);
    widget.element = [{
        classList: { contains: (c) => isDimmer && c === "dimslider" },
        addEventListener(type, fn) { elListeners[type] = fn; }
    }];
    return { calls, widget, docListeners, elListeners };
}

const ev = (x, y, extra) => ({ cancelable: true, touches: [{}], changedTouches: [{ clientX: x, clientY: y }], ...extra });

test("a vertical scroll never reaches the slider, even when it turns sideways later", () => {
    const { calls, widget } = rig(true);
    widget._touchStart(ev(100, 100));
    widget._touchMove(ev(101, 80));
    widget._touchMove(ev(200, 80));
    widget._touchEnd(ev(200, 80));
    assert.deepEqual(calls, []);
});

test("a tap sets the level on release", () => {
    const { calls, widget } = rig(true);
    widget._touchStart(ev(100, 100));
    assert.deepEqual(calls, []);
    widget._touchMove(ev(103, 102));
    widget._touchEnd(ev(103, 102));
    assert.deepEqual(calls, ["start", "end"]);
});

test("a sideways drag slides from the moment the direction is known", () => {
    const { calls, widget } = rig(true);
    widget._touchStart(ev(100, 100));
    widget._touchMove(ev(112, 102));
    widget._touchMove(ev(130, 160));
    widget._touchEnd(ev(130, 160));
    assert.deepEqual(calls, ["start", "move", "move", "end"]);
});

test("a move the browser no longer lets us cancel is its scroll", () => {
    const { calls, widget } = rig(true);
    widget._touchStart(ev(100, 100));
    widget._touchMove(ev(112, 100, { cancelable: false }));
    widget._touchEnd(ev(112, 100));
    assert.deepEqual(calls, []);
});

test("a second finger abandons the gesture", () => {
    const { calls, widget } = rig(true);
    widget._touchStart(ev(100, 100));
    widget._touchStart(ev(150, 100, { touches: [{}, {}] }));
    widget._touchEnd(ev(150, 100));
    assert.deepEqual(calls, []);
});

test("a cancelled touch does nothing before a drag and ends a running one", () => {
    const a = rig(true);
    a.widget._touchStart(ev(100, 100));
    a.elListeners.touchcancel(ev(100, 100));
    assert.deepEqual(a.calls, []);
    const b = rig(true);
    b.widget._touchStart(ev(100, 100));
    b.widget._touchMove(ev(120, 100));
    b.elListeners.touchcancel(ev(120, 100));
    assert.deepEqual(b.calls, ["start", "move", "end"]);
});

test("jQuery-wrapped events (older Domoticz) are read through originalEvent", () => {
    const { calls, widget } = rig(true);
    widget._touchStart({ originalEvent: ev(100, 100) });
    widget._touchMove({ originalEvent: ev(100, 70) });
    widget._touchEnd({ originalEvent: ev(100, 70) });
    assert.deepEqual(calls, []);
});

test("other jQuery UI widgets keep their own touch handling", () => {
    const { calls, widget } = rig(false);
    widget._touchStart(ev(100, 100));
    widget._touchMove(ev(100, 60));
    widget._touchEnd(ev(100, 60));
    assert.deepEqual(calls, ["start", "move", "end"]);
});

function rangeRig() {
    const r = rig(true);
    const fired = [];
    const input = { value: "65", closest: () => input, dispatchEvent: (e) => fired.push(e.type) };
    const at = (x, y, extra) => ({ ...ev(x, y, extra), target: input, stopPropagation() { fired.push("stopped"); } });
    return { d: r.docListeners, input, fired, at };
}

test("a scroll over a Quick Actions range restores its value and hides the release from core", () => {
    const { d, input, fired, at } = rangeRig();
    d.touchstart(at(100, 100));
    input.value = "82";
    d.touchmove(at(100, 70));
    d.touchend(at(100, 70));
    assert.equal(input.value, "65");
    assert.deepEqual(fired, ["input", "stopped"]);
});

test("a tap or sideways drag on a Quick Actions range is left to core", () => {
    for (const end of [[100, 100], [140, 104]]) {
        const { d, input, fired, at } = rangeRig();
        d.touchstart(at(100, 100));
        input.value = "82";
        d.touchmove(at(...end));
        d.touchend(at(...end));
        assert.equal(input.value, "82");
        assert.deepEqual(fired, []);
    }
});
