/* ==========================================================================
   Ashok Healthcare — Animations & Verified Counters (assets/js/animations.js)
   ========================================================================== */

(function () {
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initReveal() {
    var elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach(function (el) { el.classList.add("visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    elements.forEach(function (el) { observer.observe(el); });
  }

  function initCounters() {
    var counters = document.querySelectorAll(".counter[data-count]");
    if (!counters.length) return;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      counters.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);
        var target = parseInt(el.getAttribute("data-count"), 10) || 0;
        var start = performance.now();
        var duration = 1300;

        function step(now) {
          var progress = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased);
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = target;
          }
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.45 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  function initAOS() {
    if (window.AOS && !prefersReduced) {
      try {
        window.AOS.init({ duration: 680, once: true, offset: 45 });
      } catch (e) {
        /* ignore optional library errors */
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initReveal();
      initCounters();
      initAOS();
    });
  } else {
    initReveal();
    initCounters();
    initAOS();
  }
})();
