/* =============================================
   PORTFOLIO JAVASCRIPT
   - Hamburger menu toggle
   - Active nav link highlighting on scroll
   - Smooth scroll navigation
   - Scroll reveal animations
   - View my work button scroll
   - Back to top button
   - Auto-update copyright year
   ============================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // ── DOM References ──────────────────────────
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-links li");
  const sections = document.querySelectorAll("section[id], main[id]");
  const viewWorkBtn = document.getElementById("view-work-btn");
  const backToTop = document.getElementById("back-to-top");
  const yearSpan = document.getElementById("year");

  // ── 1. Hamburger Menu Toggle ────────────────
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("open");
    });

    // Close menu when clicking a nav link
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("open");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !hamburger.contains(e.target) &&
        !navLinks.contains(e.target) &&
        navLinks.classList.contains("open")
      ) {
        hamburger.classList.remove("active");
        navLinks.classList.remove("open");
      }
    });
  }

  // ── 2. Active Nav Link on Scroll ────────────
  function updateActiveNav() {
    let currentSectionId = "";

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      // Section is considered "active" when its top is within the top 30% of viewport
      if (rect.top <= window.innerHeight * 0.3) {
        currentSectionId = section.id;
      }
    });

    navItems.forEach((li) => {
      const link = li.querySelector("a");
      if (link) {
        const href = link.getAttribute("href").replace("#", "");
        if (href === currentSectionId) {
          li.classList.add("active");
        } else {
          li.classList.remove("active");
        }
      }
    });
  }

  // Throttled scroll handler for performance
  let scrollTimeout;
  window.addEventListener("scroll", () => {
    if (scrollTimeout) return;
    scrollTimeout = requestAnimationFrame(() => {
      updateActiveNav();
      toggleBackToTop();
      scrollTimeout = null;
    });
  });

  // Run on load in case page loads mid-section
  updateActiveNav();

  // ── 3. Smooth Scroll for Nav Links ──────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const navbarHeight = document.querySelector(".navbar").offsetHeight;
        const targetPosition =
          targetElement.getBoundingClientRect().top +
          window.pageYOffset -
          navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // ── 4. View My Work Button ──────────────────
  if (viewWorkBtn) {
    viewWorkBtn.addEventListener("click", () => {
      const projectsSection = document.getElementById("Projects");
      if (projectsSection) {
        const navbarHeight = document.querySelector(".navbar").offsetHeight;
        const targetPosition =
          projectsSection.getBoundingClientRect().top +
          window.pageYOffset -
          navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  }

  // ── 5. Back to Top Button ───────────────────
  function toggleBackToTop() {
    if (!backToTop) return;
    if (window.pageYOffset > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // ── 6. Scroll Reveal Animations ─────────────
  const revealElements = document.querySelectorAll(
    ".about-section, .skills-section, .projects-section, .design-section, .contact-section",
  );

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal", "visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((el) => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });

  // ── 7. Auto-update Copyright Year ───────────
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
