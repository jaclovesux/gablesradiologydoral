(function () {
  var tablist = document.querySelector(".tech-tablist");
  if (!tablist) {
    return;
  }
  var tabs = tablist.querySelectorAll('[role="tab"]');

  function activate(tab, focus) {
    for (var i = 0; i < tabs.length; i += 1) {
      var current = tabs[i];
      var selected = current === tab;
      current.setAttribute("aria-selected", selected ? "true" : "false");
      current.tabIndex = selected ? 0 : -1;
      var panel = document.getElementById(current.getAttribute("aria-controls"));
      if (panel) {
        panel.hidden = !selected;
      }
    }
    if (focus) {
      tab.focus();
    }
  }

  for (var t = 0; t < tabs.length; t += 1) {
    tabs[t].addEventListener("click", function () {
      activate(this, false);
    });
  }

  tablist.addEventListener("keydown", function (event) {
    var index = Array.prototype.indexOf.call(tabs, document.activeElement);
    if (index < 0) {
      return;
    }
    var next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % tabs.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = tabs.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    activate(tabs[next], true);
  });
})();
