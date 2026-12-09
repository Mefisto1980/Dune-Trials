// -*- js -*-
import ItemSheetDuneTalent from "../../item/sheets/talent.js"
import DuneActorSheetV2 from "./composite.js"
import * as utls from "../utils.js"
import { DuneRoll } from "../../dice/roll.js"

export default class ActorSheetDuneCharacter extends DuneActorSheetV2 {
  static DEFAULT_OPTIONS = {
    position: { width: 700, height: 800 },
    actions: {
      addTrait: ActorSheetDuneCharacter.#onAddTrait,
      addAsset: ActorSheetDuneCharacter.#onAddAsset,
      removeTraitAsset: ActorSheetDuneCharacter.#onRemoveTraitAsset,
      removeTalent: ActorSheetDuneCharacter.#onRemoveTalent,
      editTalent: ActorSheetDuneCharacter.#onEditTalent,
      rollSkill: ActorSheetDuneCharacter.#onRollSkill,
      toggleSoftLock: ActorSheetDuneCharacter.#onToggleSoftLock,
      toggleNote: ActorSheetDuneCharacter.#onToggleNote,
      renameDrive: ActorSheetDuneCharacter.#onRenameDrive
    }
  };

  static PARTS = {
    body: { template: "systems/dune/templates/actors/character-sheet.html" }
  };

  /** Character-only edit-lock for supporting/NPC actors. */
  get isEditable() {
    if (this._npcNoEdit) return false;
    return super.isEditable;
  }

  _configureRenderOptions(options) {
    super._configureRenderOptions(options);
    // Recompute the NPC no-edit flag each render (mirrors the V1 template getter).
    switch (this.actor.type) {
      case "Supporting Character":
        this._npcNoEdit = !game.user.isGM &&
          !(this.actor.permission >= foundry.CONST.DOCUMENT_OWNERSHIP_LEVELS.OWNER);
        break;
      case "Non-Player Character":
        this._npcNoEdit = !game.user.isGM;
        break;
      default:
        this._npcNoEdit = false;
    }
  }

  async _prepareContext(options) {
    const doc = this.document;
    const TextEditor = foundry.applications.ux.TextEditor.implementation;
    return {
      data: doc,
      actor: doc,
      system: doc.system,
      editable: this.isEditable,
      owner: doc.isOwner,
      // Enriched HTML shown by the <prose-mirror> editor while it is toggled off.
      enrichedBiography: await TextEditor.enrichHTML(doc.system.details?.biography?.value ?? "", {
        secrets: doc.isOwner, relativeTo: doc
      }),
      // Reproduces V1 DocumentSheet's `cssClass`; the template puts it on the
      // content element so `.dune.editable` / `.locked` CSS keeps working.
      cssClass: this.isEditable ? "editable" : "locked",
      limited: !game.user.isGM && doc.limited,
      talentCount: doc.items.filter(i => i.type === "talent").length,
      assetCount: doc.items.filter(i => i.type === "asset").length,
      editableDrives: this.isEditableDrives()
    };
  }

  isEditableDrives() {
    return game.settings.get("dune", "editableDrives") &&
      (!this.actor.isToken || this.token?.actorLink);
  }

  expand(str, defaultVal = {}) {
    return str.split('.').reduceRight((acc, currentVal) => ({ [currentVal]: acc }), defaultVal);
  }

