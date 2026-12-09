// -*- js -*-
const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

/**
 * Shared base for Dune actor sheets. Routes inline embedded-item edits
 * (inputs named "items.<id>.<field>") to updateEmbeddedDocuments, replacing
 * the V1 CompositeActorSheet._getSubmitData override.
 */
export default class DuneActorSheetV2 extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    // `sheet` is the CSS scope root (dune.css is scoped `.sheet .dune ...`).
    // `themed theme-light` forces the light frame these sheets were authored
    // for under V1's `.window-app`; V2 frames otherwise inherit the ambient
    // (often dark) theme and dune.css supplies no background of its own.
    classes: ["sheet", "themed", "theme-light"],
    form: { submitOnChange: true, closeOnSubmit: false }
  };

  /**
   * Embedded-item edits pending between _processFormData (extraction) and
   * _processSubmitData (application). See _processFormData.
   * @type {object[]}
   */
  #pendingItemUpdates = [];

  /**
   * @override
   * Pull inline embedded-item edits (inputs named "items.<id>.<field>") out of
   * the submit data *before* _prepareSubmitData validates it against the Actor
   * schema. `Actor.items` is an EmbeddedCollectionField, so validation casts our
   * id-keyed `items` object to an empty array (ArrayField._cast keeps only
   * numeric keys) and the edits would be lost. We stash them here and apply them
   * in _processSubmitData, and strip `items` so the Actor update ignores it.
   */
  _processFormData(event, form, formData) {
    const submitData = super._processFormData(event, form, formData);
    if (submitData.items && typeof submitData.items === "object") {
      this.#pendingItemUpdates = Object.entries(submitData.items).map(([_id, changes]) => ({ _id, ...changes }));
      delete submitData.items;
    } else {
      this.#pendingItemUpdates = [];
    }
    return submitData;
  }

  /** @override */
  async _processSubmitData(event, form, submitData, options) {
    if (this.#pendingItemUpdates.length) {
      await this.actor.updateEmbeddedDocuments("Item", this.#pendingItemUpdates);
      this.#pendingItemUpdates = [];
    }
    return super._processSubmitData(event, form, submitData, options);
  }
}
