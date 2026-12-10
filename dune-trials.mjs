/**
 * Dune Trials Module - Enhancement for Dune 2d20 System
 * Adds Success Roll UI and Complications system
 */

console.log("Dune Trials | Loading module");

// Define DuneSuccessRoll class directly in module
class DuneSuccessRoll {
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
            const dicePool = parseInt(html.find('[name="dicePool"]').val());
            const targetNumber = parseInt(html.find('[name="targetNumber"]').val());
            const focusValue = parseInt(html.find('[name="focusValue"]').val());
            const requiredSuccesses = parseInt(html.find('[name="requiredSuccesses"]').val());
            const complicationRange = parseInt(html.find('[name="complicationRange"]').val());
            
            DuneSuccessRoll.performSuccessTest(dicePool, targetNumber, focusValue, requiredSuccesses, complicationRange);
          }
        },
        cancel: {
          label: game.i18n.localize('Cancel')
        }
      }
    }).render(true);
  }
  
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
      
      const success = successes >= requiredSuccesses;
      const statusClass = success ? 'success' : 'failure';
      const statusText = success ? 
        game.i18n.localize('DUNE.roll.passed') : 
        game.i18n.localize('DUNE.roll.failed');
      
      let successText = '';
      if (successes <= 1) {
        successText = successes + ' ' + game.i18n.localize('DUNE.roll.success');
      } else {
        successText = successes + ' ' + game.i18n.localize('DUNE.roll.successPlural');
      }
      
      let complicationText = '';
      if (complications > 1) {
        complicationText = `<h4 class="dice-total failure">${complications} ${game.i18n.localize('DUNE.roll.complicationPlural').replace('|#|', complications)}</h4>`;
      } else if (complications > 0) {
        complicationText = `<h4 class="dice-total failure">${game.i18n.localize('DUNE.roll.complication')}</h4>`;
      }
      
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
      
      DuneSuccessRoll.sendToChat(html, result);
    });
  }
  
  static sendToChat(html, roll) {
    ChatMessage.create({
      content: html,
      rolls: [roll],
      speaker: ChatMessage.getSpeaker()
    });
  }
}

Hooks.once("setup", function () {
  console.log("Dune Trials | Setup hook fired");
  game.dune = game.dune || {};
  game.dune.DuneSuccessRoll = DuneSuccessRoll;
  console.log("Dune Trials | ✅ DuneSuccessRoll registered");
});

Hooks.once("ready", function () {
  console.log("Dune Trials | Ready hook fired");
  
  if (game.system.id !== "dune") {
    console.error(`Dune Trials | ❌ This module requires Dune system. Current system: ${game.system.id}`);
    ui.notifications.error(`Dune Trials requires Dune system`);
    return;
  }
  
  console.log("Dune Trials | ✅ System is Dune - module ready!");
});

// --- "Required successes" field in the system roll dialog (Wykonaj rzut) ---
let pendingRequired = null;
let pendingTimer = null;

Hooks.on("renderDialogV2", (app) => {
  const root = app.element;
  if (!root?.classList.contains("dune-roll")) return;
  if (root.querySelector('[name="requiredSuccesses"]')) return;

  const complicationInput = root.querySelector('[name="complicationRange"]');
  const row = complicationInput?.closest(".flexrow");
  if (!row) return;

  const newRow = row.cloneNode(true);
  const input = newRow.querySelector("input");
  input.name = "requiredSuccesses";
  input.id = "requiredSuccesses";
  input.value = "";
  input.placeholder = "";
  input.min = "1";
  input.removeAttribute("max");
  newRow.querySelector("label").textContent = game.i18n.localize("DUNE.roll.requiredSuccesses");
  row.after(newRow);

  // Capture phase: runs before the system's roll callback
  root.querySelector('[data-action="roll"]')?.addEventListener("click", () => {
    const value = parseInt(input.value);
    pendingRequired = value > 0 ? value : null;
    clearTimeout(pendingTimer);
    pendingTimer = setTimeout(() => { pendingRequired = null; }, 3000);
  }, true);
});

