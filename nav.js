/* Audit drop-down in the project nav: closes when you click elsewhere or press Escape */
(function () {
  "use strict";
  var drops = document.querySelectorAll(".nav-drop");
  if (!drops.length) return;

  function closeAll(except) {
    Array.prototype.forEach.call(drops, function (d) {
      if (d !== except) d.removeAttribute("open");
    });
  }

  document.addEventListener("click", function (e) {
    var inside = e.target.closest ? e.target.closest(".nav-drop") : null;
    closeAll(inside);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    Array.prototype.forEach.call(drops, function (d) {
      if (d.hasAttribute("open")) {
        d.removeAttribute("open");
        d.querySelector("summary").focus();
      }
    });
  });
})();
