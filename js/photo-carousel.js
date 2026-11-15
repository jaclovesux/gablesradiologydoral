(function () {
  var carousels = document.querySelectorAll("[data-carousel]");
  var galleries = document.querySelectorAll("[data-gallery]");
  var lightbox = document.querySelector("[data-lightbox]");
  var lightImg = lightbox ? lightbox.querySelector("[data-lightbox-image]") : null;
  if (lightbox && !lightImg) {
    lightImg = lightbox.querySelector(".photo-lightbox-inner img");
  }
  var lightCaption = lightbox ? lightbox.querySelector("[data-lightbox-caption]") : null;
  var activeItems = [];
  var activeIndex = 0;

  function showSlide(carousel, index) {
    var slides = carousel.querySelectorAll(".photo-carousel-slide");
    var total = slides.length;
    if (!total) {
      return;
    }
    var next = ((index % total) + total) % total;
    carousel.setAttribute("data-index", String(next));
    for (var i = 0; i < total; i += 1) {
      var active = i === next;
      slides[i].classList.toggle("is-active", active);
      slides[i].hidden = !active;
    }
  }

  function itemsFromSlides(slides) {
    var list = [];
    for (var i = 0; i < slides.length; i += 1) {
      var img = slides[i].querySelector("img");
      var caption = slides[i].querySelector("figcaption");
      list.push({
        src: img ? img.src : "",
        alt: img ? img.alt || "" : "",
        caption: caption ? caption.textContent.trim() : "",
      });
    }
    return list;
  }

  function itemsFromCards(cards) {
    var list = [];
    for (var i = 0; i < cards.length; i += 1) {
      var img = cards[i].querySelector("img");
      var caption = cards[i].querySelector(".gallery-card-caption");
      list.push({
        src: img ? img.src : "",
        alt: img ? img.alt || "" : "",
        caption: caption ? caption.textContent.trim() : "",
      });
    }
    return list;
  }

  function renderLightbox() {
    if (!lightbox || !activeItems.length) {
      return;
    }
    var item = activeItems[activeIndex];
    if (lightImg) {
      lightImg.src = item.src;
      lightImg.alt = item.alt;
    }
    if (lightCaption) {
      lightCaption.textContent = item.caption;
      lightCaption.hidden = !item.caption;
    }
  }

  function openLightbox(items, index) {
    if (!lightbox) {
      return;
    }
    activeItems = items;
    activeIndex = ((index % items.length) + items.length) % items.length;
    renderLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    if (!lightbox) {
      return;
    }
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
  }

  function stepLightbox(delta) {
    if (!activeItems.length) {
      return;
    }
    activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
    renderLightbox();
  }

  for (var c = 0; c < carousels.length; c += 1) {
    (function (carousel) {
      var slides = carousel.querySelectorAll(".photo-carousel-slide");
      showSlide(carousel, 0);
      var prev = carousel.querySelector("[data-carousel-prev]");
      var next = carousel.querySelector("[data-carousel-next]");
      if (prev) {
        prev.addEventListener("click", function () {
          showSlide(carousel, Number(carousel.getAttribute("data-index") || 0) - 1);
        });
      }
      if (next) {
        next.addEventListener("click", function () {
          showSlide(carousel, Number(carousel.getAttribute("data-index") || 0) + 1);
        });
      }
      for (var s = 0; s < slides.length; s += 1) {
        (function (slide, index) {
          var opener = slide.querySelector(".photo-carousel-open");
          if (!opener) {
            return;
          }
          opener.addEventListener("click", function () {
            openLightbox(itemsFromSlides(slides), index);
            carousel.setAttribute("data-index", String(index));
          });
        })(slides[s], s);
      }
    })(carousels[c]);
  }

  for (var g = 0; g < galleries.length; g += 1) {
    (function (gallery) {
      var cards = gallery.querySelectorAll(".gallery-card");
      for (var i = 0; i < cards.length; i += 1) {
        (function (card, index) {
          var opener = card.querySelector(".gallery-card-open");
          if (!opener) {
            return;
          }
          opener.addEventListener("click", function () {
            openLightbox(itemsFromCards(cards), index);
          });
        })(cards[i], i);
      }
    })(galleries[g]);
  }

  if (lightbox) {
    var closeBtn = lightbox.querySelector("[data-lightbox-close]");
    var prevBtn = lightbox.querySelector("[data-lightbox-prev]");
    var nextBtn = lightbox.querySelector("[data-lightbox-next]");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        stepLightbox(-1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        stepLightbox(1);
      });
    }
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!lightbox || !lightbox.classList.contains("is-open")) {
      return;
    }
    if (event.key === "Escape") {
      closeLightbox();
    }
    if (event.key === "ArrowLeft") {
      stepLightbox(-1);
    }
    if (event.key === "ArrowRight") {
      stepLightbox(1);
    }
  });
})();