Hooks.once("ready", function () {
  const proto = game.dune?.DuneRoll?.prototype;
  if (!proto) return;

  const originalPerformTest = proto.performTest;
  proto.performTest = function (...args) {
    this._requiredSuccesses = pendingRequired;
    pendingRequired = null;
    return originalPerformTest.apply(this, args);
  };

  const originalSendToChat = proto.sendToChat;
  proto.sendToChat = function (content, ...rest) {
    const required = this._requiredSuccesses;
    this._requiredSuccesses = null;
    if (required) {
      const match = content.match(/<h4 class="dice-total">\s*(\d+)\s/);
      if (match) {
        const passed = parseInt(match[1]) >= required;
        const status = game.i18n.localize(passed ? "DUNE.roll.passed" : "DUNE.roll.failed");
        const requiredText = `${game.i18n.localize("DUNE.roll.requiredSuccesses")}: ${required}`;
        const extra = `<h4 class="dice-total">${requiredText}</h4>` +
          `<h3 class="dice-total ${passed ? "success" : "failure"}">${status}</h3>`;
        content = content.replace(/(<h4 class="dice-total">[^<]*<\/h4>)(\s*<\/div>)/, `$1${extra}$2`);
      }
    }
    return originalSendToChat.call(this, content, ...rest);
  };
});

// Add a chat command for quick access
Hooks.on("chatMessage", function (chatLog, message, speaker) {
  if (message.startsWith("/dune-roll")) {
    if (game.dune && game.dune.DuneSuccessRoll) {
      game.dune.DuneSuccessRoll.ui();
      return false;
    } else {
      ui.notifications.error("Dune Success Roll not available");
      return false;
    }
  }
});

const COMPLICATION_TYPE = "dune-trials.complication";

Hooks.once("init", function () {
  const { HandlebarsApplicationMixin } = foundry.applications.api;
  const { ItemSheetV2 } = foundry.applications.sheets;

  class DuneTrialsComplicationDataModel extends foundry.abstract.TypeDataModel {
    static defineSchema() {
      const fields = foundry.data.fields;
      return {
        severity: new fields.StringField({
          initial: "moderate",
          choices: ["minor", "moderate", "major"]
        }),
        description: new fields.StringField({ initial: "", blank: true }),
        resolution: new fields.StringField({ initial: "", blank: true }),
        triggers: new fields.ArrayField(
          new fields.StringField({ blank: true }),
          { initial: [] }
        )
      };
    }
  }

  CONFIG.Item.dataModels[COMPLICATION_TYPE] = DuneTrialsComplicationDataModel;

  class DuneTrialsComplicationSheet extends HandlebarsApplicationMixin(ItemSheetV2) {
    static DEFAULT_OPTIONS = {
      classes: ["dune", "sheet", "item", "complication"],
      position: { width: 600, height: 600 },
      form: { submitOnChange: true, closeOnSubmit: false }
    };

    static PARTS = {
      body: { template: "modules/dune-trials/templates/complication.hbs" }
    };

    async _prepareContext(options) {
      return {
        item: this.item,
        system: this.item.system,
        editable: this.isEditable,
        owner: this.item.isOwner
      };
    }

    _onRender(context, options) {
      super._onRender(context, options);
      const root = this.element;
      if (!root) return;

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

      root.querySelector(".btn-send-to-chat")?.addEventListener("click", () => {
        const data = this.item.system;
        const severity = data.severity || "moderate";
        const html = `
          <div class="dune complication-card">
            <div class="card-header">
              <h3 class="complication-title">${foundry.utils.escapeHTML(this.item.name)}</h3>
              <span class="severity severity-${severity}">
                ${game.i18n.localize(`DUNE.complication.severity.${severity}`)}
              </span>
            </div>
            <div class="card-body">
              <div class="complication-description">${foundry.utils.escapeHTML(data.description || "")}</div>
            </div>
          </div>`;
        ChatMessage.create({ content: html, speaker: ChatMessage.getSpeaker() });
      });
    }
  }

  foundry.documents.collections.Items.registerSheet("dune-trials", DuneTrialsComplicationSheet, {
    types: [COMPLICATION_TYPE],
    makeDefault: true,
    label: "TYPES.Item.dune-trials.complication"
  });
});

