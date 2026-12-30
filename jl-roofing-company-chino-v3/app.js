(function () {
  var signs = {
    attic: ["Are there attic leaks?", "Attic leaks are one sign the roof is failing. Early detection keeps a repair from becoming a larger cost. Call for a free inspection and estimate."],
    paint: ["Is paint blistering or peeling?", "Blistering or peeling paint is one sign the roof is failing. Call for a free inspection and estimate."],
    stain: ["Are there stains on ceilings or walls?", "Stains on interior ceilings and walls are one sign the roof is failing. Call for a free inspection and estimate."],
    shingle: ["Are shingles missing, cracked, or curled?", "Missing, cracked, or curled shingles are one sign the roof is failing. Call for a free inspection and estimate."],
    energy: ["Have energy costs gone up?", "Excessive energy costs are one sign the roof is failing. Call for a free inspection and estimate."]
  };
  var tabs = document.querySelectorAll(".seats [role=tab]");
  var panel = document.getElementById("sign-panel");
  var q = document.getElementById("sign-q");
  var a = document.getElementById("sign-a");
  function choose(tab) {
    tabs.forEach(function (other) { other.setAttribute("aria-selected", "false"); });
    tab.setAttribute("aria-selected", "true");
    var copy = signs[tab.getAttribute("data-sign")];
    q.textContent = copy[0];
    a.textContent = copy[1];
    panel.setAttribute("aria-labelledby", tab.id);
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { choose(tab); });
    tab.addEventListener("keydown", function (event) {
      var next = event.key === "ArrowRight" ? index + 1 : event.key === "ArrowLeft" ? index - 1 : -1;
      if (next < 0 || next >= tabs.length) return;
      event.preventDefault();
      tabs[next].focus();
      choose(tabs[next]);
    });
  });
  var form = document.getElementById("estimate-form");
  var status = document.getElementById("form-status");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.hidden = false;
    status.focus();
  });
})();
