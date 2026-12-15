(function () {
  var scriptEl = document.currentScript;
  var expected = scriptEl && scriptEl.getAttribute("data-expected");
  var cfg = window.PORTFOLIO_CONFIG || {};
  var active = cfg.activeTheme === "studio" ? "studio" : "cli";
  if (expected && active !== expected) {
    window.location.replace("../" + active + "/index.html");
  }
})();
