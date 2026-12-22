import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = vm.createContext({});
vm.runInContext(readFileSync("src/js/color-field.js", "utf8"), ctx, { filename: "src/js/color-field.js" });
const { dzColorFieldFromHex: fromHex, dzColorFieldPickHs: pickHs, dzColorFieldHex: toHex, dzColorFieldParseHex: parse } = ctx;

test("a hex value survives the round trip through hue, saturation and brightness", () => {
    for (const hex of ["#000000", "#FFFFFF", "#3B2F2A", "#22272E", "#010203", "#E0555A", "#777777"]) {
        assert.equal(toHex(fromHex(null, hex)), hex);
    }
});

test("only six hex digits are a colour", () => {
    assert.equal(parse(" 3b2f2a "), "#3B2F2A");
    for (const bad of ["", null, "red", "#12", "#12345G", "#1234567"]) {
        assert.equal(parse(bad), null);
        assert.equal(fromHex({ h: 0.5, s: 1, v: 1 }, bad), null);
    }
});

test("dimming to black and back keeps the hue and the saturation", () => {
    const blue = fromHex(null, "#3B7DD8");
    const black = fromHex({ ...blue, v: 0 }, "#000000");
    assert.equal(toHex({ ...black, v: blue.v }), "#3B7DD8");
    const typed = fromHex(blue, "#000000");
    assert.equal(typed.h, blue.h);
    assert.equal(typed.s, blue.s);
});

test("a grey keeps the hue the wheel stood on", () => {
    const blue = fromHex(null, "#3B7DD8");
    assert.equal(fromHex(blue, "#777777").h, blue.h);
});

test("painting back a very dark colour does not move its hue", () => {
    const dark = { h: 0.61, s: 0.37, v: 0.02 };
    assert.equal(fromHex(dark, toHex(dark)), dark);
});

test("the wheel keeps the brightness, except on black where nothing would show", () => {
    assert.equal(pickHs({ h: 0, s: 0, v: 0.2 }, 0.5, 1).v, 0.2);
    assert.equal(pickHs({ h: 0, s: 0, v: 0 }, 0.5, 1).v, 1);
});

test("a pick stays on the wheel", () => {
    assert.equal(pickHs({ h: 0, s: 0, v: 1 }, -0.25, 1.4).h, 0.75);
    assert.equal(pickHs({ h: 0, s: 0, v: 1 }, 0, 1.4).s, 1);
    assert.equal(pickHs({ h: 0, s: 0, v: 1 }, 0, -0.1).s, 0);
});
