/* =========================================================
   Ajay C.P — Portfolio
   Vanilla JS: no external libraries.
   ========================================================= */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    mobileNav.dataset.open = "false";
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  }

  function openMobileNav() {
    mobileNav.dataset.open = "true";
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mobileNav.dataset.open === "true";
      isOpen ? closeMobileNav() : openMobileNav();
    });

    mobileNav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.dataset.open === "true") closeMobileNav();
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("in-view"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Scrollspy: highlight active nav link ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function setActiveLink(id) {
    navLinks.forEach((link) => {
      const match = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", match);
      if (match) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ---------- Hero typewriter ---------- */
  const typeTarget = document.getElementById("typeTarget");

  const codeLines = [
    { text: "const developer = {", indent: 0 },
    { text: "name: \"Ajay C.P\",", indent: 1 },
    { text: "role: \"3rd Year CSE Student\",", indent: 1 },
    { text: "college: \"KPRIET\",", indent: 1 },
    { text: "interests: [\"Web Dev\", \"AI/ML\", \"DSA\"],", indent: 1 },
    { text: "currentlyLearning: true,", indent: 1 },
    { text: "};", indent: 0 },
  ];

  function renderCodeLine(line) {
    const span = document.createElement("span");
    span.className = "code-line";
    span.style.display = "block";
    span.style.paddingLeft = `${line.indent * 1.4}em`;
    span.textContent = line.text;
    return span;
  }

  if (typeTarget) {
    const codeEl = typeTarget.querySelector("code");
    const caretEl = typeTarget.querySelector(".caret");

    if (prefersReducedMotion) {
      codeLines.forEach((line) => codeEl.appendChild(renderCodeLine(line)));
    } else {
      let lineIndex = 0;
      let charIndex = 0;
      let currentLineEl = null;

      function typeNextChar() {
        if (lineIndex >= codeLines.length) return;

        const line = codeLines[lineIndex];

        if (charIndex === 0) {
          currentLineEl = renderCodeLine({ ...line, text: "" });
          codeEl.appendChild(currentLineEl);
          if (caretEl) codeEl.parentElement.insertBefore(caretEl, null);
        }

        if (charIndex < line.text.length) {
          currentLineEl.textContent += line.text[charIndex];
          charIndex++;
          setTimeout(typeNextChar, 16 + Math.random() * 22);
        } else {
          lineIndex++;
          charIndex = 0;
          setTimeout(typeNextChar, 90);
        }
      }

      setTimeout(typeNextChar, 400);
    }
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener(
      "scroll",
      () => backToTop.classList.toggle("visible", window.scrollY > 480),
      { passive: true }
    );
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Contact form ----------
     No backend is wired up here. Hook this up to a form
     service (e.g. Formspree, EmailJS) or your own API to
     actually deliver messages. */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        formStatus.textContent = "Please fill in every field before sending.";
        formStatus.style.color = "#f59e0b";
        return;
      }
      formStatus.style.color = "";
      formStatus.textContent = "Thanks for reaching out! Connect this form to an email service to start receiving messages.";
      contactForm.reset();
    });
  }
})();
