import { test } from "node:test";
import assert from "node:assert/strict";

class Element {
  constructor() {
    this.children = [];
    this.listeners = {};
  }
  append(child) { child.parentElement = this; this.children.push(child); }
  remove() {
    this.parentElement.children = this.parentElement.children.filter(child => child !== this);
  }
  setAttribute(name, value) { this[name] = value; }
  addEventListener(name, callback) { this.listeners[name] = callback; }
  querySelector(selector) {
    if (selector === ".dune-cc .sheet-body .tab[data-tab='main']") return this.main;
    if (selector === ".dune-trials-complications") {
      return this.children.find(child => child.className === "dune-trials-complications") ?? null;
    }
    return null;
  }
}

test("character complications support creation and item drops without duplicating sections", async () => {
  const callbacks = new Map();
  globalThis.Hooks = {
    once(name, fn) { this.on(name, fn); },
    on(name, fn) { callbacks.set(name, [...(callbacks.get(name) || []), fn]); }
  };
  globalThis.HTMLElement = Element;
  globalThis.document = { createElement: () => new Element() };
  globalThis.game = { i18n: { localize: key => key, format: key => key } };
  const warnings = [];
  globalThis.ui = { notifications: { warn: message => warnings.push(message) } };
  globalThis.foundry = {
    applications: {
      ux: { TextEditor: { implementation: { getDragEventData: event => event.data } } },
      api: { DialogV2: { confirm: async () => true } }
    },
    utils: { escapeHTML: value => value }
  };
  let droppedItem;
  globalThis.Item = { implementation: { fromDropData: async () => droppedItem } };

  await import("../dune-trials.mjs");
  const render = callbacks.get("renderActorSheetV2")[0];
  const created = [];
  let opened = 0;
  const actor = {
    type: "Player Character",
    system: {},
    items: [],
    async createEmbeddedDocuments(type, data) {
      created.push({ type, data });
      return [{ sheet: { render: () => opened++ } }];
    }
  };
  const app = { actor, isEditable: true };
  const root = new Element();
  root.main = new Element();
  render(app, root);
  render(app, root);
  assert.equal(root.main.children.length, 1);
  const section = root.main.children[0];
  await section.children[0].children[0].listeners.click();
  assert.equal(created[0].data[0].type, "dune-trials.complication");
  assert.equal(opened, 1);

  let prevented = false;
  let stopped = false;
  const event = {
    data: { type: "Item" },
    preventDefault() { prevented = true; },
    stopPropagation() { stopped = true; }
  };
  droppedItem = {
    type: "dune-trials.complication",
    toObject: () => ({ _id: "original", name: "Test", type: "dune-trials.complication" })
  };
  await section.listeners.drop(event);
  assert.ok(prevented && stopped);
  assert.deepEqual(created[1].data, [{ name: "Test", type: "dune-trials.complication" }]);

  droppedItem.parent = actor;
  await section.listeners.drop(event);
  assert.equal(created.length, 2);
  droppedItem = { type: "talent" };
  await section.listeners.drop(event);
  assert.equal(created.length, 2);
  assert.equal(warnings.length, 1);

  let deleted = 0;
  actor.items.push({
    type: "dune-trials.complication",
    name: "Test",
    sheet: { render: () => opened++ },
    delete: async () => deleted++
  });
  const populatedRoot = new Element();
  populatedRoot.main = new Element();
  render(app, populatedRoot);
  const row = populatedRoot.main.children[0].children[1].children[0];
  row.children[0].listeners.click();
  assert.equal(opened, 2);
  await row.children[1].listeners.click();
  assert.equal(deleted, 1);

  const readonlyRoot = new Element();
  readonlyRoot.main = new Element();
  render({ actor, isEditable: false }, readonlyRoot);
  const readonlySection = readonlyRoot.main.children[0];
  assert.equal(readonlySection.children[0].children.length, 0);
  assert.equal(readonlySection.listeners.drop, undefined);
  assert.equal(readonlySection.children[1].children[0].children.length, 1);
});
