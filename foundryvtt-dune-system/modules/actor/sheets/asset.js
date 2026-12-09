// -*- js -*-
import DuneActorSheetV2 from "./composite.js"

export default class ActorSheetDuneAsset extends DuneActorSheetV2 {
  static DEFAULT_OPTIONS = {
    position: { width: 500, height: 300 }
  };

  static PARTS = {
    body: { template: "systems/dune/templates/actors/asset-sheet.html" }
  };

  async _prepareContext(options) {
    const doc = this.document;
    return {
      data: doc,
      actor: doc,
      system: doc.system,
      editable: this.isEditable,
      owner: doc.isOwner,
      cssClass: this.isEditable ? "editable" : "locked",
      playerToken: doc.token && !game.user.isGM
    };
  }
}
