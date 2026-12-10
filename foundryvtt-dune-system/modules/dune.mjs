/* -*- js -*- */
// Create global namespace
game.dune = {};

// Import Modules
import { preloadHandlebarsTemplates } from "./templates.mjs";
import ActorSheetDuneCharacter from "./actor/sheets/character.js"
import ActorSheetDuneHouse from "./actor/sheets/house.js"
import ActorSheetDuneAsset from "./actor/sheets/asset.js"
import ItemSheetDuneTalent from "./item/sheets/talent.js"
import ItemSheetDuneDomain from "./item/sheets/domain.js"
import ItemSheetDune from "./item/sheets/default.js"
import ItemSheetDuneComplication from "./item/sheets/complication.js"
import { DuneRoll } from "./dice/roll.js"
import { DuneSuccessRoll } from "./dice/success-roll.js"
import { Pools, pools } from "./apps/pools.js"
import DuneCharacter from "./actor/character.js"
import DuneHouse from "./actor/house.js"
import DuneNPC from "./actor/npc.js"
import DuneComplication from "./item/complication.js"


/* -------------------------------------------- */
/*  Foundry VTT Initialization                  */
/* -------------------------------------------- */
Hooks.once("init", function () {
  console.log(`Dune | Initializing the 2d20-Dune Game System`);
  // Create a namespace within the game global
  game.dune = {
  };

  game.dune.DuneRoll = DuneRoll;
  game.dune.DuneSuccessRoll = DuneSuccessRoll;
  game.dune.pools = pools;
  game.dune.DuneNPC = DuneNPC;

  const Actors = foundry.documents.collections.Actors;
  const Items = foundry.documents.collections.Items;

  class DuneComplicationDataModel extends foundry.abstract.TypeDataModel {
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

  CONFIG.Item.typeLabels ??= {};
  CONFIG.Item.typeLabels.complication = "TYPES.Item.complication";
  CONFIG.Item.dataModels ??= {};
  CONFIG.Item.dataModels.complication = DuneComplicationDataModel;
  CONFIG.Item.documentTypes ??= {};
  CONFIG.Item.documentTypes.complication ??= {};
  
  // Register Actor classes
  Actors.documentClass = Actors.documentClass;
  
  // Register Item classes
  
  // Register sheet application classes
  Actors.unregisterSheet("core", foundry.appv1.sheets.ActorSheet);
  Actors.registerSheet("dune", ActorSheetDuneCharacter, {
    types: ["Player Character", "Supporting Character", "Non-Player Character"],
    makeDefault: true,
    label: "DUNE.SheetClassCharacter"
  });
  Actors.registerSheet("dune", ActorSheetDuneHouse, {
    types: ["House"],
    makeDefault: true,
    label: "DUNE.SheetClassHouse"
  });
  Actors.registerSheet("dune", ActorSheetDuneAsset, {
    types: ["Asset"],
    makeDefault: true,
    label: "DUNE.SheetClassAsset"
  });
  Items.registerSheet("dune", ItemSheetDuneTalent, {
    types: ["talent"],
    makeDefault: true,
    label: "DUNE.Talent"
  });
  Items.registerSheet("dune", ItemSheetDuneComplication, {
    types: ["complication"],
    makeDefault: true,
    label: "DUNE.Complication"
  });
  Items.registerSheet("dune", ItemSheetDune, {
    types: ["asset", "trait"],
    makeDefault: true,
    label: "DUNE.Asset"
  });

  preloadHandlebarsTemplates();
});

/* -------------------------------------------- */
/*  Migrations                                  */
/* -------------------------------------------- */
Hooks.on('renderActorDirectory', () => {
  console.log(`Dune | Checking Actors`);

  for (let act of game.actors.contents) {
    switch (act.type) {
      case "Player Character":
      case "Supporting Character":
      case "Non-Player Character":
        DuneCharacter.migrate(act);
        DuneNPC.migrate(act);
        break;
      case "House":
        DuneHouse.migrate(act);
        break;
    }
  }
});

Hooks.on('getSceneControlButtons', (controls) => {
  const tools = controls.tokens.tools;
  tools.Pools = {
    name: 'Pools',
    title: game.i18n.localize("DUNE.tracker.title"),
    icon: 'fas fa-box-open',
    onChange: (_ev) => pools.toggle($(_ev.target)),
    button: true,
  };
  tools.DiceRoller = {
    name: 'DiceRoller',
    title: game.i18n.localize("DUNE.roll.roller"),
    icon: 'fas fa-dice-d20',
    onChange: () => DuneRoll.ui(),
    button: true,
  };
  tools.SuccessRoller = {
    name: 'SuccessRoller',
    title: game.i18n.localize("DUNE.roll.successRoll"),
    icon: 'fas fa-star',
    onChange: () => DuneSuccessRoll.ui(),
    button: true,
  };
});

Handlebars.registerHelper({ not: (a) => !a });

Handlebars.registerHelper('concat', function () {
  var outStr = '';
  for (var arg in arguments) {
    if (typeof arguments[arg] != 'object') {
      outStr += arguments[arg];
    }
  }
  return outStr;
});

Hooks.on('babele.init', () => {
    game.babele.setSystemTranslationsDir("packs/translations");
});
