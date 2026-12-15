/* =====================================================
   Maria Tours & Travels : single page app
   Hash-based router. No build step, no libraries.
   EDIT THE CONFIG BELOW with your real business details.
   ===================================================== */

const CONFIG = {
  name: "Maria Tours & Travels",
  phoneDisplay: "+91 8072581829",      // shown on the site
  phoneDial: "+918072581829",           // used for tel: links (no spaces)
  whatsapp: "918072581829",             // country code + number, no + or spaces
  email: "mariatours@example.com",
  address: "Pampanvilai, Near MJ Hospital, Nagercoil, Kanyakumari District, Tamil Nadu 629201",
  hours: "Open daily, 6:00 AM to 12:00 PM",
  // Optional: paste the Google Maps "Embed a map" src URL here to show a map on the Contact page
  mapEmbedUrl: ""
};

/* ---------- Content data ---------- */

const ICONS = {
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M3 13l2-6h14l2 6v4H3z"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 16l20-6-3-2-6 2-6-5-2 1 4 6-5 2z"/></svg>',
  bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M7 21v-3M17 21v-3"/><circle cx="8" cy="15" r=".6"/><circle cx="16" cy="15" r=".6"/></svg>',
  ring: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M9 5l3 4 3-4-1.5-2h-3z"/></svg>',
  temple: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V11l7-7 7 7v10M10 21v-5h4v5"/></svg>',
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.5"/></svg>',
  train: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/></svg>'
};

const SERVICES = [
  { icon: "car",   title: "Local and outstation taxi", text: "Clean cars with experienced drivers for city rides, day trips and long routes across Tamil Nadu and Kerala." },
  { icon: "map",   title: "Tour packages", text: "Planned trips covering Kanyakumari, Padmanabhapuram, Thiruvananthapuram, Kovalam, Madurai, Rameswaram and more." },
  { icon: "plane", title: "Airport and railway transfers", text: "Pick-up and drop at Thiruvananthapuram airport, Nagercoil Junction and nearby stations, timed to your travel." },
  { icon: "bus",   title: "Group and tempo traveller hire", text: "Comfortable vehicles for families, office outings, school trips and pilgrim groups." },
  { icon: "ring",  title: "Wedding and event travel", text: "Guest pick-ups, bridal car and shuttle service so your guests arrive on time and relaxed." },
  { icon: "temple",title: "Pilgrimage trips", text: "Temple, church and dargah circuits arranged with sensible stops and rest breaks." },
  { icon: "bed",   title: "Hotel and stay booking", text: "Help finding beach resorts, budget rooms and family stays that match your plan." },
  { icon: "train", title: "Ticket assistance", text: "Support with bus, train and flight bookings so your whole journey is sorted in one place." }
];

const FLEET = [
  ["Hatchback / Sedan", "Up to 4 passengers"],
  ["SUV / MUV", "Up to 6 or 7 passengers"],
  ["URBANIO / Traveller", "12 to 26 passengers"],
  ["Bus / Coach", "Large groups, on request"]
];

