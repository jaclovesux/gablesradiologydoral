(function () {
  var carousels = document.querySelectorAll("[data-carousel]");
  var lightbox = document.querySelector("[data-lightbox]");
  if (!carousels.length) {
    return;
  }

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
          if (!opener || !lightbox) {
            return;
          }
          opener.addEventListener("click", function () {
            var img = opener.querySelector("img");
            var caption = slide.querySelector("figcaption");
            var lightImg = lightbox.querySelector("img");
            var lightCaption = lightbox.querySelector("[data-lightbox-caption]");
            if (img && lightImg) {
              lightImg.src = img.src;
              lightImg.alt = img.alt || "";
            }
            if (lightCaption) {
              lightCaption.textContent = caption ? caption.textContent : "";
            }
            lightbox.classList.add("is-open");
            lightbox.setAttribute("aria-hidden", "false");
            document.body.classList.add("lightbox-open");
            carousel.setAttribute("data-index", String(index));
          });
        })(slides[s], s);
      }
    })(carousels[c]);
  }

  function closeLightbox() {
    if (!lightbox) {
      return;
    }
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
  }

  if (lightbox) {
    var closeBtn = lightbox.querySelector("[data-lightbox-close]");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
})();