Hooks.on("renderItemDirectory", (app, html) => {
  const root = html instanceof HTMLElement ? html : html[0];
  if (!root || root.querySelector(".dune-trials-create-complication")) return;

  const header = root.querySelector(".header-actions") || root.querySelector(".directory-header");
  if (!header) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "dune-trials-create-complication";
  button.innerHTML = '<i class="fas fa-plus"></i> ' +
    game.i18n.localize("DUNE.complication.add");
  button.addEventListener("click", async () => {
    const item = await Item.create({
      name: game.i18n.localize("TYPES.Item.dune-trials.complication"),
      type: COMPLICATION_TYPE,
      system: {
        severity: "moderate",
        description: "",
        resolution: "",
        triggers: []
      }
    });
    item?.sheet?.render(true);
  });
  header.append(button);
});

Hooks.on("renderActorSheetV2", (app, html) => {
  const actor = app.actor;
  if (!actor || !["Player Character", "Supporting Character", "Non-Player Character"].includes(actor.type)) return;

  const root = html instanceof HTMLElement ? html : html[0];
  const main = root?.querySelector(".dune-cc .sheet-body .tab[data-tab='main']");
  if (!main) return;
  main.querySelector(".dune-trials-complications")?.remove();

  const editable = app.isEditable && !actor.system.softLock;
  const section = document.createElement("section");
  section.className = "dune-trials-complications";

  const heading = document.createElement("h2");
  heading.textContent = game.i18n.localize("DUNE.complication.heading");
  section.append(heading);

  if (editable) {
    const add = document.createElement("button");
    add.type = "button";
    add.className = "dune-trials-complication-add";
    add.textContent = "+";
    add.title = game.i18n.localize("DUNE.complication.add");
    add.setAttribute("aria-label", add.title);
    add.addEventListener("click", async () => {
      const [item] = await actor.createEmbeddedDocuments("Item", [{
        name: game.i18n.localize("TYPES.Item.dune-trials.complication"),
        type: COMPLICATION_TYPE
      }]);
      if (item) item.sheet.render(true);
    });
    heading.append(add);

    section.addEventListener("dragover", event => event.preventDefault());
    section.addEventListener("drop", async event => {
      const data = foundry.applications.ux.TextEditor.implementation.getDragEventData(event);
      if (data.type !== "Item") return;
      event.preventDefault();
      event.stopPropagation();
      const item = await Item.implementation.fromDropData(data);
      if (!item || item.type !== COMPLICATION_TYPE) {
        ui.notifications.warn(game.i18n.localize("DUNE.complication.invalidDrop"));
        return;
      }
      if (item.parent === actor) return;
      const itemData = item.toObject();
      delete itemData._id;
      await actor.createEmbeddedDocuments("Item", [itemData]);
    });
  }

  const items = actor.items.filter(item => item.type === COMPLICATION_TYPE);
  if (!items.length) {
    const hint = document.createElement("p");
    hint.className = "hint";
    hint.textContent = game.i18n.localize(editable ? "DUNE.complication.dragHint" : "DUNE.complication.empty");
    section.append(hint);
  } else {
    const list = document.createElement("ul");
    for (const item of items) {
      const row = document.createElement("li");
      const open = document.createElement("button");
      open.type = "button";
      open.className = "dune-trials-complication-open";
      open.textContent = item.name;
      open.addEventListener("click", () => item.sheet.render(true));
      row.append(open);

      if (editable) {
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "dune-trials-complication-remove";
        remove.title = game.i18n.localize("Delete");
        remove.setAttribute("aria-label", remove.title);
        remove.innerHTML = '<i class="fas fa-trash"></i>';
        remove.addEventListener("click", async () => {
          const confirmed = await foundry.applications.api.DialogV2.confirm({
            window: { title: game.i18n.format("DUNE.ui.confirmDelete", { what: game.i18n.localize("TYPES.Item.dune-trials.complication") }) },
            content: game.i18n.format("DUNE.ui.areYouSureDelete", { what: foundry.utils.escapeHTML(item.name) }),
            yes: { icon: "fas fa-trash", label: game.i18n.localize("Delete") },
            no: { icon: "fas fa-times", label: game.i18n.localize("Cancel"), default: true }
          });
          if (confirmed) await item.delete();
        });
        row.append(remove);
      }
      list.append(row);
    }
    section.append(list);
  }

  main.append(section);
});

console.log("Dune Trials | Module loaded");

