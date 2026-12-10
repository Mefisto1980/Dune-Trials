/**
 * DuneSuccessRoll - Moduł dla rzutów z wymaganymi sukcesami
 * Umożliwia definiowanie wymaganych sukcesów i obliczanie wyniku
 */

export class DuneSuccessRoll {
  
  /**
   * Wyświetla dialog dla rzutu z sukcesami
   */
  static ui() {
    const html = `
      <form id="success-roll-form">
        <div class="form-group">
          <label for="dice-pool">${game.i18n.localize('DUNE.roll.dicePool')}</label>
          <input type="number" id="dice-pool" name="dicePool" min="1" value="5" required>
        </div>
        
        <div class="form-group">
          <label for="target-number">${game.i18n.localize('DUNE.roll.target')}</label>
          <input type="number" id="target-number" name="targetNumber" min="1" value="15" required>
        </div>
        
        <div class="form-group">
          <label for="focus-value">${game.i18n.localize('DUNE.roll.focus')}</label>
          <input type="number" id="focus-value" name="focusValue" min="1" value="1" required>
        </div>
        
        <div class="form-group">
          <label for="required-successes">${game.i18n.localize('DUNE.roll.requiredSuccesses')}</label>
          <input type="number" id="required-successes" name="requiredSuccesses" min="1" value="2" required>
        </div>
        
        <div class="form-group">
          <label for="complication-range">${game.i18n.localize('DUNE.roll.complicationFrom')}</label>
          <input type="number" id="complication-range" name="complicationRange" min="1" value="20" required>
        </div>
      </form>
    `;
    
    new Dialog({
      title: game.i18n.localize('DUNE.roll.successRoll'),
      content: html,
      buttons: {
        roll: {
          label: game.i18n.localize('DUNE.roll.roll'),
          callback: (html) => {
            const form = html.find('#success-roll-form')[0];
            const dicePool = parseInt(html.find('[name="dicePool"]').val());
            const targetNumber = parseInt(html.find('[name="targetNumber"]').val());
            const focusValue = parseInt(html.find('[name="focusValue"]').val());
            const requiredSuccesses = parseInt(html.find('[name="requiredSuccesses"]').val());
            const complicationRange = parseInt(html.find('[name="complicationRange"]').val());
            
            this.performSuccessTest(dicePool, targetNumber, focusValue, requiredSuccesses, complicationRange);
          }
        },
        cancel: {
          label: game.i18n.localize('Cancel')
        }
      }
    }).render(true);
  }
  
  /**
   * Wykonuje rzut z obliczaniem wymaganych sukcesów
   */
  static performSuccessTest(dicePool, targetNumber, focusValue, requiredSuccesses, complicationRange) {
    const roll = new Roll(`${dicePool}d20`);
    
    roll.roll().then(result => {
      let successes = 0;
      let complications = 0;
      let diceHtml = '';
      
      const results = result.dice[0].results;
      
      results.forEach(die => {
        const value = die.result;
        
        if (value <= focusValue) {
          diceHtml += `<li class="roll die d20 max">${value}</li>`;
          successes += 2;
        } else if (value <= targetNumber) {
          diceHtml += `<li class="roll die d20">${value}</li>`;
          successes += 1;
        } else if (value >= complicationRange) {
          diceHtml += `<li class="roll die d20 min">${value}</li>`;
          complications += 1;
        } else {
          diceHtml += `<li class="roll die d20">${value}</li>`;
        }
      });
      
      // Określ powodzenie/porażkę
      const success = successes >= requiredSuccesses;
      const statusClass = success ? 'success' : 'failure';
      const statusText = success ? 
        game.i18n.localize('DUNE.roll.passed') : 
        game.i18n.localize('DUNE.roll.failed');
      
      // Tekst sukcesów
      let successText = '';
      if (successes <= 1) {
        successText = successes + ' ' + game.i18n.localize('DUNE.roll.success');
      } else {
        successText = successes + ' ' + game.i18n.localize('DUNE.roll.successPlural');
      }
      
      // Tekst komplikacji
      let complicationText = '';
      if (complications > 1) {
        complicationText = `<h4 class="dice-total failure">${complications} ${game.i18n.localize('DUNE.roll.complicationPlural').replace('|#|', complications)}</h4>`;
      } else if (complications > 0) {
        complicationText = `<h4 class="dice-total failure">${game.i18n.localize('DUNE.roll.complication')}</h4>`;
      }
      
      // Tekst wymaganych sukcesów
      let requiredText = '';
      if (requiredSuccesses === 1) {
        requiredText = requiredSuccesses + ' ' + game.i18n.localize('DUNE.roll.success');
      } else {
        requiredText = requiredSuccesses + ' ' + game.i18n.localize('DUNE.roll.successPlural');
      }
      
      const html = `
        <div class="dune roll attribute success-test">
          <div class="dice-roll">
            <div class="dice-result">
              <div class="dice-formula">${dicePool}d20</div>
              <div class="dice-tooltip">
                <section class="tooltip-part">
                  <div class="parameters">
                    <strong>${game.i18n.localize('DUNE.roll.target')}:</strong> ${targetNumber},
                    <strong>${game.i18n.localize('DUNE.roll.focus')}:</strong> ${focusValue},
                    <strong>${game.i18n.localize('DUNE.roll.complicationFrom')}:</strong> ${complicationRange},
                    <strong>${game.i18n.localize('DUNE.roll.requiredSuccesses')}:</strong> ${requiredText}
                  </div>
                  <div class="dice">
                    <ol class="dice-rolls">${diceHtml}</ol>
                  </div>
                </section>
              </div>
              ${complicationText}
              <h4 class="dice-total">${successText}</h4>
              <h3 class="dice-total ${statusClass}">${statusText}</h3>
            </div>
          </div>
        </div>
      `;
      
      this.sendToChat(html, result);
    });
  }
  
  /**
   * Wysyła rezultat do chatu
   */
  static sendToChat(html, roll) {
    ChatMessage.create({
      content: html,
      rolls: [roll],
      speaker: ChatMessage.getSpeaker()
    });
  }
}
