const KEY = "dune";
const SOCK_KEY = 'system.' + KEY;

class Tracker extends foundry.applications.api.HandlebarsApplicationMixin(foundry.applications.api.ApplicationV2) {
  static PARTS = {
    main: {
      template: "systems/dune/templates/apps/tracker.html"
    }
  }
  static DEFAULT_OPTIONS = {
    position: {
      height: "auto",
      width: "auto",
    }
  }

  get title() {
    return game.i18n.localize("DUNE.tracker.title");
  }

  _prepareContext(options) {
    return this.me.data();
  }

  _onRender(context, options) {
    var me = this.me;
    if (game.user.isGM) {
      this.element.querySelector("#dune-threat-track-decrease").addEventListener("click", () => me.minusThreat());
      this.element.querySelector("#dune-momentum-track-increase").addEventListener("click", () => me.plusMomentum());
      this.element.querySelector("#dune-threat-track-increase").addEventListener("click", () => me.plusThreat());
      this.element.querySelector("#dune-momentum-track-decrease").addEventListener("click", () => me.minusMomentum());
    } else {
      $(this.element.querySelector("#dune-threat-track-decrease")).addClass("disabled");
      $(this.element.querySelector("#dune-momentum-track-increase")).addClass("disabled");
      this.element.querySelector("#dune-threat-track-increase").addEventListener("click", () => me.plusThreatPlayer());
      this.element.querySelector("#dune-momentum-track-decrease").addEventListener("click", () => me.minusMomentumPlayer());
    }
  }
};

export class Pools {
  constructor() {
    this.threat = 0;
    this.momentum = 0;
  }

  data() {
    return { threat: this.threat, momentum: this.momentum };
  }

  minusThreat() {
    if (this.threat > 0) {
      this.threat--;
      this.save();
    } else
      ui.notifications.error(game.i18n.localize("DUNE.errors.minThreatValue"));
    this.tracker.render(false);
  }

  plusThreat() {
    this.threat++;
    this.save();
    this.tracker.render(false);
  }

  plusThreatPlayer() {
    this.threat++;
    game.socket.emit(SOCK_KEY, { type: "threat-increase", player: game.user.charname || game.user.name });
    this.tracker.render(false);
  }

  minusMomentum() {
    if (this.momentum > 0) {
      this.momentum--;
      this.save();
    } else
      ui.notifications.error(game.i18n.localize("DUNE.errors.minMomentumValue"));
    this.tracker.render(false);
  }

  minusMomentumPlayer() {
    if (this.momentum > 0) {
      this.momentum--;
      game.socket.emit(SOCK_KEY, { type: "momentum-decrease", player: game.user.charname || game.user.name });
    } else
    ui.notifications.error(game.i18n.localize("DUNE.errors.minMomentumValue"));
  }

  plusMomentum() {
    if (this.momentum < 6) {
      this.momentum++;
      this.save();
    } else
    ui.notifications.error(game.i18n.localize("DUNE.errors.maxMomentumValue"));
    this.tracker.render(false);
  }

  save() {
    game.settings.set(KEY, "threat", this.threat);
    game.settings.set(KEY, "momentum", this.momentum);
  }

  show() {
    const template = "systems/dune/templates/apps/tracker.html";
    let pos = false;
    let me = this;
    if (!this.tracker) {
      this.tracker = new Tracker();
      this.tracker.me = this;
      pos = true;
    }
    this.tracker.render(true).then(() => {
      if (pos) {
        me.pos();
      }
    });
  }

  pos() {
    let m = $("#sidebar").position().top || 5;
    var players = $("#players-active") || $("#players-inactive");
    let pos = {
      top: $(window).height() - m - ($(this.tracker.element).height() || 133),
      left: players.position().left + players.outerWidth() + m
    };
    this.tracker.setPosition(pos);
  }

  refresh() {
    this.refreshData();
    this.tracker.render(false);
  }

  refreshData() {
    this.threat = game.settings.get(KEY, "threat") || 0;
    this.momentum = game.settings.get(KEY, "momentum") || 0;
  }

  toggle(ui) {
    if (this.tracker?.state > Tracker.RENDER_STATES.NONE) {
      this.tracker.close();
      if (ui) {
        ui.removeClass("fa-box-open");
        ui.addClass("fa-box");
      }
    }
    else {
      this.show();
      if (ui) {
        ui.removeClass("fa-box");
        ui.addClass("fa-box-open");
      }
    }
  }

};

export const pools = new Pools();

Hooks.on("setup", function () {
  const def = { scope: "world", onChange: function () { pools.refresh() }, type: Number, default: 0 };
  game.settings.register(KEY, "threat", Object.assign({}, def, { name: "Threat" }));
  game.settings.register(KEY, "momentum", Object.assign({}, def, { name: "Momentum" }));
  game.settings.register(KEY, "trackerRefreshRate", Object.assign({}, def, { name: "Refresh Rate", default: 10 }));
});

Hooks.on("ready", function () {
  pools.refreshData();
  pools.show();
  if (game.user.isGM) {
    game.socket.on(SOCK_KEY, data => {
      let ct = null;
      switch (data.type) {
        case "threat-increase":
          pools.plusThreat();
          ct = game.i18n.localize("DUNE.chat.threat-increase");
          break;
        case "momentum-decrease":
          pools.minusMomentum();
          ct = game.i18n.localize("DUNE.chat.momentum-decrease");
          break;
        default:
          console.log("Unknown message: ", data);
      }
      if (ct)
        ChatMessage.create({ content: Handlebars.compile(ct)(data) });
    })
  }
});