  /** @override */
  _onRender(context, options) {
    super._onRender(context, options);
    // Scope to the sheet content, NOT the whole frame: this.element is the full
    // window (header included), so querying "input, button" here would also
    // disable the frame header controls (close/options) under soft-lock. This
    // mirrors V1 activateListeners(html), which received only the content.
    const root = this.element.querySelector(".window-content") ?? this.element;
    const softLock = this.actor.system.softLock;
    const editable = this.isEditable && !softLock;

    // Soft-lock read-only presentation
    if (softLock) {
      // Disable edits under soft-lock, but keep dice-roll buttons (.roller) live:
      // rolling is not an edit and must stay available on a locked sheet.
      root.querySelectorAll("input, button:not(.roller)").forEach(el => el.setAttribute("disabled", true));
      root.querySelectorAll("button.edit, button.del").forEach(el => el.style.display = "none");
      root.querySelectorAll(".field-contenteditable").forEach(el => el.removeAttribute("contenteditable"));
      root.querySelectorAll(".ability .focus").forEach(el => { el.removeAttribute("disabled"); el.setAttribute("readonly", true); });
    } else {
      root.querySelectorAll(".field-contenteditable").forEach(el => el.setAttribute("contenteditable", true));
    }

    // contenteditable -> actor.update on focusout (only when it actually changed)
    for (const field of root.querySelectorAll(".field-contenteditable")) {
      field.addEventListener("input", () => { field.shouldFireChange = true; });
      field.addEventListener("focusout", (e) => {
        if (field.shouldFireChange === true) {
          this.actor.update(this.expand(e.target.getAttribute("name"), e.target.innerText));
        }
        field.shouldFireChange = false;
      });
    }

    // Skill roll on focus dblclick (the click case is handled by the rollSkill action)
    root.querySelectorAll(".ability .focus").forEach(el =>
      el.addEventListener("dblclick", (e) => ActorSheetDuneCharacter.#onRollSkill.call(this, e, el)));

    // Rename-drive on label dblclick (only when drives are editable)
    if (this.isEditableDrives()) {
      root.querySelectorAll(".drive label").forEach(el =>
        el.addEventListener("dblclick", (e) => ActorSheetDuneCharacter.#onRenameDrive.call(this, e, el)));
    }

    // Non-edit mode: clicking an asset row toggles its note
    if (!editable) {
      root.querySelectorAll(".asset").forEach(el =>
        el.addEventListener("click", (e) => {
          const sel = e.target.getAttribute("data-toggle") || e.target.parentElement?.getAttribute("data-toggle");
          if (sel) root.querySelector(sel)?.classList.toggle("hidden");
        }));
    }

    // Talent expand/collapse is handled by the `toggleNote` action on the
    // talent name (data-action + data-toggle in the template).

    // Portrait grow toggle when locked
    if (!this.isEditable) {
      root.querySelectorAll("header.sheet-header img.profile").forEach(el =>
        el.addEventListener("click", () => el.classList.toggle("bigger")));
    }

    // Simple two-tab nav (parity with V1 markup). Persist the active tab on the
    // instance: submitOnChange re-renders on every edit and the template always
    // marks the first tab active, so without this, editing a Biography field
    // would bounce back to the main tab after each save.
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
  }

  // ----- action handlers (static; `this` is the sheet instance) -----

  static #onAddTrait(event, target) {
    this.actor.createEmbeddedDocuments("Item",
      [{ type: "trait", name: "trait", system: { temporary: true } }], { renderSheet: false });
  }

  static #onAddAsset(event, target) {
    this.actor.createEmbeddedDocuments("Item",
      [{ type: "asset", name: "asset", system: { temporary: true, quality: 0 } }], { renderSheet: false });
  }

  static #onRemoveTraitAsset(event, target) {
    const id = target.dataset.itemId ?? target.closest("[data-item-id]")?.dataset.itemId;
    const item = this.actor.items.get(id);
    if (item.system.temporary) this.actor.deleteEmbeddedDocuments("Item", [id]);
    else utls.confirmDelete(() => this.actor.deleteEmbeddedDocuments("Item", [id]), item);
  }

  static #onRemoveTalent(event, target) {
    const id = target.dataset.itemId ?? target.closest("[data-item-id]")?.dataset.itemId;
    const item = this.actor.items.get(id);
    utls.confirmDelete(() => this.actor.deleteEmbeddedDocuments("Item", [id]), item);
  }

  static #onEditTalent(event, target) {
    const id = target.dataset.itemId ?? target.closest("[data-item-id]")?.dataset.itemId;
    const item = this.actor.items.get(id);
    new ItemSheetDuneTalent({ document: item }).render(true);
  }

  static #onRollSkill(event, target) {
    const el = target ?? event.currentTarget;
    const abilityEl = el.closest("[data-ability]");
    const id = abilityEl?.dataset.ability;
    const focus = el.classList.contains("focus") && !!el.textContent?.trim();
    DuneRoll.ui(this.actor).then(ui => {
      const config = () => {
        if (ui.rendered) DuneRoll.selectSkill(ui, id, focus);
        else setTimeout(config, 100);
      };
      config();
    });
  }

  static #onToggleSoftLock(event, target) {
    this.actor.update({ "system.softLock": !this.actor.system.softLock });
  }

  static #onToggleNote(event, target) {
    const sel = target.dataset.toggle ?? target.closest("[data-toggle]")?.dataset.toggle;
    if (sel) this.element.querySelector(sel)?.classList.toggle("hidden");
  }

  static #onRenameDrive(event, target) {
    const el = target ?? event.currentTarget;
    const id = el.closest("[data-ability]")?.dataset.ability;
    const old = this.actor.system.Drives[id].value;
    const drives = Object.keys(this.actor.system.Drives);
    const suggest = '<datalist id="drives-list">' +
      utls.listDrives().filter(d => !drives.includes(d)).map(x => `<option value="${x}">`).join('') +
      '</datalist>';
    // Pass content as a <div> element so Foundry trusts it and skips cleanHTML.
    const content = document.createElement("div");
    content.innerHTML =
      '<input id="driveName" name="driveName" list="drives-list" type="text" value="" required autofocus />' + suggest;
    new foundry.applications.api.DialogV2({
      window: { title: `Replace Drive ${id}` },
      // Keep the dialog open on empty input; we close it manually on a valid name.
      form: { closeOnSubmit: false },
      content,
      buttons: [
        {
          action: "create",
          icon: "fas fa-check",
          label: "Replace",
          default: true,
          callback: (event, button, dialog) => {
            const val = button.form.querySelector("#driveName").value;
            if (!val) {
              ui.notifications.error('You must submit a Drive name');
              return;
            }
            const update = {};
            update[`system.Drives.-=${id}`] = null;
            update[`system.Drives.${val}`] = { value: old, min: 4, max: 8, statement: null, focus: '' };
            this.actor.update(update);
            dialog.close();
          }
        },
        {
          action: "cancel",
          type: "button",
          icon: "fas fa-times",
          label: "Cancel",
          callback: (event, button, dialog) => dialog.close()
        }
      ]
    }).render(true);
  }
}

Hooks.on("setup", function () {
  game.settings.register("dune", "editableDrives", {
    name: "Editable Drives",
    scope: 'world',
    config: true,
    type: Boolean,
    default: false,
    hint: game.i18n.localize('DUNE.edit_drives_hint')
  });
});
