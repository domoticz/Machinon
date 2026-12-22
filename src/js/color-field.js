var DZ_COLOR_FIELD_DISCLOSURE = null;
var DZ_COLOR_FIELD_ACTIVE = null;
var DZ_COLOR_FIELD_WHEEL_SIZE = 180;
var DZ_COLOR_FIELD_KEY_STEP = 0.02;
function dzColorFieldHsvToRgb(h, s, v) {
var i = Math.floor(h * 6), f = h * 6 - i;
var p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
var r, g, b;
switch (i % 6) {
case 0: r = v; g = t; b = p; break;
case 1: r = q; g = v; b = p; break;
case 2: r = p; g = v; b = t; break;
case 3: r = p; g = q; b = v; break;
case 4: r = t; g = p; b = v; break;
default: r = v; g = p; b = q;
}
return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
}
function dzColorFieldRgbToHsv(r, g, b) {
r /= 255; g /= 255; b /= 255;
var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
var h = 0, s = max === 0 ? 0 : d / max;
if (d !== 0) {
if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
else if (max === g) h = ((b - r) / d + 2) / 6;
else h = ((r - g) / d + 4) / 6;
}
return { h: h, s: s, v: max };
}
function dzColorFieldParseHex(raw) {
var m = /^#?([0-9a-f]{6})$/i.exec(String(raw || "").trim());
return m ? ("#" + m[1]).toUpperCase() : null;
}
function dzColorFieldHex(state) {
var rgb = dzColorFieldHsvToRgb(state.h, state.s, state.v);
return ("#" + [rgb.r, rgb.g, rgb.b].map(function (n) {
return ("0" + n.toString(16)).slice(-2);
}).join("")).toUpperCase();
}
function dzColorFieldFromHex(prev, hex) {
var parsed = dzColorFieldParseHex(hex);
if (!parsed) return null;
if (prev && dzColorFieldHex(prev) === parsed) return prev;
var n = parseInt(parsed.slice(1), 16);
var next = dzColorFieldRgbToHsv((n >> 16) & 255, (n >> 8) & 255, n & 255);
if (prev && next.s === 0) next.h = prev.h;
if (prev && next.v === 0) next.s = prev.s;
return next;
}
function dzColorFieldPickHs(prev, h, s) {
return { h: ((h % 1) + 1) % 1, s: Math.max(0, Math.min(1, s)), v: prev.v === 0 ? 1 : prev.v };
}
function dzBuildColorField(label, value, onChange, opts) {
opts = opts || {};
var wrap = document.createElement("div");
wrap.className = "dz-color-field";
var cell = document.createElement("label");
cell.className = "dz-hub-swatch";
var span = document.createElement("span");
span.className = "dz-hub-swatch-label";
span.textContent = label;
cell.appendChild(span);
var input = document.createElement("button");
input.type = "button";
input.className = "dz-hub-swatch-input";
if (opts.inputId) input.id = opts.inputId;
if (opts.dataColorKey) input.setAttribute("data-color-key", opts.dataColorKey);
input.setAttribute("aria-expanded", "false");
input.disabled = !!opts.disabled;
cell.appendChild(input);
wrap.appendChild(cell);
var field = {
wrap: wrap,
input: input,
anchor: opts.disclosureAnchor || wrap,
label: label,
live: !!opts.live,
commit: function (hex) {
dzColorFieldSetValue(input, hex);
onChange(hex);
}
};
dzColorFieldSetValue(input, value);
input.addEventListener("click", function (e) {
if (DZ_COLOR_FIELD_ACTIVE === field) { dzColorFieldClose(); return; }
dzColorFieldOpen(field);
if (e.detail === 0) { DZ_COLOR_FIELD_DISCLOSURE.querySelector(".dz-color-field-wheel").focus(); }
});
input.addEventListener("keydown", dzColorFieldEscape);
return field;
}
function dzColorFieldSetValue(input, hex) {
var parsed = dzColorFieldParseHex(hex) || "#000000";
input.value = parsed;
input.style.setProperty("--dz-swatch-color", parsed);
}
function dzColorFieldEscape(e) {
if (e.key !== "Escape" || !DZ_COLOR_FIELD_ACTIVE) return;
e.stopPropagation();
dzColorFieldClose();
}
function dzColorFieldClose() {
var field = DZ_COLOR_FIELD_ACTIVE, panel = DZ_COLOR_FIELD_DISCLOSURE;
if (!field) return;
var hadFocus = panel.contains(document.activeElement);
field.flush();
DZ_COLOR_FIELD_ACTIVE = null;
field.input.setAttribute("aria-expanded", "false");
if (panel.parentNode) { panel.parentNode.removeChild(panel); }
panel.textContent = "";
if (hadFocus) { field.input.focus(); }
}
function dzColorFieldOpen(field) {
if (field.input.disabled) return;
dzColorFieldClose();
if (!DZ_COLOR_FIELD_DISCLOSURE) {
DZ_COLOR_FIELD_DISCLOSURE = document.createElement("div");
DZ_COLOR_FIELD_DISCLOSURE.className = "dz-color-field-disclosure";
DZ_COLOR_FIELD_DISCLOSURE.addEventListener("keydown", dzColorFieldEscape);
}
var panel = DZ_COLOR_FIELD_DISCLOSURE;
DZ_COLOR_FIELD_ACTIVE = field;
field.input.setAttribute("aria-expanded", "true");
function el(tag, cls, parent) {
var node = document.createElement(tag);
node.className = cls;
parent.appendChild(node);
return node;
}
var head = el("div", "dz-color-field-disclosure-head", panel);
el("span", "dz-color-field-disclosure-title", head).textContent = field.label;
var close = el("button", "dz-color-field-disclosure-close", head);
close.type = "button";
close.setAttribute("aria-label", dzT("common.close"));
el("i", "icon ion-md-close", close);
close.addEventListener("click", dzColorFieldClose);
var canvas = el("canvas", "dz-color-field-wheel", el("div", "dz-color-field-wheel-wrap", panel));
canvas.width = canvas.height = DZ_COLOR_FIELD_WHEEL_SIZE;
canvas.tabIndex = 0;
canvas.setAttribute("role", "slider");
canvas.setAttribute("aria-label", dzT("hub.schemes.wheel_aria", { label: field.label }));
canvas.setAttribute("aria-valuemin", "0");
canvas.setAttribute("aria-valuemax", "360");
var bright = el("label", "dz-color-field-bright", panel);
el("span", "dz-color-field-bright-label", bright).textContent = $.t("Brightness");
var slider = el("input", "dz-color-field-bright-input", bright);
slider.type = "range";
slider.min = 0;
slider.max = 100;
var readout = el("div", "dz-color-field-readout", panel);
var swatch = el("span", "dz-color-field-swatch", readout);
var hex = el("input", "dz-color-field-hex", readout);
hex.type = "text";
hex.maxLength = 7;
hex.autocomplete = "off";
hex.setAttribute("aria-label", dzT("hub.schemes.hex_aria", { label: field.label }));
var state = dzColorFieldFromHex(null, field.input.value);
function paint() {
var value = dzColorFieldHex(state);
dzColorFieldSetValue(field.input, value);
hex.value = value;
swatch.style.background = value;
slider.value = Math.round(state.v * 100);
slider.style.setProperty("--dz-swatch-color", value);
slider.style.setProperty("--dz-swatch-bright", dzColorFieldHex({ h: state.h, s: state.s, v: 1 }));
canvas.setAttribute("aria-valuenow", String(Math.round(state.h * 360)));
canvas.setAttribute("aria-valuetext", value);
window.dzDrawColorWheel(canvas, DZ_COLOR_FIELD_WHEEL_SIZE, state.h * 360, state.s);
}
var pending = false;
function step(next) {
state = next;
paint();
pending = !field.live;
if (field.live) { field.commit(dzColorFieldHex(state)); }
}
function flush() {
if (!pending) return;
pending = false;
field.commit(dzColorFieldHex(state));
}
field.flush = flush;
field.paint = function (value) {
var next = dzColorFieldFromHex(state, value);
if (!next || pending) return;
state = next;
paint();
};
hex.addEventListener("change", function () {
var next = dzColorFieldFromHex(state, hex.value);
if (!next) { paint(); return; }
step(next);
flush();
});
var keyHeld = false;
slider.addEventListener("input", function () {
step({ h: state.h, s: state.s, v: slider.value / 100 });
});
["change", "pointerup", "pointercancel"].forEach(function (type) {
slider.addEventListener(type, function () { if (!keyHeld) { flush(); } });
});
canvas.addEventListener("keydown", function (e) {
var dh = { ArrowRight: 1, ArrowLeft: -1 }[e.key] || 0;
var ds = { ArrowUp: 1, ArrowDown: -1 }[e.key] || 0;
if (!dh && !ds) return;
e.preventDefault();
step(dzColorFieldPickHs(state, state.h + dh * DZ_COLOR_FIELD_KEY_STEP, state.s + ds * DZ_COLOR_FIELD_KEY_STEP));
});
[slider, canvas].forEach(function (node) {
node.addEventListener("keydown", function () { keyHeld = true; });
node.addEventListener("keyup", function () { keyHeld = false; flush(); });
node.addEventListener("blur", function () { if (keyHeld) { keyHeld = false; flush(); } });
});
function onWheelPick(hueDegrees, saturation) {
step(dzColorFieldPickHs(state, hueDegrees / 360, saturation));
}
function reclaim() {
window.dzReclaimColorWheel(canvas, DZ_COLOR_FIELD_WHEEL_SIZE, onWheelPick, flush);
}
canvas.addEventListener("mousedown", reclaim);
canvas.addEventListener("touchstart", reclaim);
window.dzAttachColorWheel(canvas, DZ_COLOR_FIELD_WHEEL_SIZE, onWheelPick, flush);
paint();
field.anchor.insertAdjacentElement("afterend", panel);
panel.scrollIntoView({ block: "nearest" });
}
function dzColorFieldPaint(hex) {
if (DZ_COLOR_FIELD_ACTIVE) { DZ_COLOR_FIELD_ACTIVE.paint(hex); }
}
