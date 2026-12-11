(() => {
  const numbers = document.querySelectorAll(".counter-data[data-count]");
  if (!numbers.length) return;

  /* Skip the animation for reduced-motion users or old browsers:
     the final numbers already written in the HTML stay as they are. */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  /* Format with Indian digit grouping, decimals and suffix */
  const format = (value, el) => {
    const decimals = Number(el.dataset.decimals) || 0;
    const text = value.toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    return text + (el.dataset.suffix || "");
  };

  const countUp = (el) => {
    const end = parseFloat(el.dataset.count);
    const duration = Number(el.dataset.duration) || 1800;   // ms
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);           // fast start, slow finish
      el.textContent = format(end * eased, el);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = format(end, el);                    // land exactly on the final value
      }
    };
    requestAnimationFrame(tick);
  };

  /* Reset to 0, then count each number once when it scrolls into view */
  numbers.forEach((el) => (el.textContent = format(0, el)));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  numbers.forEach((el) => observer.observe(el));
})();