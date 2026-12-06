/* ==========================================================================
   Ashok Healthcare — Equipment Catalog & Image Gallery (assets/js/products.js)
   Folder-aware internal links to medical-equipment/, services/, physiotherapy/, about-us/
   ========================================================================== */

(function () {
  var WA_NUMBER = "917829753538";
  var prodScript = document.querySelector('script[src*="assets/js/products.js"]');
  var BASE = (typeof window.AH_BASE === "string")
    ? window.AH_BASE
    : (prodScript ? prodScript.getAttribute("src").split("assets/")[0] : "");

  function waLink(msg) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  function image(path) {
    return BASE + "assets/images/" + path;
  }

  var IMG = {
    bp: image("services_img/Elder Care Services.webp"),
    bp2: image("gallery/gallery2/gallery_1/WhatsApp Image 2026-09-25 at 7.47.34 PM (1).webp"),
    inj: image("services_img/Professional Nursing Care at Home.webp"),
    bedMed: image("gallery/gallery2/gallery_1/WhatsApp Image 2026-09-25 at 7.47.11 PM (1).webp"),
    wheel: image("equipment/Gemini_Generated_Image_7lik9w7lik9w7lik.webp"),
    physio: image("services_img/Physiotherapy at Home.webp"),
    physio2: image("services_img/Specialized Rehabilitation (Neuro & Ortho).webp"),
    physio3: image("services_img/Specialized Rehabilitation (Neuro & Ortho).webp"),
    physio4: image("Physiotherapy Services/Post-Surgery Joint Rehabilitation.webp"),
    physio5: image("Physiotherapy Services/Sports Injury & Kinetic Conditioning.webp"),
    icuMon: image("equipment/Cardiac Monitors.webp"),
    icuBed: image("equipment/3-Function Electric Hospital Bed.webp"),
    icuCrit: image("equipment/BiPAP  CPAP Machine.webp"),
    oxy: image("equipment/Homemedix Oxygen Concentrator.webp"),
    oxy2: image("equipment/Medical Oxygen Cylinder.webp"),
    oxim: image("equipment/Infusion & Syringe Pumps.webp"),
    walker: image("gallery/gallery2/gallery_1/WhatsApp Image 2026-09-25 at 7.47.38 PM (2).webp"),
    companion: image("gallery/gallery2/gallery_1/WhatsApp Image 2026-09-25 at 7.47.35 PM.webp"),
    founder: image("founder.webp")
  };

  var CATALOG = [
    { name: "3-Function Electric Hospital Bed", cat: "hospital-beds", catLabel: "Hospital Beds", img: IMG.icuBed, page: "medical-equipment/hospital-beds.html", short: "Motorized backrest, knee-elevation and height adjustment for safer home recovery.", specs: ["3-function motorized handset", "Side rails & IV pole provision (confirm model)", "Daily / weekly / monthly rental or purchase"] },
    { name: "5-Function Motorized ICU Bed", cat: "icu-beds", catLabel: "ICU Beds", img: image("equipment/5-Function Motorized ICU Bed.webp"), page: "medical-equipment/hospital-beds.html", short: "Full critical-care positioning bed for Home ICU and long-term bedridden care.", specs: ["5-function electric positioning", "Sanitised & tested at Yeshwanthpur hub", "Doorstep delivery, assembly & demo"] },
    { name: "5L Medical Oxygen Concentrator", cat: "oxygen-concentrators", catLabel: "Oxygen Concentrators", img: IMG.oxy, page: "medical-equipment/oxygen-concentrator.html", short: "Continuous oxygen therapy up to 5 LPM as prescribed by your treating doctor.", specs: ["Flow up to 5 LPM (use as prescribed)", "Filters cleaned & purity checked prior to dispatch", "Humidifier bottle & cannula setup demo"] },
    { name: "10L High-Flow Oxygen Concentrator", cat: "oxygen-concentrators", catLabel: "Oxygen Concentrators", img: IMG.oxy, page: "medical-equipment/oxygen-concentrator.html", short: "Higher-capacity concentrator for patients prescribed higher oxygen flow rates.", specs: ["Flow up to 10 LPM (doctor prescription required)", "Availability & model confirmed by area", "Rental & purchase enquiry options"] },
    { name: "Medical Oxygen Cylinder (Backup)", cat: "oxygen-cylinders", catLabel: "Oxygen Cylinders", img: IMG.oxy2, page: "medical-equipment/oxygen-concentrator.html", short: "Essential power-cut and transport backup oxygen cylinder with regulator & flowmeter.", specs: ["Cylinder size & regulator confirmed on enquiry", "Recommended alongside concentrator setups", "Refill coordination for active rentals"] },
    { name: "BiPAP Non-Invasive Respiratory Unit", cat: "bipap-cpap", catLabel: "BiPAP / CPAP Machines", img: IMG.icuCrit, page: "medical-equipment/bipap-cpap.html", short: "Bi-level positive airway pressure support for COPD and respiratory insufficiency.", specs: ["Pressures set strictly per doctor prescription", "Mask sizing & circuit sanitisation included", "Flexible weekly or monthly rental"] },
    { name: "Auto-CPAP Sleep Apnea Unit", cat: "bipap-cpap", catLabel: "BiPAP / CPAP Machines", img: IMG.icuCrit, page: "medical-equipment/bipap-cpap.html", short: "Continuous airway pressure support for obstructive sleep apnea at home.", specs: ["Settings aligned with sleep-study prescription", "Comfort mask fitting & care demo", "Trial rental before purchase available"] },
    { name: "Portable Home ICU Ventilator", cat: "ventilators", catLabel: "Ventilators", img: image("equipment/Portable Ventilators.webp"), page: "services/home-icu.html", short: "Critical-care portable ventilator coordinated for eligible Home ICU patients.", specs: ["Deployed strictly under intensivist prescription", "Biomedical check & power-backup review", "Recommended with 24/7 critical-care nurse"] },
    { name: "Multipara Cardiac Patient Monitor", cat: "patient-monitors", catLabel: "Patient Monitors", img: IMG.icuMon, page: "medical-equipment/patient-monitor.html", short: "Continuous bedside tracking of ECG, SpO2, NIBP, respiration and temperature.", specs: ["5-parameter vital monitoring & alarms", "Probes & electrodes checked before dispatch", "Bedside setup & family orientation"] },
    { name: "Portable Airway Suction Machine", cat: "suction-machines", catLabel: "Suction Machines", img: image("equipment/Home ICU Setup.webp"), page: "medical-equipment/suction-machine.html", short: "Medical suction unit for tracheostomy, ventilated and bedridden airway clearance.", specs: ["Adjustable vacuum gauge & collection jar", "Disinfected & sealed before delivery", "Safe suctioning guidance for caregivers"] },
    { name: "Standard Folding Wheelchair", cat: "wheelchairs", catLabel: "Wheelchairs", img: IMG.wheel, page: "medical-equipment/wheelchair.html", short: "Foldable manual wheelchair with hand brakes and footrests for daily home mobility.", specs: ["Easy fold for room transfers & hospital visits", "Sanitised & safety-checked frame", "Short-term or monthly rental"] },
    { name: "Volumetric IV Infusion Pump", cat: "infusion-pumps", catLabel: "Infusion Pumps", img: IMG.oxim, page: "medical-equipment/patient-monitor.html", short: "Controlled rate delivery of prescribed IV fluids and nutrition in Home ICU care.", specs: ["Rate programmed per physician order", "Battery backup for power transitions", "Availability confirmed on enquiry"] },
    { name: "Precision Medical Syringe Pump", cat: "syringe-pumps", catLabel: "Syringe Pumps", img: IMG.oxim, page: "medical-equipment/patient-monitor.html", short: "Accurate micro-infusion of critical or palliative medications under nursing care.", specs: ["Controlled syringe-based dosing", "Audible occlusion & completion alarms", "Coordinated with skilled home nursing"] },
    { name: "Alternating Anti-Bedsore Air Mattress", cat: "air-mattresses", catLabel: "Air Mattresses", img: image("equipment/3-Function Electric Hospital Bed.webp"), page: "medical-equipment/hospital-beds.html", short: "Alternating-pressure bubble/tubular mattress to help prevent pressure ulcers.", specs: ["Quiet compressor pump + mattress set", "Pairs with 3 or 5-function hospital beds", "Rental & purchase options"] },
    { name: "High-Back Reclining Commode Wheelchair", cat: "mobility-equipment", catLabel: "Mobility Equipment", img: IMG.wheel, page: "medical-equipment/wheelchair.html", short: "Reclining support wheelchair with elevated leg-rests for high-dependency patients.", specs: ["Reclining backrest & head support (confirm model)", "Suitable for stroke & geriatric care", "Doorstep delivery across Bengaluru"] },
    { name: "Adult Folding Walker & Mobility Aid", cat: "mobility-equipment", catLabel: "Mobility Equipment", img: IMG.walker, page: "physiotherapy/", short: "Height-adjustable walking frame supporting post-surgical and senior balance rehab.", specs: ["Lightweight frame with non-slip tips", "Used in ortho & geriatric rehab plans", "Purchase / rental confirmed on enquiry"] }
  ];

  var GALLERY_ITEMS = [
    { cat: "nursing", title: "Home Nursing Care for a Patient at Bedside", src: IMG.bedMed, page: "services/home-nursing.html" },
    { cat: "nursing", title: "Registered Nurse Providing Clinical Care at Home", src: IMG.inj, page: "services/home-nursing.html" },
    { cat: "elderly-care", title: "Senior Blood Pressure & Vital Monitoring at Home", src: IMG.bp, page: "services/elderly-care.html" },
    { cat: "elderly-care", title: "Elderly Care Support at Home", src: IMG.bp2, page: "services/elderly-care.html" },
    { cat: "nursing", title: "Post-Operative Medication & Bedside Assistance", src: image("gallery/gallery2/gallery_1/WhatsApp Image 2026-09-25 at 7.47.13 PM.webp"), page: "services/post-operative-care.html" },
    { cat: "elderly-care", title: "Care Team Supporting Older Adults", src: image("gallery/gallery2/gallery_1/WhatsApp Image 2026-09-25 at 7.47.36 PM (1).webp"), page: "services/palliative-care.html" },
    { cat: "elderly-care", title: "Assisted Living & Daily Senior Companionship", src: IMG.companion, page: "about-us/" },
    { cat: "rehabilitation", title: "Assisted Walking and Mobility Rehabilitation", src: IMG.walker, page: "physiotherapy/rehabilitation.html" },
    { cat: "rehabilitation", title: "In-Home Physiotherapy by Licensed BPT Therapist", src: IMG.physio, page: "physiotherapy/" },
    { cat: "rehabilitation", title: "Orthopedic Joint Strengthening & Recovery", src: IMG.physio2, page: "physiotherapy/orthopedic-rehabilitation.html" },
    { cat: "rehabilitation", title: "Stroke & Neuro Lower-Limb Rehabilitation", src: image("gallery/gallery2/gallery_1/WhatsApp Image 2026-09-25 at 7.47.38 PM (3).webp"), page: "physiotherapy/neuro-rehabilitation.html" },
    { cat: "rehabilitation", title: "Cervical, Shoulder & Spine Pain Relief Therapy", src: IMG.physio4, page: "physiotherapy/" },
    { cat: "rehabilitation", title: "Upper-Limb Functional Stretching Routine", src: IMG.physio5, page: "physiotherapy/rehabilitation.html" },
    { cat: "home-icu", title: "Home ICU Setup & Critical Care", src: image("equipment/Home ICU Setup.webp"), page: "services/home-icu.html" },
    { cat: "equipment", title: "Motorized Hospital & ICU Bed", src: image("equipment/5-Function Motorized ICU Bed.webp"), page: "medical-equipment/hospital-beds.html" },
    { cat: "home-icu", title: "BiPAP / CPAP & Critical Respiratory Care", src: IMG.icuCrit, page: "medical-equipment/bipap-cpap.html" },
    { cat: "equipment", title: "5L / 10L Oxygen Concentrator Therapy at Home", src: IMG.oxy, page: "medical-equipment/oxygen-concentrator.html" },
    { cat: "equipment", title: "Oxygen Cylinder Backup & Bedside Therapy", src: IMG.oxy2, page: "products/" },
    { cat: "equipment", title: "IV Infusion & Syringe Pump Equipment", src: IMG.oxim, page: "medical-equipment/patient-monitor.html" },
    { cat: "equipment", title: "Wheelchair & Assisted Mobility Equipment", src: IMG.wheel, page: "medical-equipment/wheelchair.html" },
    { cat: "leadership", title: "Ashok Healthcare Clinical Operations Leadership", src: IMG.founder, page: "about-us/founder.html" }
  ];

  function appendGalleryCollections() {
    var collections = window.AH_GALLERY_COLLECTIONS;
    if (!Array.isArray(collections)) return;

    var existingSources = Object.create(null);
    GALLERY_ITEMS.forEach(function (item) {
      existingSources[item.src] = item;
    });

    collections.forEach(function (collection) {
      var folder = "gallery/gallery2/" + collection.folder + "/";
      [
        { files: collection.images || [], type: "image", label: "photo" },
        { files: collection.videos || [], type: "video", label: "video" }
      ].forEach(function (group) {
        group.files.forEach(function (filename, index) {
          var src = image(folder + filename);
          if (existingSources[src]) {
            var existing = existingSources[src];
            existing.collectionCategories = existing.collectionCategories || [];
            existing.collectionCategories.push(collection.category);
            return;
          }
          var item = {
            cat: collection.category,
            title: collection.label + " " + group.label + " " + (index + 1),
            src: src,
            type: group.type
          };
          existingSources[src] = item;
          GALLERY_ITEMS.push(item);
        });
      });
    });
  }

  appendGalleryCollections();

  function renderCatalog() {
    var grid = document.getElementById("productGrid");
    if (!grid) return;

    var activeCat = "all";
    var searchInput = document.getElementById("productSearch");
    var countEl = document.getElementById("productCount");

    function draw() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var filtered = CATALOG.filter(function (p) {
        var matchCat = activeCat === "all" || p.cat === activeCat;
        var hay = (p.name + " " + p.catLabel + " " + p.short + " " + p.specs.join(" ")).toLowerCase();
        var matchQ = !q || hay.indexOf(q) !== -1;
        return matchCat && matchQ;
      });

      if (countEl) {
        countEl.textContent = "Showing " + filtered.length + " of " + CATALOG.length + " medical equipment items" + (q ? ' matching "' + q + '"' : "") + ".";
      }

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="col-12"><div class="info-box text-center py-4">' +
          '<h3 class="h6 fw-bold mb-1">No matching equipment found</h3>' +
          '<p class="small text-muted mb-3">Ask our Yeshwanthpur biomedical hub directly on WhatsApp for custom equipment availability.</p>' +
          '<a href="' + waLink("Hello Ashok Healthcare Team, I am looking for specific medical equipment in Bangalore. Please assist me.") + '" target="_blank" rel="noopener" class="btn btn-wa btn-sm-ah"><i class="bi bi-whatsapp"></i>Enquire on WhatsApp</a>' +
          '</div></div>';
        return;
      }

      grid.innerHTML = filtered.map(function (p) {
        var enqMsg = "Hello Ashok Healthcare Team, I want to enquire about rental/purchase of " + p.name + " (" + p.catLabel + ") in Bangalore. Please confirm availability and pricing.";
        return (
          '<div class="col-lg-4 col-md-6">' +
            '<article class="ah-card">' +
              '<div class="img-wrap">' +
                '<img class="card-img" src="' + p.img + '" alt="' + p.name + ' rental and sales in Bangalore" loading="lazy">' +
                '<span class="card-tag">' + p.catLabel + '</span>' +
              '</div>' +
              '<div class="card-body-ah">' +
                '<h3 class="h5 fw-bold">' + p.name + '</h3>' +
                '<p class="small text-muted mb-1">' + p.short + '</p>' +
                '<ul class="spec-list">' + p.specs.map(function (s) { return "<li>" + s + "</li>"; }).join("") + '</ul>' +
                '<small class="text-muted d-block mb-3 mt-auto">Pricing &amp; exact model specs confirmed upon area availability check.</small>' +
                '<div class="d-flex flex-wrap gap-2">' +
                  '<a href="' + BASE + p.page + '" class="btn btn-outline-ah btn-sm-ah">Product Info</a>' +
                  '<a href="' + waLink(enqMsg) + '" target="_blank" rel="noopener" class="btn btn-wa btn-sm-ah"><i class="bi bi-whatsapp"></i>Rental / Buy Enquiry</a>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }

    document.querySelectorAll(".js-cat-filter").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".js-cat-filter").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeCat = btn.getAttribute("data-cat") || "all";
        draw();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", draw);
    }

    draw();
  }

  function renderGallery() {
    var grid = document.getElementById("fullGalleryGrid");
    if (!grid) return;

    var activeCat = "all";
    var countEl = document.getElementById("galleryCount");

    function draw() {
      var items = GALLERY_ITEMS.filter(function (g) {
        return activeCat === "all" || g.cat === activeCat || (g.collectionCategories || []).indexOf(activeCat) !== -1;
      });
      if (countEl) {
        var videoCount = items.filter(function (item) { return item.type === "video"; }).length;
        countEl.textContent = "Displaying " + items.length + " media items (" + (items.length - videoCount) + " photos and " + videoCount + " videos).";
      }
      grid.innerHTML = items.map(function (g) {
        var isVideo = g.type === "video";
        var preview = isVideo
          ? '<div class="gallery-video-preview" aria-hidden="true"><i class="bi bi-play-circle-fill"></i><span>Video</span></div>'
          : '<img class="gallery-img js-lightbox" src="' + g.src + '" data-caption="' + g.title + '" alt="' + g.title + ' — Ashok Healthcare Bangalore" loading="lazy">';
        var action = isVideo
          ? '<button type="button" class="btn btn-primary-ah btn-sm-ah js-gallery-video-open" data-video-src="' + g.src + '" data-caption="' + g.title + '"><i class="bi bi-play-fill"></i>Open Video</button>'
          : (g.page
            ? '<a href="' + BASE + g.page + '" class="btn btn-outline-ah btn-sm-ah flex-shrink-0">View Service</a>'
            : '<button type="button" class="btn btn-outline-ah btn-sm-ah js-lightbox" data-lightbox-src="' + g.src + '" data-caption="' + g.title + '" aria-label="Open photo: ' + g.title + '"><i class="bi bi-arrows-fullscreen"></i>Open Photo</button>');
        return (
          '<div class="col-lg-4 col-md-6">' +
            '<figure class="gallery-card mb-0">' +
              '<div class="overflow-hidden position-relative">' +
                preview +
                '<span class="card-tag">' + g.cat.replace("-", " ") + '</span>' +
              '</div>' +
              '<figcaption class="p-3 d-flex justify-content-between align-items-start gap-2">' +
                '<div>' +
                  '<div class="fw-bold small" style="color:var(--secondary)">' + g.title + '</div>' +
                  '<div class="small text-muted text-capitalize">' + g.cat.replace("-", " ") + '</div>' +
                '</div>' +
                action +
              '</figcaption>' +
            '</figure>' +
          '</div>'
        );
      }).join("");
    }

    document.querySelectorAll(".js-gallery-filter").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".js-gallery-filter").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeCat = btn.getAttribute("data-cat") || "all";
        draw();
      });
    });

    draw();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderCatalog();
      renderGallery();
    });
  } else {
    renderCatalog();
    renderGallery();
  }
})();
