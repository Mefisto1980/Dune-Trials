/**
 * Dune Trials Module - Enhancement for Dune 2d20 System
 * Adds Success Roll UI and Complications system
 */

console.log("Dune Trials | Loading module");

let attemptCount = 0;
const maxAttempts = 20;

function checkDuneSuccessRoll() {
  attemptCount++;
  
  console.log(`Dune Trials | Attempt ${attemptCount}/${maxAttempts}: Checking for DuneSuccessRoll`);
  console.log(`  - game.dune exists: ${!!game.dune}`);
  console.log(`  - game.dune.DuneSuccessRoll exists: ${!!(game.dune && game.dune.DuneSuccessRoll)}`);
  
  if (game.dune && game.dune.DuneSuccessRoll) {
    console.log("Dune Trials | ✅ DuneSuccessRoll found!");
    return true;
  }
  
  if (attemptCount < maxAttempts) {
    setTimeout(checkDuneSuccessRoll, 500);
  } else {
    console.error("Dune Trials | ❌ DuneSuccessRoll not found after max attempts");
    console.error("Dune Trials | Available on game.dune:", Object.keys(game.dune || {}));
  }
}

Hooks.once("setup", function () {
  console.log("Dune Trials | Setup hook fired");
  checkDuneSuccessRoll();
});

Hooks.once("init", function () {
  console.log("Dune Trials | Init hook fired");
  checkDuneSuccessRoll();
});

Hooks.once("ready", function () {
  console.log("Dune Trials | Ready hook fired");
  
  if (game.system.id !== "dune") {
    console.error(`Dune Trials | ❌ This module requires Dune system. Current system: ${game.system.id}`);
    ui.notifications.error(`Dune Trials requires Dune system, but current system is: ${game.system.id}`);
    return;
  }
  
  console.log("Dune Trials | System is Dune");
  checkDuneSuccessRoll();
});

// Add a chat command for quick access
Hooks.on("chatMessage", function (chatLog, message, speaker) {
  if (message.startsWith("/dune-roll")) {
    if (game.dune && game.dune.DuneSuccessRoll) {
      game.dune.DuneSuccessRoll.ui();
      return false;
    } else {
      ui.notifications.error("Dune Success Roll not available. Make sure Dune system is loaded and activated.");
      return false;
    }
  }
});

console.log("Dune Trials | Module loaded");

