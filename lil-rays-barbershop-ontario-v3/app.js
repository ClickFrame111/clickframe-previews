(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seats = {
    haircut: ["What does a haircut cost?", "Haircut, $35. Call (951) 332-1664 to hold a chair."],
    kids: ["What does a kids cut cost?", "Kids, $35. Any style for any age."],
    flattop: ["Do you cut a flat top?", "Flat top, $35. Razors and clippers."],
    razor: ["What does a razor cut cost?", "Razor, $37."],
    beard: ["What does beard work cost?", "Beard trim and line up, $8. Hot lather shave, beard trim, and line up, $13."]
  };
  var tabs = document.querySelectorAll(".seats [role=tab]");
  var panel = document.getElementById("seat-panel");
  var q = document.getElementById("seat-q");
  var a = document.getElementById("seat-a");
  function choose(tab) {
    tabs.forEach(function (other) { other.setAttribute("aria-selected", "false"); });
    tab.setAttribute("aria-selected", "true");
    var copy = seats[tab.getAttribute("data-seat")];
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

  var form = document.getElementById("chair-form");
  var status = document.getElementById("form-status");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.hidden = false;
    status.focus();
  });

  var track = document.querySelector(".walk-track");
  var stage = document.querySelector(".walk-stage");
  var copy = document.querySelector(".walk-copy");
  var bar = document.querySelector(".sticky-cta");
  var shots = document.querySelectorAll(".walk-shot");
  var lines = document.querySelectorAll(".walk-line");
  var mobile = window.matchMedia("(max-width: 799px)");
  function setScene(index) {
    shots.forEach(function (shot, i) { shot.classList.toggle("is-on", i === index); });
    lines.forEach(function (line, i) { line.classList.toggle("is-on", i === index); });
  }
  function placeCopy() {
    if (!copy) return;
    if (reduce || mobile.matches || !stage || !bar) {
      copy.style.bottom = "";
      return;
    }
    var overflow = stage.getBoundingClientRect().bottom - bar.getBoundingClientRect().top;
    copy.style.bottom = Math.max(22, overflow + 18) + "px";
  }
  function onScroll() {
    if (reduce || mobile.matches || !track) {
      placeCopy();
      return;
    }
    var rect = track.getBoundingClientRect();
    var span = track.offsetHeight - window.innerHeight;
    var p = Math.min(1, Math.max(0, -rect.top / span));
    var index = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
    setScene(index);
    placeCopy();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
