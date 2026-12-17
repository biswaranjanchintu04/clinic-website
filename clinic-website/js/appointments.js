/**
 * ============================================================================
 * CLINIC WEBSITE TEMPLATE — APPOINTMENT BOOKING & VALIDATION (appointments.js)
 * ============================================================================
 * Handles:
 * - Dynamic doctor & department dropdown population from CLINIC_CONFIG
 * - Single-page pre-selection when clicking any Doctor or Service card
 * - Past-date prevention & Indian mobile number format validation
 * - Transparent demo submission message (noting backend requirement)
 * - Pre-filled WhatsApp appointment message using encodeURIComponent()
 * ============================================================================
 */

(function () {
  "use strict";

  const CFG = window.CLINIC_CONFIG;
  if (!CFG) return;

  function getTodayLocalISO() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function normalizeIndianMobile(raw) {
    const stripped = String(raw || "").replace(/[\s\-()]/g, "");
    if (/^\+91[6-9]\d{9}$/.test(stripped)) return stripped;
    if (/^91[6-9]\d{9}$/.test(stripped)) return `+${stripped}`;
    if (/^0[6-9]\d{9}$/.test(stripped)) return `+91${stripped.slice(1)}`;
    if (/^[6-9]\d{9}$/.test(stripped)) return `+91${stripped}`;
    return null;
  }

  function setFieldError(inputEl, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.classList.toggle("is-invalid", Boolean(message));
      inputEl.setAttribute("aria-invalid", message ? "true" : "false");
    }
    if (errEl) {
      errEl.textContent = message || "";
    }
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function buildBookingWhatsAppMessage(data) {
    return [
      `Hello ${CFG.clinic.name},`,
      `I would like to request an appointment:`,
      ``,
      `Patient Name: ${data.patientName}`,
      `Mobile Number: ${data.mobileNormalized || data.mobile}`,
      data.email ? `Email: ${data.email}` : null,
      `Selected Doctor: ${data.doctorName}`,
      `Department: ${data.department}`,
      `Preferred Date: ${formatDisplayDate(data.date)}`,
      `Preferred Time: ${data.time}`,
      `Reason for Visit: ${data.reason}`
    ]
      .filter((line) => line !== null)
      .join("\n");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("appointmentForm");
    if (!form) return;

    const nameEl = document.getElementById("patientName");
    const mobileEl = document.getElementById("patientMobile");
    const emailEl = document.getElementById("patientEmail");
    const doctorEl = document.getElementById("doctorSelect");
    const deptEl = document.getElementById("departmentSelect");
    const dateEl = document.getElementById("appointmentDate");
    const timeEl = document.getElementById("appointmentTime");
    const reasonEl = document.getElementById("visitReason");
    const whatsappSubmitBtn = document.getElementById("whatsappBookingBtn");
    const statusBox = document.getElementById("appointmentFormStatus");

    // 1. Prevent past appointment dates
    const todayISO = getTodayLocalISO();
    if (dateEl) {
      dateEl.setAttribute("min", todayISO);
    }

    // 2. Populate doctors and departments from config.js
    if (doctorEl) {
      doctorEl.innerHTML =
        `<option value="">-- Select Doctor --</option>` +
        CFG.doctors
          .map(
            (d) =>
              `<option value="${window.ClinicUtils.escapeHtml(d.id)}" data-dept="${window.ClinicUtils.escapeHtml(d.department)}" data-name="${window.ClinicUtils.escapeHtml(d.name)}">${window.ClinicUtils.escapeHtml(d.name)} (${window.ClinicUtils.escapeHtml(d.department)})</option>`
          )
          .join("") +
        `<option value="any-available" data-dept="" data-name="Any Available Specialist">Any Available Specialist</option>`;
    }

    if (deptEl) {
      deptEl.innerHTML =
        `<option value="">-- Select Department --</option>` +
        CFG.services
          .map(
            (s) =>
              `<option value="${window.ClinicUtils.escapeHtml(s.name)}">${window.ClinicUtils.escapeHtml(s.name)}</option>`
          )
          .join("");
    }

    function preselectDoctor(docId) {
      if (!doctorEl) return;
      const matched = Array.from(doctorEl.options).find((o) => o.value === docId);
      if (matched) {
        doctorEl.value = docId;
        if (matched.dataset.dept && deptEl) {
          deptEl.value = matched.dataset.dept;
        }
      }
    }

    function preselectService(serviceName) {
      if (!deptEl) return;
      const matchedDept = Array.from(deptEl.options).find(
        (o) => o.value.toLowerCase() === serviceName.toLowerCase()
      );
      if (matchedDept) {
        deptEl.value = matchedDept.value;
      }
    }

    window.ClinicBooking = { preselectDoctor, preselectService };

    // 3. Also support URL query params (?doctor=... or ?service=...)
    const params = new URLSearchParams(window.location.search);
    if (params.get("doctor")) preselectDoctor(params.get("doctor"));
    if (params.get("service")) preselectService(params.get("service"));

    // Sync department automatically when user picks a specific doctor
    if (doctorEl && deptEl) {
      doctorEl.addEventListener("change", () => {
        const selectedOpt = doctorEl.options[doctorEl.selectedIndex];
        const dept = selectedOpt ? selectedOpt.dataset.dept : "";
        if (dept) {
          const match = Array.from(deptEl.options).find((o) => o.value === dept);
          if (match) deptEl.value = dept;
        }
      });
    }

    // 4. Validation routine
    function validateForm() {
      let isValid = true;
      const patientName = nameEl.value.trim();
      const mobileRaw = mobileEl.value.trim();
      const mobileNormalized = normalizeIndianMobile(mobileRaw);
      const email = emailEl.value.trim();
      const doctorId = doctorEl.value;
      const selectedDocOpt = doctorEl.options[doctorEl.selectedIndex];
      const doctorName =
        selectedDocOpt && selectedDocOpt.dataset.name
          ? selectedDocOpt.dataset.name
          : selectedDocOpt
            ? selectedDocOpt.textContent
            : "";
      const department = deptEl.value;
      const date = dateEl.value;
      const time = timeEl.value;
      const reason = reasonEl.value.trim();

      if (patientName.length < 2) {
        setFieldError(nameEl, "patientNameError", "Please enter the patient's full name.");
        isValid = false;
      } else {
        setFieldError(nameEl, "patientNameError", "");
      }

      if (!mobileNormalized) {
        setFieldError(
          mobileEl,
          "patientMobileError",
          "Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9)."
        );
        isValid = false;
      } else {
        setFieldError(mobileEl, "patientMobileError", "");
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailEl, "patientEmailError", "Enter a valid email address or leave blank.");
        isValid = false;
      } else {
        setFieldError(emailEl, "patientEmailError", "");
      }

      if (!doctorId) {
        setFieldError(doctorEl, "doctorSelectError", "Please select a doctor or specialist option.");
        isValid = false;
      } else {
        setFieldError(doctorEl, "doctorSelectError", "");
      }

      if (!department) {
        setFieldError(deptEl, "departmentSelectError", "Please select a medical department.");
        isValid = false;
      } else {
        setFieldError(deptEl, "departmentSelectError", "");
      }

      if (!date) {
        setFieldError(dateEl, "appointmentDateError", "Please select a preferred appointment date.");
        isValid = false;
      } else if (date < todayISO) {
        setFieldError(dateEl, "appointmentDateError", "Past dates cannot be selected. Choose today or a future date.");
        isValid = false;
      } else {
        setFieldError(dateEl, "appointmentDateError", "");
      }

      if (!time) {
        setFieldError(timeEl, "appointmentTimeError", "Please select a preferred time slot.");
        isValid = false;
      } else {
        setFieldError(timeEl, "appointmentTimeError", "");
      }

      if (reason.length < 5) {
        setFieldError(
          reasonEl,
          "visitReasonError",
          "Please briefly describe the reason for your visit (at least 5 characters)."
        );
        isValid = false;
      } else {
        setFieldError(reasonEl, "visitReasonError", "");
      }

      return {
        isValid,
        data: {
          patientName,
          mobile: mobileRaw,
          mobileNormalized,
          email,
          doctorId,
          doctorName,
          department,
          date,
          time,
          reason
        }
      };
    }

    // 5. Online Request Form Submission (Honest Frontend Demo Behaviour)
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { isValid, data } = validateForm();

      if (!isValid) {
        statusBox.className = "form-status notice notice-warning show";
        statusBox.innerHTML = `
          ${window.ClinicUtils.getIcon("alert")}
          <div>
            <strong>Please review the highlighted fields.</strong>
            <p style="margin:4px 0 0;">Complete all required details accurately before submitting your request.</p>
          </div>
        `;
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const waMsg = buildBookingWhatsAppMessage(data);
      const waUrl = window.ClinicUtils.buildWhatsAppUrl(waMsg);

      statusBox.className = "form-status notice notice-success show";
      statusBox.innerHTML = `
        ${window.ClinicUtils.getIcon("check")}
        <div>
          <strong>Appointment Request Prepared (Demo Mode — Not Yet Confirmed)</strong>
          <p style="margin:6px 0 10px;">
            Thank you, <strong>${window.ClinicUtils.escapeHtml(data.patientName)}</strong>. Your request for
            <strong>${window.ClinicUtils.escapeHtml(data.doctorName)}</strong> (${window.ClinicUtils.escapeHtml(data.department)}) on
            <strong>${window.ClinicUtils.escapeHtml(formatDisplayDate(data.date))}</strong> (${window.ClinicUtils.escapeHtml(data.time)}) passed validation.
          </p>
          <p style="margin:0 0 12px;font-size:0.85rem;">
            <strong>Important Notice:</strong> Because this is a static HTML/CSS/JavaScript template demo, submitting this form does <em>not</em> store data on a server or confirm a slot automatically. Live online booking storage and clinic-side SMS/email alerts require backend or form-service integration. To send these exact details to the clinic now, click WhatsApp below:
          </p>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
            ${window.ClinicUtils.getIcon("whatsapp")}
            <span>Send This Request on WhatsApp</span>
          </a>
        </div>
      `;
      statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // 6. Direct WhatsApp Submission Button
    if (whatsappSubmitBtn) {
      whatsappSubmitBtn.addEventListener("click", () => {
        const { isValid, data } = validateForm();
        if (!isValid) {
          statusBox.className = "form-status notice notice-warning show";
          statusBox.innerHTML = `
            ${window.ClinicUtils.getIcon("alert")}
            <div>
              <strong>Complete the form to pre-fill your WhatsApp message.</strong>
              <p style="margin:4px 0 0;">Please fill in the required fields so your name, mobile, doctor, date, time, and reason are included.</p>
            </div>
          `;
          const firstInvalid = form.querySelector(".is-invalid");
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const waMsg = buildBookingWhatsAppMessage(data);
        const waUrl = window.ClinicUtils.buildWhatsAppUrl(waMsg);
        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    }
  });
})();
