/**
 * Dune Trials Module - Enhancement for Dune 2d20 System
 * Adds Success Roll UI and Complications system
 */

console.log("Dune Trials | Initializing module");

Hooks.once("init", function () {
  console.log("Dune Trials | Init hook fired");
  console.log("Dune Trials | System ID:", game.system.id);
  
  if (game.system.id === "dune") {
    console.log("Dune Trials | Dune system detected in init");
  }
});

Hooks.once("ready", function () {
  console.log("Dune Trials | Ready hook fired");
  console.log("Dune Trials | game.dune available:", !!game.dune);
  console.log("Dune Trials | game.dune.DuneSuccessRoll available:", !!(game.dune && game.dune.DuneSuccessRoll));
  
  // Check if system is Dune
  if (game.system.id === "dune") {
    console.log("Dune Trials | Dune system confirmed");
    
    // Add button to open success roll dialog
    if (game.dune && game.dune.DuneSuccessRoll) {
      console.log("Dune Trials | ✅ DuneSuccessRoll available from system");
    } else {
      console.warn("Dune Trials | ⚠️ DuneSuccessRoll not found - system may not be fully initialized");
      console.log("Dune Trials | Available on game.dune:", Object.keys(game.dune || {}));
    }
  } else {
    console.error(`Dune Trials | ❌ This module requires Dune system. Current system: ${game.system.id}`);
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

console.log("Dune Trials | Module script loaded successfully");

