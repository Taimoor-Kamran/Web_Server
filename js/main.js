/* =========================================================
   Portfolio — small vanilla JS helpers
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Mobile menu toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");

  if (toggle && menu) {
    function setMenu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });

    // Close when a link is clicked or the viewport grows past mobile size
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 800) setMenu(false);
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Contact form (front-end only, no backend) ---------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var rules = {
    name: function (v) {
      return v.length >= 2 ? "" : "Please enter your name.";
    },
    email: function (v) {
      return emailPattern.test(v) ? "" : "Please enter a valid email address.";
    },
    message: function (v) {
      return v.length >= 10 ? "" : "Message should be at least 10 characters.";
    },
  };

  function validateField(field) {
    var check = rules[field.name];
    if (!check) return true;
    var error = check(field.value.trim());
    var group = field.closest(".form-group");
    var msg = group.querySelector(".error-msg");
    group.classList.toggle("has-error", Boolean(error));
    field.setAttribute("aria-invalid", error ? "true" : "false");
    msg.textContent = error;
    return !error;
  }

  form.addEventListener("input", function (e) {
    if (e.target.closest(".has-error")) validateField(e.target);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.hidden = true;

    var fields = form.querySelectorAll("input, textarea");
    var firstInvalid = null;

    fields.forEach(function (field) {
      if (!validateField(field) && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var name = form.elements.name.value.trim();
    status.textContent =
      "Thanks, " + name + "! Your message looks good. (This demo has no backend, so nothing was actually sent.)";
    status.hidden = false;
    form.reset();
  });
})();
