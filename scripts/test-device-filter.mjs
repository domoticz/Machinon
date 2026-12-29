import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

/* A Dynamic Dashboard with a search box. Triggering "change" runs the handler the theme
   wires on #searchInput, as core's restore does. */
function dashboard({ query, readonly = false }) {
    const state = { cards: [], triggers: 0, handler: null, settled: null };
    const input = { id: "searchInput", value: query };
    const search = { classList: { contains: c => c === "readonly" && readonly } };
    const grid = { querySelectorAll: () => state.cards };
    const document = {
        getElementById: id => ({ searchInput: input, search })[id] || null,
        querySelector: sel => sel === ".dd-grid" && state.cards.length ? grid : null
    };
    const $ = target => ({
        length: 0,
        on: (events, sel, fn) => { state.handler = fn; },
        trigger: () => { if (target === input) { state.triggers++; state.handler.call(input); } },
        removeClass: () => {}
    });
    const ctx = vm.createContext({ document, $, dzOnDomSettled: fn => { state.settled = fn; } });
    vm.runInContext(readFileSync("src/js/device-filter.js", "utf8"), ctx);
    ctx.dzWireDashboardSearch();
    return { state, input, settle: () => state.settled() };
}

function card(name) {
    const classes = new Set();
    return {
        classList: {
            contains: c => classes.has(c),
            toggle: (c, on) => { on ? classes.add(c) : classes.delete(c); },
            remove: c => classes.delete(c)
        },
        style: { removeProperty: () => {} },
        querySelector: () => ({ getAttribute: () => name }),
        hidden: () => classes.has("dz-filtered-out")
    };
}

test("a query typed on another page filters the dashboard's cards, once", () => {
    const d = dashboard({ query: "lamp" });
    d.settle();
    assert.equal(d.state.triggers, 0, "nothing to do before the cards exist");
    d.state.cards = [card("Lamp hall"), card("Heating")];
    d.settle();
    d.settle();
    assert.deepEqual(d.state.cards.map(c => c.hidden()), [false, true]);
    assert.equal(d.state.triggers, 1);
});

test("a widget that renders later is filtered too", () => {
    const d = dashboard({ query: "lamp" });
    d.state.cards = [card("Lamp hall")];
    d.settle();
    d.state.cards.push(card("Heating"));
    d.settle();
    assert.equal(d.state.cards[1].hidden(), true);
});

test("a query changed on another page replaces the one from the last visit", () => {
    const d = dashboard({ query: "lamp" });
    d.state.cards = [card("Lamp hall"), card("Heating")];
    d.settle();
    d.input.value = "heat";
    d.settle();
    assert.deepEqual(d.state.cards.map(c => c.hidden()), [true, false]);
});

test("an empty or unavailable search box leaves the cards alone", () => {
    for (const opts of [{ query: "" }, { query: "lamp", readonly: true }]) {
        const d = dashboard(opts);
        d.state.cards = [card("Heating")];
        d.settle();
        assert.equal(d.state.triggers, 0);
        assert.equal(d.state.cards[0].hidden(), false);
    }
});
