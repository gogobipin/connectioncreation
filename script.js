/* =========================================================
   CONNECTION CREATION TECH — SITE SCRIPT
   Sections:
     1. Smooth section navigation
     2. "Start your project" shortcuts
     3. Nav bar links + CTA button wiring
     4. Project form submission (demo/local only)
     5. Scroll-reactive nav bar (light <-> dark pill)
     6. Scroll-triggered reveal animations
========================================================= */

/* ---------------------------------------------------------
   1. SMOOTH SECTION NAVIGATION
--------------------------------------------------------- */

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* ---------------------------------------------------------
   2. "START YOUR PROJECT" SHORTCUT
--------------------------------------------------------- */

function scrollToProject() {
  const formSection = document.getElementById("project-form");
  if (!formSection) return;

  formSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  // Focus the first field once the scroll has settled.
  window.setTimeout(() => {
    const nameField = document.getElementById("name");
    if (nameField) nameField.focus();
  }, 700);
}

/* ---------------------------------------------------------
   MAIN
--------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {

  /* ---- Nav pill links ---- */
  const navLinks = document.querySelectorAll(".nav-pill a");

  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      const target = link.getAttribute("href");
      if (!target || !target.startsWith("#")) return;

      const section = document.querySelector(target);
      if (!section) return;

      event.preventDefault();
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ---- "Start your project" buttons (nav CTA + hero CTA) ---- */
  const projectButtons = document.querySelectorAll(".nav-cta, .btn-primary");

  projectButtons.forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      scrollToProject();
    });
  });

  /* ---- Project inquiry form ---- */
  const projectForm = document.getElementById("projectForm");
  const formSuccess = document.getElementById("formSuccess");

  if (projectForm) {
    projectForm.addEventListener("submit", event => {
      event.preventDefault();

      const submitButton = projectForm.querySelector(".form-submit");
      if (!submitButton) return;

      submitButton.disabled = true;
      submitButton.innerHTML = "Sending...";

      window.setTimeout(() => {
        projectForm.reset();

        submitButton.disabled = false;
        submitButton.innerHTML = "Send project inquiry <span>&rarr;</span>";

        if (formSuccess) {
          formSuccess.style.display = "block";
          formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }, 700);
    });
  }

  /* -------------------------------------------------------
     5. SCROLL-REACTIVE DARK THEME
     From the moment the "Driven by innovation..." (#about)
     section reaches the nav, the page switches to its dark
     (charcoal) theme — nav, project-form section, and footer
     all read as one continuous dark block — and it STAYS
     dark all the way to the bottom of the page. Scrolling
     back up above #about reverts everything to the light
     theme. Implemented as a single class on <body> so every
     themed element (nav, form, WhatsApp widget, etc.) can
     react to it purely through CSS.
  ------------------------------------------------------- */

  const navBar = document.getElementById("navBar");
  const darkSection = document.getElementById("about");

  if (navBar && darkSection) {

    let ticking = false;

    const updateTheme = () => {
      ticking = false;

      const navHeight = navBar.offsetHeight;
      const aboutTop = darkSection.getBoundingClientRect().top;

      // Once the top of #about has scrolled up to (or past) the
      // bottom edge of the nav, we're "inside or past" the dark
      // zone — and since nothing later resets it, dark stays on
      // through the form section and footer below.
      const isDark = aboutTop <= navHeight;

      document.body.classList.toggle("is-dark-zone", isDark);
      navBar.classList.toggle("is-dark", isDark);
    };

    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateTheme);
      }
    };

    updateTheme();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
  }

  /* -------------------------------------------------------
     6. SCROLL-TRIGGERED REVEALS
     Any element with the `.reveal` class fades and rises into
     place the first time it crosses into the viewport. Cards
     that share a grid (.card-grid, .steps) get a light stagger
     based on their position so the group animates as one wave
     rather than every card doing its own separate thing.
     Respects prefers-reduced-motion (handled purely in CSS).
  ------------------------------------------------------- */

  const revealEls = document.querySelectorAll(".reveal");

  // Stagger siblings that live inside the same grid so they
  // reveal left-to-right / top-to-bottom instead of in unison.
  const staggerGroups = document.querySelectorAll("#serviceGrid, #stepsGrid");
  staggerGroups.forEach(group => {
    const items = group.querySelectorAll(".reveal");
    items.forEach((item, i) => {
      item.style.setProperty("--reveal-delay", `${Math.min(i * 0.08, 0.4)}s`);
    });
  });

  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -8% 0px"
    });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // No IntersectionObserver support — just show everything.
    revealEls.forEach(el => el.classList.add("is-visible"));
  }

});