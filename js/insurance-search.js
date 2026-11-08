(function () {
  var input = document.getElementById("insurance-search");
  var cards = document.querySelectorAll(".insurance-card");
  var empty = document.getElementById("insurance-empty");
  if (!input) {
    return;
  }

  function filterCards() {
    var query = input.value.trim().toLowerCase();
    var visible = 0;
    for (var i = 0; i < cards.length; i += 1) {
      var name = cards[i].getAttribute("data-name") || "";
      var match = name.toLowerCase().indexOf(query) !== -1;
      cards[i].hidden = !match;
      if (match) {
        visible += 1;
      }
    }
    if (empty) {
      empty.classList.toggle("is-visible", visible === 0);
    }
  }

  input.addEventListener("input", filterCards);
  input.addEventListener("change", filterCards);
  input.addEventListener("keyup", filterCards);
})();
