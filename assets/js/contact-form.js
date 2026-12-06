/* ==========================================================================
   Ashok Healthcare — Enquiry Form & WhatsApp Workflow (assets/js/contact-form.js)
   Folder-aware asset paths + 8-field Indian mobile/email validation
   ========================================================================== */

(function () {
  var WA_NUMBER = "917829753538";
  var formScript = document.querySelector('script[src*="assets/js/contact-form.js"]');
  var BASE = (typeof window.AH_BASE === "string")
    ? window.AH_BASE
    : (formScript ? formScript.getAttribute("src").split("assets/")[0] : "");

  var SERVICES_LIST = [
    "Professional Home Nursing",
    "Home ICU & Critical Care",
    "Elderly Care & Assisted Living",
    "Post-Operative Care",
    "Palliative Care",
    "Physiotherapy at Home",
    "Neuro & Orthopedic Rehabilitation",
    "Stroke & Neuro Rehabilitation",
    "Orthopedic Rehabilitation",
    "Medical Equipment Rental & Sales",
    "Oxygen Concentrator",
    "Hospital / ICU Bed",
    "BiPAP / CPAP Machine",
    "Patient Monitor",
    "Wheelchair",
    "Suction Machine",
    "Ambulance Services",
    "Diagnostic Services",
    "Other / Need Guidance"
  ];

  var CARE_REQUIREMENTS = [
    "Daily living assistance (bathing, feeding, mobility)",
    "Clinical nursing procedures (IV, dressings, catheter, tracheostomy)",
    "Critical care monitoring (Home ICU)",
    "Physiotherapy / rehabilitation sessions",
    "Medical equipment rental or purchase",
    "Companionship & dementia supervision",
    "Patient transport / home diagnostics",
    "Not sure — please advise"
  ];

  var CONTACT_TIMES = [
    "Immediate / Urgent",
    "Morning (8 AM – 12 PM)",
    "Afternoon (12 PM – 4 PM)",
    "Evening (4 PM – 8 PM)",
    "Anytime"
  ];

  function buildFormHTML(idPrefix, presetService, compact) {
    var svcOptions = SERVICES_LIST.map(function (s) {
      var sel = presetService === s ? " selected" : "";
      return '<option value="' + s + '"' + sel + ">" + s + "</option>";
    }).join("");

    var careOptions = CARE_REQUIREMENTS.map(function (c) {
      return '<option value="' + c + '">' + c + "</option>";
    }).join("");

    var timeOptions = CONTACT_TIMES.map(function (t) {
      return '<option value="' + t + '">' + t + "</option>";
    }).join("");

    return (
      '<form class="form-ah js-ah-enquiry-form" id="form-' + idPrefix + '" data-prefix="' + idPrefix + '" novalidate>' +
        '<div class="d-flex align-items-center gap-3 mb-2">' +
          '<img src="' + BASE + 'assets/images/logo.webp" alt="Ashok Home Healthcare Services" width="128" height="36" style="width:128px;height:36px;object-fit:contain;background:#fff;padding:2px;border-radius:4px">' +
          '<div>' +
            '<h3 class="h5 fw-bold mb-0">' + (compact ? "Free Home Care Enquiry" : "Submit a Healthcare Enquiry") + '</h3>' +
            '<small class="text-muted">Validated details open directly in WhatsApp (+91 78297 53538).</small>' +
          '</div>' +
        '</div>' +
        '<div class="alert alert-danger d-none mt-3 py-2 small" id="err-' + idPrefix + '" role="alert"></div>' +
        '<div class="alert alert-success d-none mt-3 py-2 small" id="ok-' + idPrefix + '" role="status"></div>' +
        '<div class="row g-3 mt-1">' +
          '<div class="col-md-6">' +
            '<label for="name-' + idPrefix + '">Full Name *</label>' +
            '<input class="form-control" id="name-' + idPrefix + '" name="fullName" type="text" placeholder="e.g. Ramesh Kumar" required autocomplete="name">' +
          '</div>' +
          '<div class="col-md-6">' +
            '<label for="phone-' + idPrefix + '">Mobile Number *</label>' +
            '<input class="form-control" id="phone-' + idPrefix + '" name="mobileNumber" type="tel" inputmode="numeric" minlength="10" maxlength="10" pattern="[0-9]{10}" placeholder="10-digit mobile number" required autocomplete="tel-national">' +
          '</div>' +
          '<div class="col-md-6">' +
            '<label for="email-' + idPrefix + '">Email Address</label>' +
            '<input class="form-control" id="email-' + idPrefix + '" name="email" type="email" placeholder="you@example.com" autocomplete="email">' +
          '</div>' +
          '<div class="col-md-6">' +
            '<label for="loc-' + idPrefix + '">Patient Location *</label>' +
            '<input class="form-control" id="loc-' + idPrefix + '" name="patientLocation" type="text" placeholder="e.g. Malleshwaram, Bangalore" required>' +
          '</div>' +
          '<div class="col-md-6">' +
            '<label for="svc-' + idPrefix + '">Required Healthcare Service *</label>' +
            '<select class="form-select" id="svc-' + idPrefix + '" name="requiredService" required>' +
              '<option value="">Select a service…</option>' + svcOptions +
            '</select>' +
          '</div>' +
          '<div class="col-md-6">' +
            '<label for="care-' + idPrefix + '">Patient Care Requirements</label>' +
            '<select class="form-select" id="care-' + idPrefix + '" name="careRequirements">' + careOptions + '</select>' +
          '</div>' +
          '<div class="col-md-6">' +
            '<label for="time-' + idPrefix + '">Preferred Contact Time</label>' +
            '<select class="form-select" id="time-' + idPrefix + '" name="preferredTime">' + timeOptions + '</select>' +
          '</div>' +
          '<div class="col-md-6">' +
            '<label for="msg-' + idPrefix + '">Additional Message</label>' +
            '<input class="form-control" id="msg-' + idPrefix + '" name="message" type="text" placeholder="Condition, shift or rental duration…">' +
          '</div>' +
          '<div class="col-12 d-grid d-sm-flex gap-2 mt-2">' +
            '<button type="submit" class="btn btn-wa flex-grow-1"><i class="bi bi-whatsapp"></i>Submit Enquiry</button>' +
            '<a href="tel:+917829753538" class="btn btn-outline-ah"><i class="bi bi-telephone-fill"></i>Call Now</a>' +
          '</div>' +
          '<div class="col-12">' +
            '<small class="text-muted d-block">Submitting opens WhatsApp with your enquiry details pre-filled so you can review and send directly to our care coordinator.</small>' +
          '</div>' +
        '</div>' +
      '</form>'
    );
  }

  function validateAndSubmit(form) {
    var prefix = form.getAttribute("data-prefix");
    var val = function (key) {
      var el = document.getElementById(key + "-" + prefix);
      return el ? el.value.trim() : "";
    };

    var name = val("name");
    var rawPhone = val("phone");
    var email = val("email");
    var loc = val("loc");
    var svc = val("svc");
    var care = val("care");
    var time = val("time");
    var msg = val("msg");

    var errEl = document.getElementById("err-" + prefix);
    var okEl = document.getElementById("ok-" + prefix);

    function showError(text) {
      if (errEl) {
        errEl.textContent = text;
        errEl.classList.remove("d-none");
        errEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      if (okEl) okEl.classList.add("d-none");
    }

    if (name.length < 3) return showError("Please enter the full name (at least 3 characters).");
    if (!/^[6-9]\d{9}$/.test(rawPhone)) return showError("Please enter exactly 10 digits for an Indian mobile number starting with 6, 7, 8, or 9.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return showError("Please enter a valid email address, or leave the email field empty.");
    if (loc.length < 3) return showError("Please enter the patient's area/location in Bangalore.");
    if (!svc) return showError("Please select the required healthcare service.");

    var message =
      "Hello Ashok Healthcare Team,\n" +
      "I want to enquire about your " + svc + " in Bangalore. Please contact me.\n\n" +
      "Name: " + name + "\n" +
      "Phone: +91 " + rawPhone +
      (email ? "\nEmail: " + email : "") + "\n" +
      "Location: " + loc + "\n" +
      "Required Service: " + svc + "\n" +
      "Care Requirements: " + care + "\n" +
      "Preferred Contact Time: " + time + "\n" +
      "Message: " + (msg || "Please share availability and pricing.") + "\n\n" +
      "Please contact me regarding availability and pricing.";

    if (errEl) errEl.classList.add("d-none");
    if (okEl) {
      okEl.innerHTML = "<strong>Validated, " + name.split(" ")[0] + "!</strong> Opening WhatsApp with your pre-filled enquiry — press Send in WhatsApp to complete.";
      okEl.classList.remove("d-none");
    }

    var waUrl = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
    setTimeout(function () {
      window.open(waUrl, "_blank", "noopener");
    }, 450);
  }

  function mountEnquiryForms() {
    document.querySelectorAll(".ah-enquiry-mount").forEach(function (mount, idx) {
      var prefix = mount.getAttribute("data-id") || ("enq-" + idx);
      var preset = mount.getAttribute("data-preset") || "";
      var compact = mount.getAttribute("data-compact") === "true";
      mount.innerHTML = buildFormHTML(prefix, preset, compact);
    });

    document.querySelectorAll(".js-ah-enquiry-form").forEach(function (form) {
      if (form.dataset.bound === "1") return;
      form.dataset.bound = "1";
      var phoneInput = form.querySelector('input[name="mobileNumber"]');
      if (phoneInput) {
        phoneInput.addEventListener("input", function () {
          var digits = phoneInput.value.replace(/\D/g, "").slice(0, 10);
          if (phoneInput.value !== digits) phoneInput.value = digits;
        });
      }
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        validateAndSubmit(form);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountEnquiryForms);
  } else {
    mountEnquiryForms();
  }
})();
