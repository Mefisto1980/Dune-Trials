/**
 * Dune Trials Module - Enhancement for Dune 2d20 System
 * Adds Success Roll UI and Complications system
 */

console.log("Dune Trials | Loading Dune Trials Module");

// Import the Success Roll class from the system
import { DuneSuccessRoll } from "./foundryvtt-dune-system/modules/dice/success-roll.js";
import DuneComplication from "./foundryvtt-dune-system/modules/item/complication.js";

Hooks.once("init", function () {
  console.log("Dune Trials | Initializing module");
  
  // Make DuneSuccessRoll available globally
  if (!game.dune) game.dune = {};
  game.dune.DuneSuccessRoll = DuneSuccessRoll;
  game.dune.DuneComplication = DuneComplication;
});

Hooks.once("ready", function () {
  console.log("Dune Trials | Module ready");
  
  // Add success roll button to sidebar if available
  if (game.dune && game.dune.DuneSuccessRoll) {
    console.log("Dune Trials | DuneSuccessRoll available");
  }
});

// Listen for item creation to handle complications
Hooks.on("createItem", function (item) {
  if (item.type === "Complication") {
    console.log("Dune Trials | Complication created:", item.name);
  }
});

// Add chat command for success roll
Hooks.on("chatMessage", function (chatLog, message, speaker) {
  if (message.startsWith("/dune-roll")) {
    if (game.dune && game.dune.DuneSuccessRoll) {
      game.dune.DuneSuccessRoll.ui();
    }
    return false; // Prevent default message
  }
});

console.log("Dune Trials | Module loaded successfully");
