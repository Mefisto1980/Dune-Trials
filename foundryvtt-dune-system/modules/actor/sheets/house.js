// -*- js -*-
import ItemSheetDuneDomain from "../../item/sheets/domain.js"
import DuneActorSheetV2 from "./composite.js"
import { confirmDelete } from "../utils.js"

export default class ActorSheetDuneHouse extends DuneActorSheetV2 {
  static DEFAULT_OPTIONS = {
    position: { width: 700, height: 768 },
    actions: {
      addDomain: ActorSheetDuneHouse.#onAddDomain,
      editDomain: ActorSheetDuneHouse.#onEditDomain,
      removeDomain: ActorSheetDuneHouse.#onRemoveDomain,
      addEnemy: ActorSheetDuneHouse.#onAddEnemy,
      removeEnemy: ActorSheetDuneHouse.#onRemoveEnemy,
      toggleSoftLock: ActorSheetDuneHouse.#onToggleSoftLock
    }
  };

  static PARTS = {
    body: { template: "systems/dune/templates/actors/house-sheet.html" }
  };

  async _prepareContext(options) {
    const doc = this.document;
    const TextEditor = foundry.applications.ux.TextEditor.implementation;
    return {
      data: doc,
      actor: doc,
      system: doc.system,
      // Soft-lock-independent, mirroring the Character sheet: keeps the
      // lock/unlock control visible while locked. Soft-lock read-only
      // presentation is applied in _onRender.
      editable: this.isEditable,
      owner: doc.isOwner,
      // Reproduces V1 DocumentSheet's `cssClass`; the content element carries it
      // so `.dune.editable`/`.locked` CSS keeps working.
      cssClass: this.isEditable ? "editable" : "locked",
      // Enriched HTML shown by the <prose-mirror> editor while it is toggled off.
      enrichedBiography: await TextEditor.enrichHTML(doc.system.details?.biography?.value ?? "", {
        secrets: doc.isOwner, relativeTo: doc
      }),
      // Pre-filter the embedded collections the template iterates.
      domains: doc.items.filter(i => i.type === "domain"),
      enemies: doc.items.filter(i => i.type === "enemy")
    };
  }

  /** @override */
  _onRender(context, options) {
    super._onRender(context, options);
    // Scope to the sheet content, not the whole frame, so soft-lock disabling
    // does not touch the frame header controls (close/options).
    const root = this.element.querySelector(".window-content") ?? this.element;

    // Simple two-tab nav (parity with the V1 markup).
    const nav = root.querySelectorAll(".sheet-tabs [data-tab]");
    const panels = root.querySelectorAll(".sheet-body .tab[data-tab]");
    const activate = (name) => {
      this._activeTab = name;
      nav.forEach(a => a.classList.toggle("active", a.dataset.tab === name));
      panels.forEach(p => p.classList.toggle("active", p.dataset.tab === name));
    };
    nav.forEach(a => a.addEventListener("click", () => activate(a.dataset.tab)));
    const current = this._activeTab
      ?? root.querySelector(".sheet-tabs [data-tab].active")?.dataset.tab
      ?? root.querySelector(".sheet-tabs [data-tab]")?.dataset.tab;
    if (current) activate(current);

    // Preserve scroll across submitOnChange re-renders. The active .tab is the
    // scroll container (CSS: height:100%; overflow-y:auto). We restore *after*
    // activating the tab, because ApplicationV2's built-in scroll restore runs
    // during _replaceHTML (before _onRender), i.e. before the tab is marked
    // active, so it cannot see the scroller. The saved position lives on the
    // instance and survives the re-render.
    const panel = root.querySelector(".sheet-body .tab.active");
    if (panel) {
      panel.scrollTop = this._scrollTop ?? 0;
      panel.addEventListener("scroll", () => { this._scrollTop = panel.scrollTop; });
    }

    // Soft-lock read-only presentation. Disable inputs/buttons/editors and hide
    // the add (`.btn`) affordances, but leave the `.soft-lock` control clickable
    // so the sheet can be unlocked again.
    if (this.actor.system.softLock) {
      root.querySelectorAll("input, button, textarea, prose-mirror")
        .forEach(el => el.setAttribute("disabled", true));
      root.querySelectorAll(".btn").forEach(el => el.style.display = "none");
    }
  }

  // ----- action handlers (static; `this` is the sheet instance) -----

  static #onEditDomain(event, target) {
    const id = target.dataset.itemId ?? target.closest("[data-item-id]")?.dataset.itemId;
    const item = this.actor.items.get(id);
    new ItemSheetDuneDomain({ document: item }).render(true);
  }

  static #onAddDomain(event, target) {
    this.actor.createEmbeddedDocuments("Item", [{ type: "domain", name: "domain" }], { renderSheet: false });
  }

  static #onRemoveDomain(event, target) {
    const id = target.dataset.itemId ?? target.closest("[data-item-id]")?.dataset.itemId;
    const item = this.actor.items.get(id);
    confirmDelete(() => this.actor.deleteEmbeddedDocuments("Item", [id]), item);
  }

  static #onAddEnemy(event, target) {
    const nb = this.actor.items.filter(i => i.type === "enemy").length + 1;
    this.actor.createEmbeddedDocuments("Item", [{ type: "enemy", name: "enemy#" + nb }], { renderSheet: false });
  }

  static #onRemoveEnemy(event, target) {
    const id = target.dataset.itemId ?? target.closest("[data-item-id]")?.dataset.itemId;
    const item = this.actor.items.get(id);
    confirmDelete(() => this.actor.deleteEmbeddedDocuments("Item", [id]), item);
  }

  static #onToggleSoftLock(event, target) {
    this.actor.update({ "system.softLock": !this.actor.system.softLock });
  }
}
