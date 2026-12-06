/* ==========================================================================
   Ashok Healthcare — Main Initializer (assets/js/main.js)
   Copyright year, gallery lightbox modal, equipment quick-filter on Home
   ========================================================================== */

(function () {
  function initYear() {
    var y = new Date().getFullYear();
    document.querySelectorAll(".js-year").forEach(function (el) {
      el.textContent = y;
    });
  }

  function initLightbox() {
    var modalEl = document.getElementById("galleryModal");
    var modalImg = document.getElementById("galleryModalImg");
    var modalVideo = document.getElementById("galleryModalVideo");
    var modalCap = document.getElementById("galleryCaption");
    var videoError = document.getElementById("galleryVideoError");
    var videoDownload = document.getElementById("galleryVideoDownload");

    function clearVideoError() {
      if (videoError) videoError.classList.add("d-none");
      if (videoDownload) videoDownload.classList.add("d-none");
    }

    document.addEventListener("click", function (e) {
      var videoTrigger = e.target.closest(".js-gallery-video-open");
      if (videoTrigger && modalEl && modalImg && modalVideo && window.bootstrap) {
        clearVideoError();
        modalImg.classList.add("d-none");
        modalVideo.classList.remove("d-none");
        modalVideo.src = videoTrigger.getAttribute("data-video-src");
        if (videoDownload) videoDownload.href = modalVideo.src;
        modalVideo.load();
        if (modalCap) modalCap.textContent = videoTrigger.getAttribute("data-caption") || "";
        window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
        return;
      }

      var target = e.target.closest(".js-lightbox");
      if (!target) return;
      if (modalEl && modalImg && window.bootstrap) {
        if (modalVideo) {
          clearVideoError();
          modalVideo.pause();
          modalVideo.removeAttribute("src");
          modalVideo.load();
          modalVideo.classList.add("d-none");
        }
        modalImg.classList.remove("d-none");
        modalImg.src = target.getAttribute("data-lightbox-src") || target.getAttribute("src");
        modalImg.alt = target.getAttribute("alt") || "Ashok Healthcare image";
        if (modalCap) {
          modalCap.textContent = target.getAttribute("data-caption") || target.getAttribute("alt") || "";
        }
        window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
      }
    });

    if (modalEl && modalImg && modalVideo) {
      modalVideo.addEventListener("error", function () {
        if (!modalVideo.error || modalVideo.classList.contains("d-none")) return;
        if (videoError) videoError.classList.remove("d-none");
        if (videoDownload) {
          videoDownload.href = modalVideo.currentSrc || modalVideo.src;
          videoDownload.classList.remove("d-none");
        }
      });
      modalVideo.addEventListener("loadedmetadata", clearVideoError);
      modalEl.addEventListener("hidden.bs.modal", function () {
        clearVideoError();
        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.load();
        modalVideo.classList.add("d-none");
        modalImg.classList.remove("d-none");
      });
    }
  }

  function initHomeEquipTabs() {
    var buttons = document.querySelectorAll(".js-home-equip-filter");
    if (!buttons.length) return;
    var cards = document.querySelectorAll(".js-home-equip-item");
    var pendingFilters = new WeakMap();
    var motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-cat");
        var filterDuration = motionQuery && motionQuery.matches ? 0 : 200;
        buttons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        cards.forEach(function (card) {
          var show = cat === "all" || card.getAttribute("data-cat") === cat;
          var pending = pendingFilters.get(card);
          if (pending) {
            window.clearTimeout(pending);
            pendingFilters.delete(card);
          }

          if (show) {
            if (card.classList.contains("d-none")) {
              card.classList.remove("d-none");
              if (filterDuration) {
                card.classList.add("is-filtering");
                window.requestAnimationFrame(function () {
                  card.classList.remove("is-filtering");
                });
              }
            } else {
              card.classList.remove("is-filtering");
            }
            return;
          }

          if (card.classList.contains("d-none")) return;
          if (!filterDuration) {
            card.classList.add("d-none");
            card.classList.remove("is-filtering");
            return;
          }

          card.classList.add("is-filtering");
          pendingFilters.set(card, window.setTimeout(function () {
            card.classList.add("d-none");
            card.classList.remove("is-filtering");
            pendingFilters.delete(card);
          }, filterDuration));
        });
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initYear();
      initLightbox();
      initHomeEquipTabs();
    });
  } else {
    initYear();
    initLightbox();
    initHomeEquipTabs();
  }
})();