const DESTINATIONS = [
  { name: "Ooty", tag: "The Queen of the Nilgiris", text: "Breathe in the mountain air, wander through flower-filled gardens and enjoy the journey along the winding Nilgiri roads.", sights: ["Doddabetta Peak", "Ooty Lake", "Government Botanical Garden"], quote: "Take the winding road; leave the rush behind.", scene: "mountains", sky: ["#A8D9D0", "#F2E6C7"], land: "#3E8065", accent: "#214C4A" },
  { name: "Kodaikanal", tag: "The Princess of Hill Stations", text: "Spend an unhurried day among misty cliffs, pine-scented paths and the calm waters of the lake.", sights: ["Coaker's Walk", "Bryant Park", "Pillar Rocks"], quote: "Some of the best views come after the slowest climbs.", scene: "mountains", sky: ["#A9CDE0", "#E9E8D0"], land: "#527D68", accent: "#304E4A" },
  { name: "Madurai", tag: "A city rich in history", text: "Discover a living temple city filled with remarkable architecture, lively streets and centuries of stories.", sights: ["Meenakshi Amman Temple", "Thirumalai Nayakkar Palace", "Vandiyur Teppakulam"], quote: "Every street has a story; every visit becomes a memory.", scene: "temple", sky: ["#F4C17E", "#F8E3B7"], land: "#A9573C", accent: "#6E382F" },
  { name: "Kanyakumari", tag: "Where three seas meet", text: "Catch the colours of sunrise, take a ferry across the sea and stand where the Indian peninsula meets the ocean.", sights: ["Vivekananda Rock Memorial", "Thiruvalluvar Statue", "Sunrise Point"], quote: "Meet the morning where three seas become one.", scene: "coast", sky: ["#F5B66C", "#F8E6C2"], land: "#1B7180", accent: "#0B4F6C" },
  { name: "Rameswaram", tag: "Island journeys and sacred shores", text: "Explore a celebrated pilgrimage town, cross the sea bridge and take in the wide-open shores of the island.", sights: ["Ramanathaswamy Temple", "Pamban Bridge", "Dhanushkodi"], quote: "Let the sea breeze lead you somewhere unforgettable.", scene: "coast", sky: ["#F2C18A", "#DBE9DC"], land: "#297F86", accent: "#175568" },
  { name: "Munnar", tag: "Tea gardens in the clouds", text: "Wind through rolling tea estates, cool mountain air and scenic viewpoints in Kerala's high ranges.", sights: ["Tea Museum", "Eravikulam National Park", "Mattupetty Dam"], quote: "Follow the green hills and find room to breathe.", scene: "mountains", sky: ["#AFD9CB", "#E7E8C9"], land: "#56865D", accent: "#315548" },
  { name: "All over India", tag: "Your journey, anywhere in India", text: "From ancient temples and deep green forests to snowy peaks, hill stations and cascading waterfalls, plan a journey to the places you dream of across India.", sights: ["Temples & heritage cities", "Forests & wildlife", "Snowy peaks & hill stations", "Waterfalls & scenic escapes"], quote: "Wherever your heart wants to go, let's make the journey.", scene: "india", sky: ["#A9D7E5", "#F5E5C5"], land: "#43815B", accent: "#24566A" }
];

const DESTINATION_PAGE_ITEMS = [
  ...DESTINATIONS.filter((destination) => destination.name === "All over India"),
  ...DESTINATIONS.filter((destination) => destination.name !== "All over India")
];

