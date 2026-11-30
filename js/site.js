(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  var panel = document.querySelector("[data-nav-panel]");
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var open = panel.hasAttribute("hidden");
      panel.toggleAttribute("hidden", !open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        panel.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var main = gallery.querySelector("[data-gallery-main]");
    var buttons = gallery.querySelectorAll("[data-src]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        main.src = button.getAttribute("data-src");
        main.alt = button.getAttribute("data-alt") || "";
        main.style.objectPosition = button.getAttribute("data-position") || "center";
        buttons.forEach(function (item) {
          item.setAttribute("aria-pressed", item === button ? "true" : "false");
        });
      });
    });
  });
})();
