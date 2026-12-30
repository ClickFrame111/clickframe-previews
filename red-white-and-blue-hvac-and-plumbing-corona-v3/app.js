(function () {
  var trades = {
    air: {
      q: "Is the air conditioner the problem?",
      items: [
        "Air conditioner installation, maintenance, and tune-up",
        "Digital wireless thermostats",
        "Duct replacement, air purifiers, and UV filtration",
        "Whole house fans"
      ]
    },
    heat: {
      q: "Is the heater the problem?",
      items: [
        "Heater installation, maintenance, and service",
        "Digital wireless thermostats",
        "Duct replacement, air purifiers, and UV filtration",
        "Whole house fans"
      ]
    },
    plumb: {
      q: "Is it a plumbing call?",
      items: [
        "Hot water heater replacement",
        "Tankless water heater installation and maintenance",
        "Clogged drain, stopped up toilet, and drain cleaning",
        "Leaking faucet, faucet replacement, and sink replacement",
        "Garbage disposal replacement",
        "Repipes, sewer repairs, and commercial plumbing"
      ]
    }
  };
  var tabs = document.querySelectorAll(".seats [role=tab]");
  var panel = document.getElementById("trade-panel");
  var q = document.getElementById("trade-q");
  var list = document.getElementById("trade-list");
  function choose(tab) {
    tabs.forEach(function (other) { other.setAttribute("aria-selected", "false"); });
    tab.setAttribute("aria-selected", "true");
    var data = trades[tab.getAttribute("data-trade")];
    q.textContent = data.q;
    list.innerHTML = data.items.map(function (item) { return "<li>" + item + "</li>"; }).join("");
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
