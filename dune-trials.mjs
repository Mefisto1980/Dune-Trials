/**
 * Dune Trials Module - Enhancement for Dune 2d20 System
 * Adds Success Roll UI and Complications system
 */

console.log("Dune Trials | Initializing module");

Hooks.once("init", function () {
  console.log("Dune Trials | Init hook fired");
});

Hooks.once("ready", function () {
  console.log("Dune Trials | Ready hook fired - module loaded successfully");
  
  // Check if system is Dune
  if (game.system.id === "dune") {
    console.log("Dune Trials | Dune system detected");
    
    // Add button to open success roll dialog
    if (game.dune && game.dune.DuneSuccessRoll) {
      console.log("Dune Trials | DuneSuccessRoll available from system");
    } else {
      console.warn("Dune Trials | DuneSuccessRoll not found - system may not be loaded");
    }
  } else {
    console.warn(`Dune Trials | This module requires Dune system. Current system: ${game.system.id}`);
  }
});

// Add a chat command for quick access
Hooks.on("chatMessage", function (chatLog, message, speaker) {
  if (message.startsWith("/dune-roll")) {
    if (game.dune && game.dune.DuneSuccessRoll) {
      game.dune.DuneSuccessRoll.ui();
      return false;
    } else {
      ui.notifications.error("Dune Success Roll not available. Make sure Dune system is loaded.");
      return false;
    }
  }
});

console.log("Dune Trials | Module script loaded");

