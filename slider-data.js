/* Slider 1: services with background images */
const services = [
  { title: "VIP Escorts",       text: "Elite high-profile companions from ₹6,000/hr",        image: "assets/why-choose-us-1.jpg" },
  { title: "Elite Models",   text: "Fashion & ramp model escorts from ₹8,000/hr",        image: "assets/why-choose-us-2.jpg" },
  { title: "Independent",  text: "Direct no-agency escorts from ₹3,000/hr", image: "assets/why-choose-us-3.jpg" },
  { title: "Premium", text: "Quality verified companions from ₹3,000/hr",  image: "assets/why-choose-us-4.jpg" },
];

createSlider(
  "#servicesSlider",
  services,
  (s) => `
    <article class="card ${s.image ? "has-bg" : ""}">
      ${s.image ? `<img class="card-bg" src="${esc(s.image)}" alt="" loading="lazy" width="300" height="250">` : ""}
      <div class="card-body">
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
      </div>
    </article>`,
    { perView: { desktop: 4, tablet: 3, mobile: 1 } }
);

/* Small SVG icons used in the card */
const icons = {
  star: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1L12 2z"/></svg>',
  eye:  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  pin:  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
};

/* Packages: edit freely. top, views and tags are all optional. */
const packages = [
  { name: "Priya",     location: "Gachibowli",  image: "assets/fresh-arrivals/fresh-escorts.jpeg",      top: true, views: "2.4k", tags: ["Premium", "Featured"] },
  { name: "Sana",  location: "Hitech City", image: "assets/fresh-arrivals/fresh-escorts-1.jpeg",      views: "1.8k",             tags: ["Premium"] },
  { name: "Zara", location: "Madhapur",  image: "assets/fresh-arrivals/fresh-escorts-2.jpeg",  views: "3.8k",    tags: ["Quick"] },
  { name: "Maya", location: "Banjara Hills",    image: "assets/fresh-arrivals/fresh-escorts-3.jpeg", top: true, views: "2.3k", tags: ["Featured"] },
  { name: "Aarohi", location: "Jubille Hills",    image: "assets/fresh-arrivals/fresh-escorts-4.jpeg", top: true, views: "980", tags: ["Featured"] },
];

createSlider(
  "#packagesSlider",
  packages,
  (p) => `
    <article class="pkg-card">
      <img class="pkg-img" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" width="300" height="250">

      <div class="pkg-top">
        ${p.top ? `<span class="pkg-badge">${icons.star} Top</span>` : "<span></span>"}
        ${p.views ? `<span class="pkg-views">${icons.eye} ${esc(p.views)}</span>` : ""}
      </div>

      <div class="pkg-info">
        <h3>${esc(p.name)}</h3>
        <p class="pkg-meta">${icons.pin} ${esc(p.location)}</p>

        <div class="pkg-tags">
          ${(p.tags || []).map((t) =>
            `<span class="pkg-tag ${t.toLowerCase() === "featured" ? "gold" : ""}">${esc(t)}</span>`
          ).join("")}
        </div>

        <div class="pkg-foot">
          <a href="tel:+919601716199" class="btn btn-primary">Book Now</a>
        </div>
      </div>
    </article>`,
  { autoplay: 4000,
    slidesPerView: 1,
    spaceBetween: 15,

    breakpoints: {
      576: {
        slidesPerView: 2,
        spaceBetween: 20
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 24
      }
    } }
);


/* Packages: edit freely. top, views and tags are all optional. */
const packages1 = [
  { name: "Mansi",     location: "Gachibowli",  image: "assets/young/young-escorts.jpeg",      top: true, views: "2.4k", tags: ["Premium", "Featured"] },
  { name: "Neha",  location: "Hitech City", image: "assets/young/young-escorts-1.jpeg",      views: "1.8k",             tags: ["Premium"] },
  { name: "Pooja", location: "Madhapur",  image: "assets/young/young-escorts-2.jpeg",  views: "3.8k",    tags: ["Quick"] },
  { name: "Trisha", location: "Banjara Hills",    image: "assets/young/young-escorts-3.jpeg", top: true, views: "2.3k", tags: ["Featured"] },
  { name: "Urmila", location: "Jubillee Hills",    image: "assets/young/young-escorts-4.jpeg", top: true, views: "980", tags: ["Featured"] },
];

createSlider(
  "#packagesSlider1",
  packages1,
  (p) => `
    <article class="pkg-card">
      <img class="pkg-img" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" width="300" height="250">

      <div class="pkg-top">
        ${p.top ? `<span class="pkg-badge">${icons.star} Top</span>` : "<span></span>"}
        ${p.views ? `<span class="pkg-views">${icons.eye} ${esc(p.views)}</span>` : ""}
      </div>

      <div class="pkg-info">
        <h3>${esc(p.name)}</h3>
        <p class="pkg-meta">${icons.pin} ${esc(p.location)}</p>

        <div class="pkg-tags">
          ${(p.tags || []).map((t) =>
            `<span class="pkg-tag ${t.toLowerCase() === "featured" ? "gold" : ""}">${esc(t)}</span>`
          ).join("")}
        </div>

        <div class="pkg-foot">
          <a href="tel:+919601716199" class="btn btn-primary">Book Now</a>
        </div>
      </div>
    </article>`,
  { autoplay: 4000 }
);


/* Packages: edit freely. top, views and tags are all optional. */
const packages2 = [
  { name: "Ankita",     location: "Jubillee Hills ",  image: "assets/VIP/VIP-escorts.jpeg",      top: true, views: "2.4k", tags: ["Premium", "Featured"] },
  { name: "Mehak",  location: "Hitech City", image: "assets/VIP/VIP-escorts-1.jpeg",      views: "1.8k",             tags: ["Premium"] },
  { name: "Raveena", location: "Madhapur",  image: "assets/VIP/VIP-escorts-2.jpeg",  views: "3.8k",    tags: ["Quick"] },
  { name: "Rasha", location: "Banjara Hills",    image: "assets/VIP/VIP-escorts-3.jpeg", top: true, views: "2.3k", tags: ["Featured"] },
  { name: "Aparna", location: "Gachibowli",    image: "assets/VIP/VIP-escorts-4.jpeg", top: true, views: "980", tags: ["Featured"] },
];

createSlider(
  "#packagesSlider2",
  packages2,
  (p) => `
    <article class="pkg-card">
      <img class="pkg-img" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" width="300" height="250">

      <div class="pkg-top">
        ${p.top ? `<span class="pkg-badge">${icons.star} Top</span>` : "<span></span>"}
        ${p.views ? `<span class="pkg-views">${icons.eye} ${esc(p.views)}</span>` : ""}
      </div>

      <div class="pkg-info">
        <h3>${esc(p.name)}</h3>
        <p class="pkg-meta">${icons.pin} ${esc(p.location)}</p>

        <div class="pkg-tags">
          ${(p.tags || []).map((t) =>
            `<span class="pkg-tag ${t.toLowerCase() === "featured" ? "gold" : ""}">${esc(t)}</span>`
          ).join("")}
        </div>

        <div class="pkg-foot">
          <a href="tel:+919601716199" class="btn btn-primary">Book Now</a>
        </div>
      </div>
    </article>`,
  { autoplay: 4000 }
);
