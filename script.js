document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("#primary-navigation");
  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  const currentYear = document.querySelector("#current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  if (navToggle && navLinks) {
    navLinks.hidden = window.matchMedia("(max-width: 680px)").matches;

    const closeNavigation = () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
      navLinks.hidden = true;
    };

    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      navToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
      navLinks.hidden = isExpanded;
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        closeNavigation();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        closeNavigation();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 681px)").matches) {
        navLinks.hidden = false;
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation");
      } else if (navToggle.getAttribute("aria-expanded") !== "true") {
        navLinks.hidden = true;
      }
    });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const formData = new FormData(contactForm);
      const originalLabel = submitButton.textContent;

      submitButton.disabled = true;
      submitButton.textContent = "Sending…";
      formStatus.textContent = "";

      try {
        const response = await fetch("https://formsubmit.co/ajax/samuelmajasan6@gmail.com", {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message"),
            _subject: "New message from portfolio site",
          }),
        });

        if (!response.ok) {
          throw new Error(`Contact form request failed with status ${response.status}`);
        }

        contactForm.reset();
        formStatus.textContent = "Thanks for reaching out. Your message has been sent.";
      } catch (error) {
        console.error("Could not send portfolio contact form", error);
        formStatus.textContent = "Your message could not be sent. Please email me directly instead.";
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalLabel;
      }
    });
  }
});
