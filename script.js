/* Pure Vanilla JavaScript — Zero external dependencies */
document.addEventListener("DOMContentLoaded", function () {
  /* 1. One-Click Copy Email (Navbar, Hero, About, Contact) */
  var copyButtons = document.querySelectorAll("[data-copy-email]");

  copyButtons.forEach(function (btn) {
    var defaultText = btn.textContent.trim();
    var timer = null;

    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email") || "emaantahir546@gmail.com";

      function showCopied() {
        btn.textContent = defaultText.indexOf("@") !== -1 ? "Copied: " + email : "Copied!";
        btn.classList.add("is-copied");
        if (timer) {
          window.clearTimeout(timer);
        }
        timer = window.setTimeout(function () {
          btn.textContent = defaultText;
          btn.classList.remove("is-copied");
        }, 2200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(showCopied)
          .catch(function () {
            fallbackCopy(email, btn, showCopied);
          });
      } else {
        fallbackCopy(email, btn, showCopied);
      }
    });
  });

  function fallbackCopy(text, btn, onDone) {
    var temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (err) {
      btn.textContent = text;
    }
    document.body.removeChild(temp);
  }

  /* 2. Interactive Architecture Stage Tabs inside Project Cards */
  var stageGroups = document.querySelectorAll("[data-stage-group]");

  stageGroups.forEach(function (group) {
    var buttons = group.querySelectorAll("[data-stage-info]");
    var readout = group.querySelector("[data-stage-readout]");

    buttons.forEach(function (btn, index) {
      btn.addEventListener("click", function () {
        activateStage(btn);
      });

      btn.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          var dir = event.key === "ArrowRight" ? 1 : -1;
          var nextIndex = (index + dir + buttons.length) % buttons.length;
          buttons[nextIndex].focus();
          activateStage(buttons[nextIndex]);
        }
      });
    });

    function activateStage(targetBtn) {
      buttons.forEach(function (item) {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });
      targetBtn.classList.add("is-active");
      targetBtn.setAttribute("aria-selected", "true");

      var info = targetBtn.getAttribute("data-stage-info");
      if (readout && info) {
        readout.textContent = info;
      }
    }
  });

  /* 3. Scroll-Spy for Top Navigation */
  var navLinks = document.querySelectorAll(".nav-link");
  var trackedSections = [];

  navLinks.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href && href.charAt(0) === "#") {
      var sectionEl = document.querySelector(href);
      if (sectionEl) {
        trackedSections.push({ id: href.slice(1), el: sectionEl });
      }
    }
  });

  function updateActiveNav() {
    var scrollPos = window.scrollY + 130;
    var activeId = null;

    trackedSections.forEach(function (item) {
      if (item.el.offsetTop <= scrollPos) {
        activeId = item.id;
      }
    });

    if (
      trackedSections.length > 0 &&
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
    ) {
      activeId = trackedSections[trackedSections.length - 1].id;
    }

    navLinks.forEach(function (link) {
      var isMatch = activeId && link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", Boolean(isMatch));
    });
  }

  if (trackedSections.length > 0) {
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* 4. Contact Form Validation & Instant "Message Sent" Confirmation */
  var contactForm = document.getElementById("contact-form");
  var formError = document.getElementById("form-error");
  var formSuccess = document.getElementById("form-success");
  var formSuccessSummary = document.getElementById("form-success-summary");
  var mailtoFallback = document.getElementById("mailto-fallback-link");
  var resetFormBtn = document.getElementById("reset-form-btn");

  if (contactForm && formError && formSuccess) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = document.getElementById("contact-name");
      var emailInput = document.getElementById("contact-email");
      var messageInput = document.getElementById("contact-message");

      var nameVal = nameInput ? nameInput.value.trim() : "";
      var emailVal = emailInput ? emailInput.value.trim() : "";
      var messageVal = messageInput ? messageInput.value.trim() : "";

      if (nameVal.length < 2) {
        showFormError("Please enter your name.", nameInput);
        return;
      }

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        showFormError("Please enter a valid email address.", emailInput);
        return;
      }

      if (messageVal.length < 6) {
        showFormError("Please enter a brief message.", messageInput);
        return;
      }

      formError.hidden = true;
      formError.textContent = "";

      if (formSuccessSummary) {
        formSuccessSummary.textContent =
          "Thank you, " + nameVal + ". Your inquiry is ready to send via email if preferred.";
      }

      if (mailtoFallback) {
        var subject = encodeURIComponent("Portfolio Inquiry from " + nameVal);
        var body = encodeURIComponent(
          "Name: " + nameVal + "\nEmail: " + emailVal + "\n\n" + messageVal
        );
        mailtoFallback.setAttribute(
          "href",
          "mailto:emaantahir546@gmail.com?subject=" + subject + "&body=" + body
        );
      }

      contactForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  function showFormError(message, field) {
    if (!formError) return;
    formError.textContent = message;
    formError.hidden = false;
    if (field && typeof field.focus === "function") {
      field.focus();
    }
  }

  if (resetFormBtn && contactForm && formSuccess) {
    resetFormBtn.addEventListener("click", function () {
      contactForm.reset();
      formSuccess.hidden = true;
      contactForm.hidden = false;
      var nameInput = document.getElementById("contact-name");
      if (nameInput) nameInput.focus();
    });
  }
});
