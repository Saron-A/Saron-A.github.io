const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  ".about-strip, .skill-group, .project-card, .contact-inner > *",
);
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    observer.observe(target);
  });
}
const params = new URLSearchParams(window.location.search);
if (params.get("success") === "true") {
  window.alert("Message sent successfully.");
  window.history.replaceState({}, document.title, window.location.pathname);
} else if (params.get("success") === "false") {
  window.alert("Message not sent. Please try again.");
}
