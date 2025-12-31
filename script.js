const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll("section, .project-item").forEach(el => {
  el.classList.add("hidden");
  observer.observe(el);
});
