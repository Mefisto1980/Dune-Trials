// -*- js -*-
const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;

export default class ItemSheetDuneDomain extends HandlebarsApplicationMixin(ItemSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["sheet", "themed", "theme-light"],
    position: { width: 500, height: "auto" },
    form: { submitOnChange: true, closeOnSubmit: false }
  };

  static PARTS = {
    body: { template: "systems/dune/templates/items/domain-sheet.html" }
  };

  async _prepareContext(options) {
    const doc = this.document;
    return {
      data: doc,
      item: doc,
      system: doc.system,
      editable: this.isEditable,
      owner: doc.isOwner,
      // Reproduces V1 DocumentSheet's `cssClass`; the template puts it on the
      // content element so `.dune.domain.editable` / `.locked` CSS keeps working.
      cssClass: this.isEditable ? "editable" : "locked"
    };
  }
}
