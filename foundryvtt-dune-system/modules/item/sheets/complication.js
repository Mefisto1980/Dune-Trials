/**
 * ItemSheetDuneComplication - Szablon karty komplikacji
 */

import ItemSheetDune from "./default.js";

export default class ItemSheetDuneComplication extends ItemSheetDune {
  
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["dune", "sheet", "item", "complication"],
      template: "systems/dune/templates/items/complication.hbs",
      width: 600,
      height: 600,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "details" }]
    });
  }
  
  get template() {
    return `systems/dune/templates/items/complication.hbs`;
  }
  
  async getData() {
    const data = await super.getData();
    
    // Opcje dla wyboru
    data.severityOptions = {
      'minor': game.i18n.localize('DUNE.complication.severity.minor'),
      'moderate': game.i18n.localize('DUNE.complication.severity.moderate'),
      'major': game.i18n.localize('DUNE.complication.severity.major')
    };
    
    return data;
  }
  
  activateListeners(html) {
    super.activateListeners(html);
    
    // Przycisk wysłania na chat
    html.find('.btn-send-to-chat').click(() => {
      this.item.sendToChat();
    });
    
    // Przycisk edycji
    html.find('.btn-edit').click(() => {
      this.item.editComplication();
    });
    
    // Obsługa dodawania triggerów
    html.find('.btn-add-trigger').click(() => {
      const triggers = this.item.system.triggers || [];
      triggers.push('');
      this.item.update({ 'system.triggers': triggers });
    });

    html.find('.trigger-input').change((e) => {
      const index = $(e.currentTarget).data('index');
      const triggers = [...(this.item.system.triggers || [])];
      triggers[index] = e.currentTarget.value;
      this.item.update({ 'system.triggers': triggers });
    });
    
    // Obsługa usuwania triggerów
    html.find('.btn-remove-trigger').click((e) => {
      const index = $(e.currentTarget).data('index');
      const triggers = this.item.system.triggers || [];
      triggers.splice(index, 1);
      this.item.update({ 'system.triggers': triggers });
    });
  }
}
