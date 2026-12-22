/* The colour field: a swatch that opens Machinon's own colour panel (wheel,
   brightness, hex). Used by the Theme Hub's custom-colour editor
   (src/js/theme-hub.js) and the theme wizard (src/js/theme-wizard.js), both of
   which load after this file.

   The swatch is a button, not <input type="color">: Firefox on Android draws
   the system picker as seven bands of colour, which cannot pick a theme
   colour, and a page cannot tell which picker it will get. It carries the hex
   in `value` and honours `disabled`, so callers read it like an input.

   There is ONE panel for the whole page, moved to the open field and rebuilt
   each time: src/js/color-wheel.js keeps its drag state in module-scope
   singletons, so a second attached wheel would steal the drag from the first. */

var DZ_COLOR_FIELD_DISCLOSURE = null;
var DZ_COLOR_FIELD_ACTIVE = null;
var DZ_COLOR_FIELD_WHEEL_SIZE = 180;
var DZ_COLOR_FIELD_KEY_STEP = 0.02; // of the hue circle or the saturation radius, per key press

/* Textbook HSV<->RGB, h/s/v in 0..1. A copy, as in js/rgbw-popup.js: that file
   is feature-gated and color-wheel.js stays free of hex and theme concerns. */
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

/* "#RRGGBB" for anything that is six hex digits, with or without the #, else
   null. scheme.js hexToRGB turns what it cannot parse into black, so an
   unvalidated string must never reach it from here. */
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

/* The panel state for a hex value, or null when it is not one. Black has no
   hue or saturation and grey has no hue; those are taken from `prev`, and a
   hex that `prev` already renders as returns `prev` itself. Without that, eight
   bits per channel are too coarse to recover the hue of a very dark colour,
   and the wheel's cursor would jump each time a saved colour is painted back. */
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

/* Hue and saturation from the wheel, brightness kept. On black every point of
   the wheel gives black, so a pick there starts at full brightness. */
function dzColorFieldPickHs(prev, h, s) {
    return { h: ((h % 1) + 1) % 1, s: Math.max(0, Math.min(1, s)), v: prev.v === 0 ? 1 : prev.v };
}

/* One field. `onChange(hex)` receives "#RRGGBB" in upper case.
   `opts`: { inputId, dataColorKey, disabled,
     live: true calls onChange on every step of a drag; otherwise it is called
           once per gesture, for a caller whose onChange writes to the server,
     disclosureAnchor: the element the panel opens after }.
   Returns { wrap, input, ... }; the caller appends `wrap`. */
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
        // detail 0 is a click made by the keyboard: that user goes on inside.
        if (e.detail === 0) { DZ_COLOR_FIELD_DISCLOSURE.querySelector(".dz-color-field-wheel").focus(); }
    });
    input.addEventListener("keydown", dzColorFieldEscape);
    return field;
}

/* The swatch's value and paint, without calling onChange. */
function dzColorFieldSetValue(input, hex) {
    var parsed = dzColorFieldParseHex(hex) || "#000000";
    input.value = parsed;
    input.style.setProperty("--dz-swatch-color", parsed);
}

/* Escape closes the panel and stops there: the wizard listens on document and
   would close itself, and the work in it, along with the panel. */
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

    /* `pending` is a colour on screen that onChange has not seen. A drag ends
       with a release and a held key with its keyup, but closing the panel can
       come before either, so it flushes too. */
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
        // A caller's late repaint must not undo a gesture that is under way.
        if (!next || pending) return;
        state = next;
        paint();
    };

    hex.addEventListener("change", function () {
        var next = dzColorFieldFromHex(state, hex.value);
        if (!next) { paint(); return; } // not a colour: put the current one back
        step(next);
        flush();
    });

    /* A held arrow key fires `change` on every repeat, so keys commit on keyup. */
    var keyHeld = false;
    slider.addEventListener("input", function () {
        step({ h: state.h, s: state.s, v: slider.value / 100 });
    });
    /* The release as well as `change`: a drag that ends on the level it started
       from fires no `change`, though the swatch followed it. */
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
        /* Only for a key still down: pressing the slider blurs the wheel after
           the slider's first step, which is no release. */
        node.addEventListener("blur", function () { if (keyHeld) { keyHeld = false; flush(); } });
    });

    function onWheelPick(hueDegrees, saturation) {
        step(dzColorFieldPickHs(state, hueDegrees / 360, saturation));
    }

    /* Takes the wheel module's singletons back at the moment of use. The hub is
       kept in the DOM when the user leaves the Theme page, so this canvas can
       outlive a visit to another page where the RGBW popup attached its own
       wheel; a drag here would then drive the popup's callbacks and send a
       colour to a real light. Must be registered before dzAttachColorWheel's
       own listeners, which run the pick. */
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

/* Repaints the open panel after its colour changed elsewhere (a reset, a
   preset). No-op when nothing is open. */
function dzColorFieldPaint(hex) {
    if (DZ_COLOR_FIELD_ACTIVE) { DZ_COLOR_FIELD_ACTIVE.paint(hex); }
}
