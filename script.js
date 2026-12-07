/* ============================================================
   Sukoon Group of Hotels - Beginner-Friendly JavaScript
   Handles:
   1. Mobile navigation menu toggle
   2. Active navigation link highlight on scroll
   3. Basic contact form validation (demonstration form)
   4. Current year in footer
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Set current year in footer
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Highlight active navigation link when scrolling
  const sections = document.querySelectorAll("main section[id]");
  window.addEventListener("scroll", function () {
    let currentId = "home";
    const scrollPos = window.scrollY + 140;

    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + currentId) {
        link.classList.add("active");
      }
    });
  });

  // 4. Basic Contact Form Validation (Demonstration Form)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const messageError = document.getElementById("messageError");
      const formStatus = document.getElementById("formStatus");

      // Reset previous messages
      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      formStatus.textContent = "";
      formStatus.className = "form-status";

      let isValid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      // Validate Name
      if (nameVal.length < 2) {
        nameError.textContent = "Please enter your name (at least 2 characters).";
        isValid = false;
      }

      // Validate Email format
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      // Validate Message
      if (messageVal.length < 10) {
        messageError.textContent = "Please write a message (at least 10 characters).";
        isValid = false;
      }

      // If all fields are valid, show demonstration confirmation
      if (isValid) {
        formStatus.className = "form-status success";
        formStatus.textContent =
          "Thank you, " +
          nameVal +
          "! Your message has been validated. (Demonstration form only — for real inquiries, please call +91-9303883888 or email sipljbp@gmail.com.)";
        contactForm.reset();
      }
    });
  }
});
