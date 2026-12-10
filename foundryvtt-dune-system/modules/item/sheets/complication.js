/**
 * ItemSheetDuneComplication - Szablon karty komplikacji
 */

import ItemSheetDune from "./default.js";

export default class ItemSheetDuneComplication extends ItemSheetDune {
  static DEFAULT_OPTIONS = foundry.utils.mergeObject(super.DEFAULT_OPTIONS, {
    classes: ["dune", "sheet", "item", "complication"],
    position: { width: 600, height: 600 }
  });

  static PARTS = {
    body: { template: "systems/dune/templates/items/complication.hbs" }
  };

  _onRender(context, options) {
    super._onRender(context, options);
    const root = this.element;
    if (!root) return;

    root.querySelector(".btn-send-to-chat")?.addEventListener("click", () => {
      this.item.sendToChat();
    });

    root.querySelector(".btn-edit")?.addEventListener("click", () => {
      this.item.editComplication();
    });

    root.querySelector(".btn-add-trigger")?.addEventListener("click", () => {
      const triggers = [...(this.item.system.triggers || []), ""];
      this.item.update({ "system.triggers": triggers });
    });

    root.querySelectorAll(".trigger-input").forEach((input) => {
      input.addEventListener("change", (event) => {
        const index = Number(event.currentTarget.dataset.index);
        const triggers = [...(this.item.system.triggers || [])];
        triggers[index] = event.currentTarget.value;
        this.item.update({ "system.triggers": triggers });
      });
    });

    root.querySelectorAll(".btn-remove-trigger").forEach((button) => {
      button.addEventListener("click", (event) => {
        const index = Number(event.currentTarget.dataset.index);
        const triggers = [...(this.item.system.triggers || [])];
        triggers.splice(index, 1);
        this.item.update({ "system.triggers": triggers });
      });
    });
  }
}