/* ---------- Small helpers ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

function waves(fill1 = "#1B998B", fill2 = "#0B4F6C") {
  return `<svg class="wave" viewBox="0 0 520 120" aria-hidden="true" preserveAspectRatio="none">
    <path d="M0 70c60-30 110-30 170 0s110 30 170 0 120-30 180 0v50H0z" fill="${fill1}" opacity=".55"/>
    <path d="M0 90c60-24 110-24 170 0s110 24 170 0 120-24 180 0v30H0z" fill="${fill2}"/>
  </svg>`;
}

function destArt(d, id) {
  return `<svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.sky[0]}"/><stop offset="1" stop-color="${d.sky[1]}"/></linearGradient></defs>
    <rect width="800" height="620" fill="url(#g${id})"/>
    <circle cx="610" cy="155" r="66" fill="#FFF5D7" opacity=".8"/>
    ${d.scene === "india" ? `
      <path d="M0 390 155 190l135 160 150-220 240 270 120-110v310H0z" fill="#789F8D" opacity=".8"/>
      <path d="m310 350 130-220 112 142-72-38-38 36-35-15-35 42z" fill="#FFFDF0"/>
      <path d="M0 420c140-75 235-12 360-60s270-10 440 34v226H0z" fill="${d.land}"/>
      <path d="m245 570 38-92 38 92h-25l-13-31-13 31zm74 50 42-112 42 112h-27l-15-37-15 37zm95 0 34-88 34 88h-23l-11-27-11 27z" fill="#174735"/>
      <path d="M515 365h95v255h-95z" fill="#66B9C1" opacity=".9"/>
      <path d="M0 545c160-70 240-12 400-42s260-4 400 42v75H0z" fill="#24566A"/>
      <path d="M0 585c130-28 225 20 350 0s260-20 450 6v29H0z" fill="#2C8990"/>
      <path d="M75 620 145 455l72 165h-50l-22-48-22 48zm230 0 70-155 70 155h-50l-20-45-20 45zm390 0 58-135 58 135h-40l-18-42-18 42z" fill="#174735"/>
      <g transform="translate(95 0)">
        <path d="M90 620V355l58-38 58 38v265zm-18-265h152m-130 55h108m-108 50h108m-108 50h108" fill="#A85539" stroke="#E9B878" stroke-width="9"/>
        <path d="M95 355l53-45 53 45m-94 265V405h82v215" fill="none" stroke="#E9B878" stroke-width="9"/>
      </g>
      <path d="M575 430v150m22-150v150m22-150v150m-48-150h70m-70 40h70m-70 40h70" stroke="#D6F1E8" stroke-width="8" opacity=".85"/>
    ` : d.scene === "mountains" ? `
      <path d="M0 390 175 190l135 160 150-220 240 270 100-100v320H0z" fill="${d.land}" opacity=".72"/>
      <path d="m310 350 150-220 95 120-75-28-28 37-30-14-35 42z" fill="#F5F0DC" opacity=".9"/>
      <path d="M0 420c130-85 235-15 350-70s240-18 450 38v232H0z" fill="${d.accent}" opacity=".82"/>
      <path d="M0 490c140-75 250-4 390-44s265-12 410 35v139H0z" fill="${d.land}"/>
      <path d="m70 620 72-155 72 155h-50l-22-48-22 48zm230 0 88-190 88 190h-54l-34-72-34 72zm265 0 68-145 68 145h-48l-20-45-20 45z" fill="#173F3E"/>
    ` : d.scene === "temple" ? `
      <path d="M0 440h800v180H0z" fill="${d.land}" opacity=".48"/>
      <path d="M145 620V325l62-40 62 40v295zm202 0V230l77-52 77 52v390zm213 0V325l62-40 62 40v295z" fill="${d.accent}"/>
      <path d="m145 325 62-40 62 40m80-95 77-52 77 52m60 95 62-40 62 40" fill="none" stroke="#F2C17A" stroke-width="13"/>
      <path d="M158 370h198m-198 55h198m-198 55h198m16-190h216m-216 58h216m-216 58h216m-216 58h216m-216 58h216" stroke="#E8B36B" stroke-width="8" opacity=".78"/>
      <path d="M0 545h800v75H0z" fill="#6F4935"/>
    ` : `
      <path d="M0 405c135-35 214 36 340-6s254-26 460 12v209H0z" fill="${d.land}" opacity=".62"/>
      <path d="M0 450c130-45 220 45 365 0s282-27 435 9v161H0z" fill="${d.accent}"/>
      <path d="M0 505c110-28 205 30 320 0s230-28 340 0 95 17 140 5v110H0z" fill="#2C8990"/>
      <path d="M0 560c115-25 180 24 300 0s220-22 340 0 105 18 160 4" fill="none" stroke="#BFE6D8" stroke-width="12" opacity=".7"/>
      <path d="M130 620 230 440l92 180m285 0 88-160 80 160" fill="${d.accent}" opacity=".8"/>
      ${d.name === "Rameswaram" ? '<path d="M0 405h800" stroke="#F4E2C3" stroke-width="12"/><path d="M110 405v35m70-35v35m70-35v35m70-35v35m70-35v35m70-35v35m70-35v35m70-35v35" stroke="#F4E2C3" stroke-width="8"/>' : ""}
    `}
  </svg>`;
}

function destinationSlide(d, index) {
  return `<article class="destination-feature">
    <div class="destination-art">${destArt(d, "featured" + index)}<span class="destination-art-label">${esc(d.tag)}</span></div>
    <div class="destination-copy">
      <p class="tag">Destination ${String(index + 1).padStart(2, "0")}</p>
      <h2>${esc(d.name)}</h2>
      <p>${esc(d.text)}</p>
      <h3 class="sights-title">Places to explore</h3>
      <ul class="sight-list">${d.sights.map(place => `<li>${esc(place)}</li>`).join("")}</ul>
      <blockquote>“${esc(d.quote)}”</blockquote>
      <a class="btn btn-dark" href="#/contact?trip=${encodeURIComponent(d.name)}">Plan this trip</a>
    </div>
  </article>`;
}

function pageTitle(title, sub) {
  return `<section class="page-title"><div class="wrap">
    <h1>${esc(title)}</h1><p>${esc(sub)}</p>${waves()}
  </div></section>`;
}

function ctaBand() {
  return `<section class="block"><div class="wrap"><div class="cta-band">
    <h2>Planning a trip? Tell us the date and place.</h2>
    <div class="btn-row" style="margin:0">
      <a class="btn btn-sun" href="#/contact">Get a quote</a>
      <a class="btn btn-ghost" href="tel:${CONFIG.phoneDial}">Call ${esc(CONFIG.phoneDisplay)}</a>
    </div>
  </div></div></section>`;
}

/* ---------- Pages ---------- */

