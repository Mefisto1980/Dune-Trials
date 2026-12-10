/**
 * Dune Trials Module - Enhancement for Dune 2d20 System
 * Adds Success Roll UI and Complications system
 */

console.log("Dune Trials | Loading module");

// Store reference to DuneSuccessRoll when it becomes available
let duneSuccessRoll = null;

Hooks.on("setup", function () {
  console.log("Dune Trials | Setup hook fired");
  
  // Try to get DuneSuccessRoll from system
  if (game.dune && game.dune.DuneSuccessRoll) {
    duneSuccessRoll = game.dune.DuneSuccessRoll;
    console.log("Dune Trials | ✅ DuneSuccessRoll captured during setup");
  }
});

Hooks.once("init", function () {
  console.log("Dune Trials | Init hook fired");
  
  // Try again during init
  if (game.dune && game.dune.DuneSuccessRoll) {
    duneSuccessRoll = game.dune.DuneSuccessRoll;
    console.log("Dune Trials | ✅ DuneSuccessRoll captured during init");
  }
});

Hooks.once("ready", function () {
  console.log("Dune Trials | Ready hook fired");
  
  if (game.system.id !== "dune") {
    console.error(`Dune Trials | ❌ This module requires Dune system. Current system: ${game.system.id}`);
    return;
  }
  
  console.log("Dune Trials | System is Dune");
  
  // Final check
  if (duneSuccessRoll || (game.dune && game.dune.DuneSuccessRoll)) {
    duneSuccessRoll = duneSuccessRoll || game.dune.DuneSuccessRoll;
    console.log("Dune Trials | ✅ DuneSuccessRoll is available!");
  } else {
    console.error("Dune Trials | ❌ DuneSuccessRoll could not be found");
    console.log("Dune Trials | Available on game.dune:", Object.keys(game.dune || {}));
  }
});

// Add a chat command for quick access
Hooks.on("chatMessage", function (chatLog, message, speaker) {
  if (message.startsWith("/dune-roll")) {
    const roller = duneSuccessRoll || (game.dune && game.dune.DuneSuccessRoll);
    if (roller) {
      roller.ui();
      return false;
    } else {
      ui.notifications.error("Dune Success Roll not available. Make sure Dune system is loaded.");
      return false;
    }
  }
});

console.log("Dune Trials | Module loaded");

