/* ============================
   Main site JavaScript
   ============================ */
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Mobile menu toggle ---------- */
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  /* ---------- 2. Contact form validation + EmailJS ---------- */
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const msgInput = document.getElementById("message");
      const out = document.getElementById("form-msg");

      const name = nameInput?.value.trim();
      const email = emailInput?.value.trim();
      const msg = msgInput?.value.trim();

      [nameInput, emailInput, msgInput].forEach((el) =>
        el?.classList.remove("error", "success")
      );
      if (out) {
        out.textContent = "";
        out.className = "";
      }

      if (!name || !email || !msg) {
        [nameInput, emailInput, msgInput].forEach((el) =>
          el?.classList.add("error")
        );
        if (out) {
          out.textContent = "All fields are required.";
          out.className = "error";
        }
        return;
      }

      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        emailInput?.classList.add("error");
        if (out) {
          out.textContent = "Enter a valid email address.";
          out.className = "error";
        }
        return;
      }

      const templateParams = {
        from_name: name,
        from_email: email,
        message: msg,
      };

      try {
        if (window.emailjs && typeof window.emailjs.send === "function") {
          await window.emailjs.send(
            "service_4t54dv6",
            "template_6lyvf7a",
            templateParams
          );
        }

        [nameInput, emailInput, msgInput].forEach((el) =>
          el?.classList.add("success")
        );
        form.reset();
        if (out) {
          out.textContent = "Message sent successfully!";
          out.className = "success";
        }
      } catch (err) {
        console.error("EmailJS error:", err);
        if (out) {
          out.textContent = "Failed to send message. Try again later.";
          out.className = "error";
        }
      }
    });
  }

  /* ---------- 3. Theme toggle with localStorage ---------- */
  const THEME_KEY = "site-theme";
  const toggleBtn = document.getElementById("theme-toggle");

  // Function: Apply the theme to the body
  function applyTheme(theme) {
    if (theme === "dark") {
      document.body.setAttribute("data-theme", "dark");
    } else {
      document.body.removeAttribute("data-theme");
    }
    localStorage.setItem(THEME_KEY, theme);
  }

  // Load saved theme on refresh
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    applyTheme(saved);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  // Event Listener: Toggle theme on click
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isDark = document.body.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
    });
  }
});