const pages = {
  "/": {
    title: "Maria Tours & Travels | Nagercoil, Kanyakumari",
    render: () => `
      <section class="hero">
        <svg class="scene" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <g class="sun">
            <circle cx="900" cy="430" r="120" fill="#F5B335" opacity=".25"/>
            <circle cx="900" cy="430" r="82" fill="#F5B335"/>
          </g>
          <path d="M0 470c150-34 300-34 450 0s300 34 450 0 210-26 300 0v230H0z" fill="#1B998B" opacity=".55"/>
          <path d="M0 540c170-38 330-38 500 0s330 38 500 0 140-18 200 0v160H0z" fill="#0B4F6C"/>
          <path d="M0 620c200-30 400-30 600 0s400 30 600 0v80H0z" fill="#08283B"/>
        </svg>
        <div class="wrap copy">
          <span class="stamp">Nagercoil, Kanyakumari District</span>
          <h1>Travel the southern tip with people who know the road.</h1>
          <p class="lead">Taxis, tour packages and group travel from Nagercoil to Kanyakumari, Kerala and across South India.</p>
          <div class="btn-row">
            <a class="btn btn-sun" href="#/contact">Book a ride</a>
            <a class="btn btn-ghost" href="#/destinations">See destinations</a>
          </div>
        </div>
      </section>

      <section class="block">
        <div class="wrap">
          <div class="head"><h2>What we do</h2><p>From a single airport drop to a week-long family tour.</p></div>
          <div class="grid g3">
            ${SERVICES.slice(0, 3).map(s => `
              <article class="card"><div class="ico">${ICONS[s.icon]}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join("")}
          </div>
          <div class="btn-row"><a class="btn btn-dark" href="#/services">All services</a></div>
        </div>
      </section>

      <section class="block dark">
        <div class="wrap">
          <div class="head"><h2>How booking works</h2><p>Four steps, and most are a phone call.</p></div>
          <ol class="route">
            <li><h3>Tell us your plan</h3><p>Dates, pick-up point, places to visit and number of people.</p></li>
            <li><h3>Get a clear quote</h3><p>We suggest a vehicle and a route, and confirm the price before you commit.</p></li>
            <li><h3>Confirm your booking</h3><p>Your driver's name and vehicle details are shared ahead of time.</p></li>
            <li><h3>Travel</h3><p>Your driver arrives on time. Call us any time during the trip.</p></li>
          </ol>
        </div>
      </section>

      <section class="block">
        <div class="wrap">
          <div class="head"><h2>Popular places </h2></div>
          <div class="grid g3">
            ${DESTINATIONS.slice(0, 3).map((d, i) => `
              <article class="card dest"><div class="art">${destArt(d, "h" + i)}</div>
              <div class="body"><p class="tag">${esc(d.tag)}</p><h3>${esc(d.name)}</h3><p>${esc(d.text)}</p></div></article>`).join("")}
          </div>
          <div class="btn-row"><a class="btn btn-dark" href="#/destinations">More destinations</a></div>
        </div>
      </section>

      ${ctaBand()}`
  },

  "/about": {
    title: "About | Maria Tours & Travels",
    render: () => `
      ${pageTitle("About us", "A local travel company based in Nagercoil.")}
      <section class="block">
        <div class="wrap split">
          <div>
            <h2>Local roads, local knowledge</h2>
            <p>${esc(CONFIG.name)} helps visitors and residents of Kanyakumari District travel comfortably. We know which temples open early, when the sunrise point gets crowded and which roads are best in the rains.</p>
            <p>We keep things simple: a fair price agreed up front, a clean vehicle, and a driver who is on time and polite. Whether you are a family on holiday, a pilgrim group or a business traveller, we plan the trip around you.</p>
            <p><em>Tip: replace this text with your own story, years of service and number of happy customers.</em></p>
          </div>
          <div class="facts">
            <div class="fact"><strong>Based in Nagercoil</strong>Easy pick-up across Kanyakumari District.</div>
            <div class="fact"><strong>Experienced drivers</strong>Familiar with Tamil Nadu and Kerala routes.</div>
            <div class="fact"><strong>Clear pricing</strong>Quote confirmed before the trip starts.</div>
            <div class="fact"><strong>Support during travel</strong>Call or WhatsApp us at any point of your journey.</div>
          </div>
        </div>
      </section>
      <section class="block alt">
        <div class="wrap">
          <div class="head"><h2>Why travellers choose us</h2></div>
          <div class="grid g3">
            <article class="card"><h3>Punctual</h3><p>We plan pick-up times around flights, trains and temple timings.</p></article>
            <article class="card"><h3>Comfortable</h3><p>Well-kept, air-conditioned vehicles with space for luggage.</p></article>
            <article class="card"><h3>Flexible</h3><p>Change a stop or add a stay and we adjust the route with you.</p></article>
          </div>
        </div>
      </section>
      ${ctaBand()}`
  },

  "/services": {
    title: "Services | Maria Tours & Travels",
    render: () => `
      ${pageTitle("Our services", "Everything for a smooth journey, in one place.")}
      <section class="block">
        <div class="wrap">
          <div class="grid g3">
            ${SERVICES.map(s => `
              <article class="card"><div class="ico">${ICONS[s.icon]}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join("")}
          </div>
        </div>
      </section>
      <section class="block alt">
        <div class="wrap split">
          <div>
            <h2>Choose the right vehicle</h2>
            <p>Tell us how many people and how much luggage, and we will suggest the best fit.</p>
            <div class="btn-row"><a class="btn btn-dark" href="#/contact">Ask for a quote</a></div>
          </div>
          <ul class="fleet">
            ${FLEET.map(f => `<li><span>${esc(f[0])}</span><span>${esc(f[1])}</span></li>`).join("")}
          </ul>
        </div>
      </section>
      ${ctaBand()}`
  },

  "/destinations": {
    title: "Destinations | Maria Tours & Travels",
    render: () => `
      ${pageTitle("Destinations", "Places we take you, near and far from Nagercoil.")}
      <section class="block destination-section">
        <div class="wrap">
          <div class="destination-showcase" aria-label="Featured destinations">
            <div class="destination-frame" aria-live="polite">${destinationSlide(DESTINATION_PAGE_ITEMS[0], 0)}</div>
            <div class="destination-controls">
              <button class="destination-arrow" type="button" data-destination-step="-1" aria-label="Previous destination">&larr; Previous</button>
              <span class="destination-count" aria-live="polite">01 / ${String(DESTINATION_PAGE_ITEMS.length).padStart(2, "0")}</span>
              <button class="destination-arrow next" type="button" data-destination-step="1" aria-label="Next destination">Next &rarr;</button>
            </div>
          </div>
        </div>
      </section>
      ${ctaBand()}`,
    after: () => {
      let current = 0;
      const showcase = $(".destination-showcase");
      showcase.addEventListener("click", (event) => {
        const button = event.target.closest("[data-destination-step]");
        if (!button) return;
        current = (current + Number(button.dataset.destinationStep) + DESTINATION_PAGE_ITEMS.length) % DESTINATION_PAGE_ITEMS.length;
        $(".destination-frame", showcase).innerHTML = destinationSlide(DESTINATION_PAGE_ITEMS[current], current);
        $(".destination-count", showcase).textContent = `${String(current + 1).padStart(2, "0")} / ${String(DESTINATION_PAGE_ITEMS.length).padStart(2, "0")}`;
      });
    }
  },

  "/contact": {
    title: "Contact | Maria Tours & Travels",
    render: (params) => `
      ${pageTitle("Contact us", "Call, message on WhatsApp or send an enquiry.")}
      <section class="block">
        <div class="wrap contact-grid">
          <div class="info">
            <h2>Get in touch</h2>
            <p><strong>Phone</strong><a href="tel:${CONFIG.phoneDial}">${esc(CONFIG.phoneDisplay)}</a></p>
            <p><strong>WhatsApp</strong><a href="${waLink("Hello, I would like to enquire about a trip.")}" target="_blank" rel="noopener">Message us</a></p>
            <p><strong>Email</strong><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></p>
            <p><strong>Address</strong>${esc(CONFIG.address)}</p>
            <p><strong>Hours</strong>${esc(CONFIG.hours)}</p>
            ${CONFIG.mapEmbedUrl
              ? `<iframe class="map" title="Map to ${esc(CONFIG.name)}" src="${esc(CONFIG.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`
              : `<p><a class="btn btn-dark" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Maria Tours & Travels Nagercoil")}">Open in Google Maps</a></p>`}
          </div>

          <form class="form" id="enquiry" novalidate>
            <h2 style="margin:0">Send an enquiry</h2>
            <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required /><p class="err" aria-live="polite"></p></div>
            <div class="field"><label for="f-phone">Phone number</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required /><p class="err" aria-live="polite"></p></div>
            <div class="field"><label for="f-service">What do you need?</label>
              <select id="f-service" name="service" required>
                <option value="">Choose one</option>
                ${SERVICES.map(s => `<option>${esc(s.title)}</option>`).join("")}
              </select><p class="err" aria-live="polite"></p></div>
            <div class="field"><label for="f-date">Travel date</label><input id="f-date" name="date" type="date" /><p class="err"></p></div>
            <div class="field"><label for="f-msg">Details</label><textarea id="f-msg" name="msg" placeholder="Pick-up place, destinations, number of people">${params.trip ? "I would like to plan a trip to " + esc(params.trip) + "." : ""}</textarea><p class="err"></p></div>
            <button class="btn btn-sun" type="submit">Send on WhatsApp</button>
            <p class="form-note">This opens WhatsApp with your details filled in. Nothing is stored on this website.</p>
            <div id="formOk" class="ok" hidden>Thank you. WhatsApp should now be open with your message. If it did not open, call us on ${esc(CONFIG.phoneDisplay)}.</div>
          </form>
        </div>
      </section>`,
    after: () => {
      const form = $("#enquiry");
      const date = $("#f-date");
      date.min = new Date().toISOString().split("T")[0];

      const rules = {
        name: (v) => v.trim().length >= 2 ? "" : "Enter your name.",
        phone: (v) => /^[+]?[0-9\s-]{10,15}$/.test(v.trim()) ? "" : "Enter a valid phone number, for example 98765 43210.",
        service: (v) => v ? "" : "Choose a service."
      };

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        let firstBad = null;
        Object.keys(rules).forEach((key) => {
          const input = form.elements[key];
          const msg = rules[key](input.value);
          const field = input.closest(".field");
          field.classList.toggle("bad", !!msg);
          $(".err", field).textContent = msg;
          input.setAttribute("aria-invalid", msg ? "true" : "false");
          if (msg && !firstBad) firstBad = input;
        });
        if (firstBad) { firstBad.focus(); return; }

        const d = new FormData(form);
        const text =
          `New enquiry for ${CONFIG.name}\n` +
          `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\nService: ${d.get("service")}\n` +
          `Date: ${d.get("date") || "Not decided"}\nDetails: ${d.get("msg") || "-"}`;
        window.open(waLink(text), "_blank", "noopener");
        $("#formOk").hidden = false;
        form.reset();
      });
    }
  }
};

const notFound = {
  title: "Page not found | Maria Tours & Travels",
  render: () => `
    ${pageTitle("Page not found", "That page does not exist.")}
    <section class="block"><div class="wrap">
      <p>Try one of the main pages instead.</p>
      <div class="btn-row"><a class="btn btn-dark" href="#/">Go to home</a><a class="btn btn-dark" href="#/contact">Contact us</a></div>
    </div></section>`
};

/* ---------- Router ---------- */

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query = ""] = raw.split("?");
  const params = Object.fromEntries(new URLSearchParams(query));
  return { path: path || "/", params };
}

function navigate(initial = false) {
  const { path, params } = parseHash();
  const page = pages[path] || notFound;
  const app = $("#app");

  app.innerHTML = page.render(params);
  document.title = page.title;
  if (page.after) page.after();

  document.querySelectorAll(".nav a[data-route]").forEach((a) => {
    if (a.dataset.route === path) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  $("#nav").classList.remove("open");
  $("#menuBtn").setAttribute("aria-expanded", "false");

  window.scrollTo(0, 0);
  if (!initial) app.focus({ preventScroll: true });
}

/* ---------- Boot ---------- */

function boot() {
  // Fill shared header/footer details from CONFIG
  $("#footAddress").textContent = CONFIG.address;
  const phone = $("#footPhone"); phone.textContent = CONFIG.phoneDisplay; phone.href = "tel:" + CONFIG.phoneDial;
  const mail = $("#footMail"); mail.textContent = CONFIG.email; mail.href = "mailto:" + CONFIG.email;
  $("#footHours").textContent = CONFIG.hours;
  $("#year").textContent = "\u00A9 " + new Date().getFullYear();
  $("#waFloat").href = waLink("Hello, I would like to enquire about a trip.");

  // Mobile menu
  const btn = $("#menuBtn");
  btn.addEventListener("click", () => {
    const open = $("#nav").classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });

  window.addEventListener("hashchange", () => navigate(false));
  navigate(true);
}

document.addEventListener("DOMContentLoaded", boot);
