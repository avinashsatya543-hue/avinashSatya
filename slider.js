/* Escape text so data can never inject HTML */
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );

/**
 * createSlider(selector, items, renderCard, options)
 *  selector   - CSS selector of the empty container, e.g. "#servicesSlider"
 *  items      - array of data objects
 *  renderCard - function(item) that returns the card HTML
 *  options    - { perView: 3, autoplay: 0 }  (autoplay in ms, 0 = off)
 */
function createSlider(selector, items, renderCard, options = {}) {
  const root = document.querySelector(selector);
  if (!root || !items.length) return;

  const { perView, autoplay = 0 } = options;
  root.classList.add("slider");
  if (perView) root.style.setProperty("--per-view", perView);

root.innerHTML = `
  <button class="slider-btn prev" aria-label="Previous">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6"/>
    </svg>
  </button>

  <div class="slider-track" tabindex="0">
    ${items.map((item) => `<div class="slider-item">${renderCard(item)}</div>`).join("")}
  </div>

  <button class="slider-btn next" aria-label="Next">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  </button>`;

    
  const track = root.querySelector(".slider-track");
  const prev = root.querySelector(".prev");
  const next = root.querySelector(".next");

  const step = () => {
    const item = track.querySelector(".slider-item");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return item.offsetWidth + gap;
  };

  const update = () => {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };

  prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
  next.addEventListener("click", () => track.scrollBy({ left: step() }));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  /* Optional autoplay: pauses on hover/focus, off for reduced motion */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (autoplay && !reduce) {
    let timer;
    const start = () => {
      timer = setInterval(() => {
        const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
        atEnd ? track.scrollTo({ left: 0 }) : track.scrollBy({ left: step() });
      }, autoplay);
    };
    const stop = () => clearInterval(timer);
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);
    start();
  }
}

/* Replace these placeholders with REAL reviews from customers
   who agreed to be quoted. Keep the real name or initials they approve. */
const reviews = [
  {
    name: "Rajesh K.",
    rating: 5,
    text: "Best escort service in Hyderabad. Called at midnight, companion arrived in 35 minutes to my Gachibowli hotel. Real photos, no surprises.",
  },
  {
    name: "Vikram S.",
    rating: 5,
    text: "Booked for Jubilee Hills. Exactly as described. Zero advance gave me confidence. Professional start to finish.",
  },
  {
    name: "Arun M.",
    rating: 4.9,
    text: "Russian escort — skeptical but profile matched perfectly. Arrived at my HITEC City apartment in 40 minutes.",
  },
  {
    name: "Pravin Rajak",
    rating: 4.9,
    text: "Full night service. Worth every rupee. Genuine, warm, exactly as shown in photos.",
  },
];


const stars = (n) =>
  Array.from({ length: 5 }, (_, i) =>
    i < n ? "★" : '<span class="off">★</span>'
  ).join("");

createSlider(
  "#reviewsSlider",
  reviews,
  (r) => `
    <article class="review-card">
      <div class="review-stars" aria-label="${esc(r.rating)} out of 5 stars">${stars(r.rating)}</div>
      <p class="review-text">${esc(r.text)}</p>
      <div class="review-author">
        <div class="review-avatar" aria-hidden="true">${esc(r.name.charAt(0))}</div>
        <div>
          <div class="review-name">${esc(r.name)}</div>
        </div>
      </div>
    </article>`,
  { autoplay: 5000 }          
);