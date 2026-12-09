/**
 * DuneNPC - Rozszerzony aktor NPC dla systemu Dune 2d20
 * Obsługuje komplikacje i dodatkowe właściwości NPC
 */

export default class DuneNPC {
  
  /**
   * Inicjalizacja właściwości NPC
   */
  static setup(actor) {
    if (actor.type !== 'Non-Player Character') return;
    
    // Upewniamy się że system ma wymagane pola
    if (!actor.system.complications) {
      actor.system.complications = [];
    }
    if (!actor.system.npcThreat) {
      actor.system.npcThreat = 'moderate';
    }
    if (!actor.system.npcRole) {
      actor.system.npcRole = '';
    }
  }
  
  /**
   * Dodaje komplikację do NPC z dialog
   */
  static async addComplication(actor) {
    if (actor.type !== 'Non-Player Character') return;
    
    const html = `
      <form id="add-complication-form">
        <div class="form-group">
          <label for="comp-name">${game.i18n.localize('DUNE.Name')}</label>
          <input type="text" id="comp-name" name="name" placeholder="Nazwa komplikacji" required>
        </div>
        
        <div class="form-group">
          <label for="comp-severity">${game.i18n.localize('DUNE.complication.severity.label')}</label>
          <select id="comp-severity" name="severity">
            <option value="minor">Minor</option>
            <option value="moderate" selected>Moderate</option>
            <option value="major">Major</option>
          </select>
        </div>
        
        <div class="form-group">
          <label for="comp-desc">${game.i18n.localize('DUNE.Description')}</label>
          <textarea id="comp-desc" name="description" rows="4" placeholder="Opis komplikacji"></textarea>
        </div>
        
        <div class="form-group">
          <label for="comp-resolution">${game.i18n.localize('DUNE.complication.resolution')}</label>
          <textarea id="comp-resolution" name="resolution" rows="3" placeholder="Jak rozwiązać komplikację"></textarea>
        </div>
      </form>
    `;
    
    new Dialog({
      title: game.i18n.localize('DUNE.complication.add'),
      content: html,
      buttons: {
        add: {
          label: game.i18n.localize('Add'),
          callback: (html) => {
            const form = html.find('#add-complication-form')[0];
            
            // Tworzymy nową komplikację jako item
            actor.createEmbeddedDocuments('Item', [{
              type: 'complication',
              name: form.name.value,
              system: {
                severity: form.severity.value,
                description: form.description.value,
                resolution: form.resolution.value,
                triggers: []
              }
            }]);
          }
        },
        cancel: {
          label: game.i18n.localize('Cancel')
        }
      }
    }).render(true);
  }
  
  /**
   * Wyświetla wszystkie komplikacje NPC
   */
  static async showComplications(actor) {
    if (actor.type !== 'Non-Player Character') return;
    
    const complications = actor.items.filter(item => item.type === 'complication');
    
    if (complications.length === 0) {
      ui.notifications.info(game.i18n.localize('DUNE.complication.none'));
      return;
    }
    
    let html = '<div class="complications-list">';
    
    complications.forEach((comp, index) => {
      const severity = comp.system.severity || 'moderate';
      html += `
        <div class="complication-item" data-id="${comp.id}">
          <div class="complication-header">
            <h4>${comp.name}</h4>
            <span class="severity severity-${severity}">${game.i18n.localize(`DUNE.complication.severity.${severity}`)}</span>
          </div>
          <div class="complication-content">
            <p>${comp.system.description || ''}</p>
          </div>
          <div class="complication-actions">
            <button class="btn-send-to-chat" data-id="${comp.id}">${game.i18n.localize('DUNE.roll.sendToChat')}</button>
            <button class="btn-edit" data-id="${comp.id}">${game.i18n.localize('Edit')}</button>
            <button class="btn-delete" data-id="${comp.id}">${game.i18n.localize('Delete')}</button>
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    
    new Dialog({
      title: game.i18n.localize('DUNE.complication.list'),
      content: html,
      buttons: {
        close: {
          label: game.i18n.localize('Close')
        }
      },
      render: (html) => {
        // Obsługa przycisków
        html.find('.btn-send-to-chat').click((e) => {
          const id = $(e.currentTarget).data('id');
          const item = actor.items.get(id);
          if (item) item.sendToChat();
        });
        
        html.find('.btn-edit').click((e) => {
          const id = $(e.currentTarget).data('id');
          const item = actor.items.get(id);
          if (item) item.sheet.render(true);
        });
        
        html.find('.btn-delete').click((e) => {
          const id = $(e.currentTarget).data('id');
          actor.deleteEmbeddedDocuments('Item', [id]);
        });
      }
    }).render(true);
  }
  
  /**
   * Migracja starego formatu komplikacji
   */
  static migrate(actor) {
    if (actor.type !== 'Non-Player Character') return;
    
    // Konwertuj stare komplikacje do nowego formatu
    if (actor.system.complications && Array.isArray(actor.system.complications)) {
      const complications = actor.system.complications.map(comp => ({
        type: 'complication',
        name: comp.name || 'Complication',
        system: {
          severity: comp.severity || 'moderate',
          description: comp.description || '',
          resolution: comp.resolution || '',
          triggers: comp.triggers || []
        }
      }));
      
      if (complications.length > 0) {
        actor.createEmbeddedDocuments('Item', complications);
        actor.update({ 'system.complications': [] });
      }
    }
  }
}
