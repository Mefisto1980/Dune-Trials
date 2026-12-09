// -*- js -*-
const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;

export default class ItemSheetDune extends HandlebarsApplicationMixin(ItemSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["sheet", "themed", "theme-light"],
    position: { width: 500, height: "auto" },
    form: { submitOnChange: true, closeOnSubmit: false }
  };

  static PARTS = {
    body: { template: "systems/dune/templates/items/asset-sheet.html" }
  };

  _configureRenderOptions(options) {
    super._configureRenderOptions(options);
    let t;
    switch (this.item.type) {
      case "asset": t = "systems/dune/templates/items/asset-sheet.html"; break;
      case "trait": t = "systems/dune/templates/items/trait-sheet.html"; break;
      default:      t = "templates/sheets/item-sheet.html"; break;
    }
    this.constructor.PARTS.body.template = t;
  }

  async _prepareContext(options) {
    const doc = this.document;
    return {
      data: doc,
      item: doc,
      system: doc.system,
      editable: this.isEditable,
      owner: doc.isOwner,
      cssClass: this.isEditable ? "editable" : "locked"
    };
  }
}
