import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";

test("module complication is declared, registered and created with the same type", async () => {
  const manifest = JSON.parse(await readFile(new URL("../module.json", import.meta.url), "utf8"));
  const type = `${manifest.id}.complication`;
  assert.ok(manifest.documentTypes.Item.complication);

  const callbacks = new Map();
  globalThis.Hooks = {
    once(name, fn) { this.on(name, fn); },
    on(name, fn) { callbacks.set(name, [...(callbacks.get(name) || []), fn]); }
  };
  class Field {}
  class Element {}
  globalThis.HTMLElement = Element;
  globalThis.CONFIG = { Item: { dataModels: {} } };
  let sheet;
  globalThis.foundry = {
    abstract: { TypeDataModel: class {} },
    data: { fields: { StringField: Field, ArrayField: Field } },
    applications: {
      api: { HandlebarsApplicationMixin: base => base },
      sheets: { ItemSheetV2: class {} }
    },
    documents: { collections: { Items: {
      registerSheet(scope, cls, options) { sheet = { scope, cls, options }; }
    } } }
  };
  globalThis.game = { i18n: { localize: key => key } };

  let created;
  let rendered = false;
  globalThis.Item = {
    async create(data) {
      assert.equal(data.type, type);
      assert.ok(CONFIG.Item.dataModels[data.type]);
      created = data;
      return { sheet: { render(force) { rendered = force; } } };
    }
  };
  let button;
  globalThis.document = {
    createElement() {
      button = { addEventListener(name, callback) { this.callback = callback; } };
      return button;
    }
  };
  await import("../dune-trials.mjs");
  for (const callback of callbacks.get("init")) callback();
  assert.deepEqual(sheet.options.types, [type]);
  assert.ok(CONFIG.Item.dataModels[type]);

  const header = { append(value) { assert.equal(value, button); } };
  const root = new Element();
  root.querySelector = selector => selector === ".header-actions" ? header : null;
  callbacks.get("renderItemDirectory")[0]({}, root);
  await button.callback();
  assert.equal(created.type, type);
  assert.equal(rendered, true);

  for (const lang of ["en", "pl"]) {
    const translations = JSON.parse(await readFile(new URL(`../lang/${lang}.json`, import.meta.url), "utf8"));
    assert.ok(translations.TYPES.Item[manifest.id].complication);
  }
});
