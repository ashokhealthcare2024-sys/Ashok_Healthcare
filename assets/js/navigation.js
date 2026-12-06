/* ==========================================================================
   Ashok Healthcare — Folder-Based Multi-Page Navigation (assets/js/navigation.js)
   Menu Folders: home/ | about-us/ | services/ | physiotherapy/ |
                 medical-equipment/ | products/ | blogs/ | contact-us/ | legal/
   ========================================================================== */

(function () {
  var navScript = document.querySelector('script[src*="assets/js/navigation.js"]');
  var BASE = navScript ? navScript.getAttribute("src").split("assets/")[0] : "";
  window.AH_BASE = BASE;

  var WA_BASE = "https://wa.me/917829753538?text=";
  var defaultWa = WA_BASE + encodeURIComponent(
    "Hello Ashok Healthcare Team, I want to enquire about your Home Nursing Services in Bangalore. Please contact me."
  );

  var HEADER_HTML =
    '<header class="main-header" id="mainHeader">' +
      '<nav class="navbar navbar-expand-xl py-2" aria-label="Primary Navigation">' +
        '<div class="container">' +
          '<a class="navbar-brand d-flex align-items-center gap-2" href="' + BASE + '" aria-label="Ashok Healthcare Home">' +
            '<img src="' + BASE + 'assets/images/logo.webp" alt="Ashok Home Healthcare Services — Healing with Heart" class="brand-logo-img" width="190" height="54">' +
          '</a>' +
          '<button class="navbar-toggler mobile-menu-toggle border-0 shadow-none" type="button" aria-controls="mainNav" aria-expanded="false" aria-label="Open navigation menu">' +
            '<i class="bi bi-list" aria-hidden="true"></i>' +
          '</button>' +
          '<div class="navbar-collapse" id="mainNav" aria-hidden="true">' +
            '<div class="mobile-nav-top">' +
              '<a class="navbar-brand d-flex align-items-center gap-2" href="' + BASE + '" aria-label="Ashok Healthcare Home">' +
                '<img src="' + BASE + 'assets/images/logo.webp" alt="Ashok Home Healthcare Services — Healing with Heart" class="brand-logo-img" width="190" height="54">' +
              '</a>' +
              '<button class="mobile-menu-close" type="button" aria-label="Close navigation menu"><i class="bi bi-x-lg" aria-hidden="true"></i></button>' +
            '</div>' +
            '<ul class="navbar-nav ms-auto align-items-xl-center">' +
              '<li class="nav-item"><a class="nav-link" data-nav="home" href="' + BASE + '">Home</a></li>' +
              '<li class="nav-item"><a class="nav-link" data-nav="about-us" href="' + BASE + 'about-us/">About Us</a></li>' +
              '<li class="nav-item dropdown position-static">' +
                '<a class="nav-link dropdown-toggle" data-nav="services" href="' + BASE + 'services/" id="servicesDropdown" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false">Services</a>' +
                '<div class="dropdown-menu mega-menu" aria-labelledby="servicesDropdown">' +
                  '<div class="row g-2">' +
                    '<div class="col-lg-4">' +
                      '<div class="mega-title">Clinical Care at Home</div>' +
                      '<a class="dropdown-item" href="' + BASE + 'services/home-nursing.html"><i class="bi bi-heart-pulse"></i>Professional Home Nursing</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'services/home-icu.html"><i class="bi bi-activity"></i>Home ICU &amp; Critical Care</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'services/elderly-care.html"><i class="bi bi-people"></i>Elderly Care &amp; Assisted Living</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'services/palliative-care.html"><i class="bi bi-flower1"></i>Palliative Care</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'services/post-operative-care.html"><i class="bi bi-bandage"></i>Post-Operative Care</a>' +
                      '<a class="dropdown-item fw-bold" href="' + BASE + 'services/"><i class="bi bi-grid"></i>View All Services</a>' +
                    '</div>' +
                    '<div class="col-lg-4">' +
                      '<div class="mega-title">Rehab &amp; Coordination</div>' +
                      '<a class="dropdown-item" href="' + BASE + 'physiotherapy/"><i class="bi bi-person-arms-up"></i>Physiotherapy at Home</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'physiotherapy/rehabilitation.html"><i class="bi bi-diagram-3"></i>Neuro &amp; Ortho Rehabilitation</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'physiotherapy/neuro-rehabilitation.html"><i class="bi bi-lightning-charge"></i>Stroke &amp; Neuro Rehab</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'physiotherapy/orthopedic-rehabilitation.html"><i class="bi bi-universal-access"></i>Orthopedic Rehabilitation</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'services/ambulance.html"><i class="bi bi-truck"></i>Ambulance Services</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'services/diagnostics.html"><i class="bi bi-clipboard2-pulse"></i>Diagnostic Services</a>' +
                    '</div>' +
                    '<div class="col-lg-4">' +
                      '<div class="mega-title">Home Medical Equipment</div>' +
                      '<a class="dropdown-item" href="' + BASE + 'medical-equipment/oxygen-concentrator.html"><i class="bi bi-wind"></i>Oxygen Concentrators</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'medical-equipment/hospital-beds.html"><i class="bi bi-hospital"></i>Hospital &amp; ICU Beds</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'medical-equipment/bipap-cpap.html"><i class="bi bi-lungs"></i>BiPAP / CPAP Machines</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'medical-equipment/patient-monitor.html"><i class="bi bi-activity"></i>Patient Monitors</a>' +
                      '<a class="dropdown-item" href="' + BASE + 'products/"><i class="bi bi-box-seam"></i>Full Equipment Catalog</a>' +
                      '<div class="mega-cta-box mt-2">' +
                        '<div class="small fw-bold" style="color:var(--secondary)">Need help choosing care?</div>' +
                        '<div class="small text-muted mb-2">Speak with our Yeshwanthpur coordinator.</div>' +
                        '<a href="' + defaultWa + '" target="_blank" rel="noopener" class="btn btn-wa btn-sm-ah w-100"><i class="bi bi-whatsapp"></i>Chat on WhatsApp</a>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</li>' +
              '<li class="nav-item"><a class="nav-link" data-nav="medical-equipment" href="' + BASE + 'medical-equipment/">Medical Equipment</a></li>' +
              '<li class="nav-item"><a class="nav-link" data-nav="products" href="' + BASE + 'products/">Products</a></li>' +
              '<li class="nav-item"><a class="nav-link" data-nav="blogs" href="' + BASE + 'blogs/">Blogs</a></li>' +
              '<li class="nav-item"><a class="nav-link" data-nav="contact-us" href="' + BASE + 'contact-us/">Contact Us</a></li>' +
              '<li class="nav-item desktop-nav-actions ms-xl-2 mt-2 mt-xl-0">' +
                '<div class="d-flex gap-2 flex-wrap">' +
                  '<a href="tel:+917829753538" class="btn btn-emergency"><i class="bi bi-telephone-fill"></i>Emergency</a>' +
                  '<a href="' + defaultWa + '" target="_blank" rel="noopener" class="btn btn-wa btn-sm-ah header-wa-btn"><i class="bi bi-whatsapp"></i>WhatsApp</a>' +
                '</div>' +
              '</li>' +
            '</ul>' +
            '<div class="mobile-nav-actions">' +
              '<a href="tel:+917829753538" class="btn btn-emergency"><i class="bi bi-telephone-fill"></i>Emergency</a>' +
              '<a href="' + defaultWa + '" target="_blank" rel="noopener" class="btn btn-wa"><i class="bi bi-whatsapp"></i>WhatsApp</a>' +
            '</div>' +
          '</div>' +
          '<div class="mobile-nav-backdrop" aria-hidden="true"></div>' +
        '</div>' +
      '</nav>' +
    '</header>';

  var FOOTER_HTML =
    '<section class="cta-band">' +
      '<div class="container">' +
        '<div class="row align-items-center g-4">' +
          '<div class="col-lg-6">' +
            '<h2 class="fw-bold h3 mb-2">Need Professional Healthcare Support at Home?</h2>' +
            '<p class="mb-0" style="color:#CFEEF8">Talk to our Bengaluru team today — availability, qualifications and pricing confirmed transparently.</p>' +
          '</div>' +
          '<div class="col-lg-6 d-flex flex-wrap gap-2 justify-content-lg-end cta-btns">' +
            '<a href="tel:+917829753538" class="btn btn-light fw-bold rounded-3 px-4 py-2"><i class="bi bi-telephone-fill me-2"></i>Call Now</a>' +
            '<a href="' + defaultWa + '" target="_blank" rel="noopener" class="btn btn-wa"><i class="bi bi-whatsapp"></i>WhatsApp Now</a>' +
            '<a href="' + BASE + 'contact-us/" class="btn btn-outline-light fw-bold rounded-3 px-4 py-2">Request a Callback</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<footer class="footer-ah pt-5 pb-4">' +
      '<div class="container">' +
        '<div class="row g-4 pb-4 border-bottom border-white border-opacity-10">' +
          '<div class="col-lg-3 col-md-6">' +
            '<a href="' + BASE + '" class="d-flex align-items-center gap-2 mb-3">' +
              '<img src="' + BASE + 'assets/images/logo.webp" alt="Ashok Home Healthcare Services — Healing with Heart" class="brand-logo-img" width="164" height="44">' +
            '</a>' +
            '<p style="font-size:.9rem;line-height:1.75">Professional nursing, Home ICU, physiotherapy, rehabilitation and medical equipment support at your doorstep across Bengaluru. Founded by Ashok Doddamani, B.Sc Nursing, MBA.</p>' +
            '<div class="d-flex gap-2 mt-3">' +
              '<a href="https://maps.app.goo.gl/AYZDX2eLoGjnKWXC9" target="_blank" rel="noopener" aria-label="Google Maps Profile" class="btn btn-outline-light btn-sm rounded-circle" style="display:grid;place-items:center;width:40px;height:40px;padding:0"><i class="bi bi-google"></i></a>' +
              '<a href="' + defaultWa + '" target="_blank" rel="noopener" aria-label="WhatsApp" class="btn btn-outline-light btn-sm rounded-circle" style="display:grid;place-items:center;width:40px;height:40px;padding:0"><i class="bi bi-whatsapp"></i></a>' +
              '<a href="tel:+917829753538" aria-label="Phone Call" class="btn btn-outline-light btn-sm rounded-circle" style="display:grid;place-items:center;width:40px;height:40px;padding:0"><i class="bi bi-telephone-fill"></i></a>' +
            '</div>' +
          '</div>' +
          '<div class="col-lg-2 col-md-6 col-6">' +
            '<h6>Quick Links</h6>' +
            '<a href="' + BASE + '">Home</a>' +
            '<a href="' + BASE + 'about-us/">About Us</a>' +
            '<a href="' + BASE + 'about-us/founder.html">Founder Profile</a>' +
            '<a href="' + BASE + 'services/">All Services</a>' +
            '<a href="' + BASE + 'products/">Products Catalog</a>' +
            '<a href="' + BASE + 'about-us/gallery.html">Image Gallery</a>' +
            '<a href="' + BASE + 'about-us/faq.html">FAQs</a>' +
            '<a href="' + BASE + 'blogs/">Healthcare Blogs</a>' +
            '<a href="' + BASE + 'about-us/careers.html">Careers</a>' +
            '<a href="' + BASE + 'contact-us/">Contact Us</a>' +
          '</div>' +
          '<div class="col-lg-3 col-md-6 col-6">' +
            '<h6>Healthcare Services</h6>' +
            '<a href="' + BASE + 'services/home-nursing.html">Professional Home Nursing</a>' +
            '<a href="' + BASE + 'services/home-icu.html">Home ICU &amp; Critical Care</a>' +
            '<a href="' + BASE + 'services/elderly-care.html">Elderly Care &amp; Assisted Living</a>' +
            '<a href="' + BASE + 'services/palliative-care.html">Palliative Care</a>' +
            '<a href="' + BASE + 'services/post-operative-care.html">Post-Operative Care</a>' +
            '<a href="' + BASE + 'physiotherapy/">Physiotherapy at Home</a>' +
            '<a href="' + BASE + 'physiotherapy/rehabilitation.html">Neuro &amp; Ortho Rehabilitation</a>' +
            '<a href="' + BASE + 'services/ambulance.html">Ambulance Services</a>' +
            '<a href="' + BASE + 'services/diagnostics.html">Diagnostic Services</a>' +
          '</div>' +
          '<div class="col-lg-4 col-md-6">' +
            '<h6>Equipment &amp; Contact</h6>' +
            '<a href="' + BASE + 'medical-equipment/">Medical Equipment Rental &amp; Sales</a>' +
            '<a href="' + BASE + 'medical-equipment/oxygen-concentrator.html">Oxygen Concentrators (5L &amp; 10L)</a>' +
            '<a href="' + BASE + 'medical-equipment/hospital-beds.html">Motorized Hospital &amp; ICU Beds</a>' +
            '<a href="' + BASE + 'medical-equipment/bipap-cpap.html">BiPAP / CPAP Machines</a>' +
            '<a href="' + BASE + 'medical-equipment/patient-monitor.html">Patient Monitors</a>' +
            '<a href="' + BASE + 'medical-equipment/wheelchair.html">Wheelchairs</a>' +
            '<a href="' + BASE + 'medical-equipment/suction-machine.html">Suction Machines</a>' +
            '<p class="mt-3 mb-1" style="font-size:.9rem"><i class="bi bi-telephone-fill me-2" style="color:#5EEAD4"></i>Phone: <a href="tel:+917829753538" class="inline-link text-white">+91 78297 53538</a></p>' +
            '<p class="mb-1" style="font-size:.9rem"><i class="bi bi-whatsapp me-2" style="color:#5EEAD4"></i>WhatsApp: <a href="https://wa.me/917829753538" target="_blank" rel="noopener" class="inline-link text-white">+91 78297 53538</a></p>' +
            '<p class="mb-1" style="font-size:.9rem"><i class="bi bi-envelope me-2" style="color:#5EEAD4"></i>Enquiries: <a href="' + BASE + 'contact-us/" class="inline-link text-white">Online Enquiry Form</a></p>' +
            '<p class="mb-0" style="font-size:.9rem"><i class="bi bi-geo-alt me-2" style="color:#5EEAD4"></i>Yeshwanthpur, Bengaluru, Karnataka</p>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom-row d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 pt-4" style="font-size:.85rem">' +
          '<span class="footer-copyright">&copy; <span class="js-year">2026</span> Ashok Healthcare, Bengaluru. All rights reserved.</span>' +
          '<span class="footer-legal-links d-flex gap-3 flex-wrap justify-content-center">' +
            '<a href="' + BASE + 'legal/privacy-policy.html" class="inline-link">Privacy Policy</a>' +
            '<a href="' + BASE + 'legal/terms-of-service.html" class="inline-link">Terms &amp; Conditions</a>' +
            '<a href="' + BASE + 'legal/medical-disclaimer.html" class="inline-link">Medical Disclaimer</a>' +
            '<a href="' + BASE + 'sitemap.xml" class="inline-link">Sitemap</a>' +
          '</span>' +
        '</div>' +
      '</div>' +
    '</footer>' +
    '<a class="wa-float" href="' + defaultWa + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="bi bi-whatsapp"></i></a>' +
    '<button class="back-top" id="backTop" type="button" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>' +
    '<div class="modal fade" id="galleryModal" tabindex="-1" aria-hidden="true">' +
      '<div class="modal-dialog modal-dialog-centered modal-lg">' +
        '<div class="modal-content border-0 rounded-4 overflow-hidden">' +
          '<div class="modal-header border-0 pb-0">' +
            '<span class="fw-bold text-truncate" id="galleryCaption"></span>' +
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
          '</div>' +
          '<div class="modal-body pt-2">' +
            '<img id="galleryModalImg" class="img-fluid rounded-3 w-100 gallery-modal-img" alt="Ashok Healthcare gallery preview">' +
            '<video id="galleryModalVideo" class="gallery-modal-video d-none" controls playsinline preload="metadata" aria-label="Gallery video player"></video>' +
            '<div id="galleryVideoError" class="alert alert-warning mt-3 mb-2 d-none" role="status">This video could not be played in this browser. Try a current browser or download the original file.</div>' +
            '<a id="galleryVideoDownload" class="btn btn-outline-ah btn-sm-ah d-none" href="#" download>Download original video</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

  function mountLayout() {
    var headerMount = document.getElementById("site-header");
    var mainContent = document.querySelector("main");
    if (headerMount && mainContent && (mainContent.compareDocumentPosition(headerMount) & Node.DOCUMENT_POSITION_FOLLOWING)) {
      mainContent.parentNode.insertBefore(headerMount, mainContent);
    }
    if (headerMount && !headerMount.children.length) {
      headerMount.innerHTML = HEADER_HTML;
    }
    var footerMount = document.getElementById("site-footer");
    if (footerMount && !footerMount.children.length) {
      footerMount.innerHTML = FOOTER_HTML;
    }
  }

  function highlightActiveNav() {
    var path = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    var activeSection = "home";

    if (path.indexOf("/about-us/") !== -1) activeSection = "about-us";
    else if (path.indexOf("/services/") !== -1 || path.indexOf("/physiotherapy/") !== -1) activeSection = "services";
    else if (path.indexOf("/medical-equipment/") !== -1) activeSection = "medical-equipment";
    else if (path.indexOf("/products/") !== -1) activeSection = "products";
    else if (path.indexOf("/blogs/") !== -1) activeSection = "blogs";
    else if (path.indexOf("/contact-us/") !== -1) activeSection = "contact-us";
    else if (path.indexOf("/legal/") !== -1) activeSection = "";

    document.querySelectorAll(".navbar-nav .nav-link[data-nav]").forEach(function (link) {
      if (link.getAttribute("data-nav") === activeSection) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });

    document.querySelectorAll(".dropdown-item").forEach(function (item) {
      var href = (item.getAttribute("href") || "").replace(/^(\.\.\/|\.\/)+/, "").toLowerCase();
      if (href && path.slice(-href.length) === href) {
        item.classList.add("active");
      }
    });
  }

  function initScrollChrome() {
    var header = document.querySelector(".main-header");
    var backTop = document.getElementById("backTop");
    var navPanel = document.getElementById("mainNav");
    var navToggle = document.querySelector(".mobile-menu-toggle");
    var navClose = document.querySelector(".mobile-menu-close");
    var navBackdrop = document.querySelector(".mobile-nav-backdrop");
    var mobileNavQuery = window.matchMedia("(max-width: 1199.98px)");

    function setMenuOpen(open, returnFocus) {
      if (!header || !navPanel || !navToggle) return;
      header.classList.toggle("nav-open", open);
      navPanel.classList.toggle("is-open", open);
      navPanel.setAttribute("aria-hidden", String(!open && mobileNavQuery.matches));
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      document.body.classList.toggle("nav-open", open);

      if (!open) {
        navPanel.querySelectorAll(".dropdown-menu.show").forEach(function (menu) {
          menu.classList.remove("show");
          var trigger = menu.parentElement.querySelector(".dropdown-toggle");
          if (trigger) trigger.setAttribute("aria-expanded", "false");
        });
        if (returnFocus) navToggle.focus();
      }
    }

    if (navToggle && navPanel) {
      navToggle.addEventListener("click", function () {
        setMenuOpen(!navPanel.classList.contains("is-open"), false);
        if (navPanel.classList.contains("is-open") && navClose) navClose.focus();
      });

      if (navClose) {
        navClose.addEventListener("click", function () {
          setMenuOpen(false, true);
        });
      }

      if (navBackdrop) {
        navBackdrop.addEventListener("click", function () {
          setMenuOpen(false, true);
        });
      }

      navPanel.addEventListener("click", function (event) {
        var target = event.target;
        var serviceToggle = target.closest("#servicesDropdown");

        if (mobileNavQuery.matches && serviceToggle) {
          event.preventDefault();
          event.stopPropagation();
          var serviceMenu = document.querySelector("#servicesDropdown + .mega-menu");
          if (serviceMenu) {
            var expand = !serviceMenu.classList.contains("show");
            navPanel.querySelectorAll(".dropdown-menu.show").forEach(function (menu) {
              menu.classList.remove("show");
              var trigger = menu.parentElement.querySelector(".dropdown-toggle");
              if (trigger) trigger.setAttribute("aria-expanded", "false");
            });
            serviceMenu.classList.toggle("show", expand);
            serviceToggle.setAttribute("aria-expanded", String(expand));
          }
          return;
        }

        if (mobileNavQuery.matches && target.closest("a[href]")) {
          setMenuOpen(false, false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (!navPanel.classList.contains("is-open")) return;
        if (event.key === "Escape") {
          setMenuOpen(false, true);
          return;
        }
        if (event.key === "Tab") {
          var focusable = Array.prototype.filter.call(
            navPanel.querySelectorAll('a[href], button:not([disabled])'),
            function (element) { return element.getClientRects().length > 0; }
          );
          if (!focusable.length) return;
          var first = focusable[0];
          var last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });

      var updateNavForViewport = function () {
        setMenuOpen(false, false);
        navPanel.setAttribute("aria-hidden", String(mobileNavQuery.matches));
      };
      updateNavForViewport();
      if (mobileNavQuery.addEventListener) {
        mobileNavQuery.addEventListener("change", updateNavForViewport);
      } else {
        mobileNavQuery.addListener(updateNavForViewport);
      }
    }

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (backTop) backTop.classList.toggle("show", y > 520);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

  }

  mountLayout();
  highlightActiveNav();
  initScrollChrome();
})();
