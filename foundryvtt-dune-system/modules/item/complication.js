/**
 * Complication Item Class - Karty komplikacji w Dune 2d20
 * Pozwala na dodawanie komplikacji do aktów/scen
 */

export default class DuneComplication extends Item {
  
  static get defaultIcons() {
    return {
      complication: 'icons/svg/hazard.svg'
    };
  }
  
  prepareDerivedData() {
    // Kompilacja danych pochodnych
    if (this.type !== 'complication') return;
    
    const data = this.system;
    
    // Upewniamy się że kompliation ma wszystkie wymagane pola
    if (!data.severity) data.severity = 'moderate';
    if (!data.resolution) data.resolution = '';
    if (!data.triggers) data.triggers = [];
  }
  
  /**
   * Wyświetla kartę komplikacji na czacie
   */
  async sendToChat() {
    if (this.type !== 'complication') return;
    
    const data = this.system;
    
    const html = `
      <div class="dune complication-card">
        <div class="card-header">
          <h3 class="complication-title">${this.name}</h3>
          <span class="severity severity-${data.severity}">${game.i18n.localize(`DUNE.complication.severity.${data.severity}`)}</span>
        </div>
        
        <div class="card-body">
          <div class="complication-description">
            ${data.description || ''}
          </div>
          
          ${data.triggers && data.triggers.length > 0 ? `
            <div class="complication-triggers">
              <strong>${game.i18n.localize('DUNE.complication.triggers')}:</strong>
              <ul>
                ${data.triggers.map(t => `<li>${t}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
          
          ${data.resolution ? `
            <div class="complication-resolution">
              <strong>${game.i18n.localize('DUNE.complication.resolution')}:</strong>
              <p>${data.resolution}</p>
            </div>
          ` : ''}
        </div>
      </div>
    `;
    
    ChatMessage.create({
      content: html,
      speaker: ChatMessage.getSpeaker()
    });
  }
  
  /**
   * Wyświetla dialog edycji komplikacji
   */
  async editComplication() {
    if (this.type !== 'complication') return;
    
    const data = this.system;
    
    const html = `
      <form id="complication-edit-form">
        <div class="form-group">
          <label for="comp-name">${game.i18n.localize('DUNE.Name')}</label>
          <input type="text" id="comp-name" name="name" value="${this.name}" required>
        </div>
        
        <div class="form-group">
          <label for="comp-severity">${game.i18n.localize('DUNE.complication.severity.label')}</label>
          <select id="comp-severity" name="severity">
            <option value="minor" ${data.severity === 'minor' ? 'selected' : ''}>Minor</option>
            <option value="moderate" ${data.severity === 'moderate' ? 'selected' : ''}>Moderate</option>
            <option value="major" ${data.severity === 'major' ? 'selected' : ''}>Major</option>
          </select>
        </div>
        
        <div class="form-group">
          <label for="comp-desc">${game.i18n.localize('DUNE.Description')}</label>
          <textarea id="comp-desc" name="description" rows="4">${data.description || ''}</textarea>
        </div>
        
        <div class="form-group">
          <label for="comp-resolution">${game.i18n.localize('DUNE.complication.resolution')}</label>
          <textarea id="comp-resolution" name="resolution" rows="3">${data.resolution || ''}</textarea>
        </div>
      </form>
    `;
    
    new Dialog({
      title: game.i18n.localize('DUNE.complication.edit'),
      content: html,
      buttons: {
        save: {
          label: game.i18n.localize('Save'),
          callback: (html) => {
            const form = html.find('#complication-edit-form')[0];
            this.update({
              name: form.name.value,
              'system.severity': form.severity.value,
              'system.description': form.description.value,
              'system.resolution': form.resolution.value
            });
          }
        },
        cancel: {
          label: game.i18n.localize('Cancel')
        }
      }
    }).render(true);
  }
}
