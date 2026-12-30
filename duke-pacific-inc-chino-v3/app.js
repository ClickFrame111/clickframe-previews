(function () {
  var items = {
    panel: ["Is it a panelized roof?", "A hybrid roof structure using open web steel girders and joists with traditional panelized wood deck."],
    steel: ["Is it a steel deck?", "Open web steel girders and joists with steel deck for roof or floor systems."],
    wood: ["Is it a wood joist roof?", "I-joist purlins and joists, or open web wood purlins, for roof structure designs."],
    glulam: ["Does the design use glulam?", "Glulam beams for structural design, including arches and bridges."],
    frame: ["Is it commercial framing?", "Vertical walls, mansards, soffits, towers, and commercial wood framing."],
    seismic: ["Does the roof or floor need a seismic retrofit?", "Upgrade a roof or floor system to meet current building code."],
    repair: ["Is a roof member damaged?", "Repair a damaged roof member, or upgrade to add new loads."]
  };
  var tabs = document.querySelectorAll(".seats [role=tab]");
  var panel = document.getElementById("struct-panel");
  var q = document.getElementById("struct-q");
  var a = document.getElementById("struct-a");
  function choose(tab) {
    tabs.forEach(function (other) { other.setAttribute("aria-selected", "false"); });
    tab.setAttribute("aria-selected", "true");
    var copy = items[tab.getAttribute("data-item")];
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
