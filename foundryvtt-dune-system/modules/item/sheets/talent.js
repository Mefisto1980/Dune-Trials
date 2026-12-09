// -*- js -*-
const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;

export default class ItemSheetDuneTalent extends HandlebarsApplicationMixin(ItemSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["sheet", "themed", "theme-light"],
    position: { width: 500, height: "auto" },
    form: { submitOnChange: true, closeOnSubmit: false }
  };

  static PARTS = {
    body: { template: "systems/dune/templates/items/talent-sheet.html" }
  };

  /** Swap in the limited template when the user lacks edit rights. */
  _configureRenderOptions(options) {
    super._configureRenderOptions(options);
    const limited = !game.user.isGM && !this.isEditable;
    this.constructor.PARTS.body.template = limited
      ? "systems/dune/templates/items/limited-talent-sheet.html"
      : "systems/dune/templates/items/talent-sheet.html";
  }

  async _prepareContext(options) {
    const doc = this.document;
    return {
      data: doc,
      item: doc,
      system: doc.system,
      actor: doc.actor,
      editable: this.isEditable,
      owner: doc.isOwner,
      // Reproduces V1 DocumentSheet's `cssClass`; the template puts it on the
      // content element so `.dune.talent.editable` / `.locked` CSS keeps working.
      cssClass: this.isEditable ? "editable" : "locked"
    };
  }
}
