(function () {
  var root = document.querySelector(".lang-select");
  if (!root) {
    return;
  }
  var toggle = root.querySelector(".lang-toggle");
  var menu = root.querySelector(".lang-menu");
  if (!toggle || !menu) {
    return;
  }

  function close() {
    root.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  function open() {
    root.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
  }

  toggle.addEventListener("click", function (event) {
    event.stopPropagation();
    if (root.classList.contains("is-open")) {
      close();
    } else {
      if (typeof closePages === "function") {
        closePages();
      }
      open();
    }
  });

  menu.addEventListener("click", function (event) {
    event.stopPropagation();
    var button = event.target.closest("[data-lang]");
    if (button && window.GRAI18n) {
      window.GRAI18n.setLang(button.getAttribute("data-lang"));
    }
    close();
  });

  document.addEventListener("click", function (event) {
    if (!root.contains(event.target)) {
      close();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      close();
    }
  });

  var pageRoot = document.querySelector(".page-select");
  if (!pageRoot) {
    return;
  }
  var pageToggle = pageRoot.querySelector(".page-toggle");
  var pageMenu = pageRoot.querySelector(".page-menu");
  if (!pageToggle || !pageMenu) {
    return;
  }

  function closePages() {
    pageRoot.classList.remove("is-open");
    pageToggle.setAttribute("aria-expanded", "false");
  }

  pageToggle.addEventListener("click", function (event) {
    event.stopPropagation();
    if (pageRoot.classList.contains("is-open")) {
      closePages();
    } else {
      close();
      pageRoot.classList.add("is-open");
      pageToggle.setAttribute("aria-expanded", "true");
    }
  });

  pageMenu.addEventListener("click", function (event) {
    event.stopPropagation();
  });

  document.addEventListener("click", function (event) {
    if (!pageRoot.contains(event.target)) {
      closePages();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closePages();
    }
  });
})();
