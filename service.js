// ── Account icon: login vs admin ──────────────────────────────────────────────

(function initAccountBtn() {
  const btn = document.getElementById("accountBtn");
  if (!btn) return;
  if (localStorage.getItem("autoexplorer_session")) {
    btn.title = "Admin Panel";
    btn.classList.add("account-admin");
    btn.addEventListener("click", () => location.href = "admin.html");
  } else {
    btn.addEventListener("click", () => location.href = "login.html");
  }
})();

// ── Store data ────────────────────────────────────────────────────────────────

const STORES = [
  {
    name: "AutoExplorer Dallas",
    badge: "Closest to You",
    distance: "2.3 Miles Away",
    address: "1501 N Central Expy, Dallas, TX 75243",
    phone: "(214) 555-0182",
    hours: "Open Today: 7:00 am &ndash; 7:00 pm",
    image: "https://placehold.co/280x180/1b3564/ffffff?text=AutoExplorer+Dallas",
    featured: true
  },
  {
    name: "AutoExplorer Plano",
    badge: "",
    distance: "5.9 Miles Away",
    address: "5924 W Plano Pkwy, Plano, TX 75093",
    phone: "(469) 555-2512",
    hours: "Open Today: 7:00 am &ndash; 6:00 pm",
    image: "https://placehold.co/280x180/0d2233/ffffff?text=AutoExplorer+Plano",
    featured: false
  },
  {
    name: "AutoExplorer Fort Worth",
    badge: "",
    distance: "24.1 Miles Away",
    address: "3801 Airport Fwy, Fort Worth, TX 76111",
    phone: "(817) 555-3900",
    hours: "Open Today: 8:00 am &ndash; 5:00 pm",
    image: "https://placehold.co/280x180/1a0a2e/ffffff?text=AutoExplorer+Fort+Worth",
    featured: false
  }
];

// ── PIN SVG shared ────────────────────────────────────────────────────────────

const pinSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>`;
const phoneSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12 19.79 19.79 0 0 1 1.68 3.37 2 2 0 0 1 3.68 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.86a16 16 0 0 0 6.29 6.29l1.02-1.02a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
const clockSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

// ── Store search ──────────────────────────────────────────────────────────────

function searchStores() {
  const zip      = document.getElementById("zipInput").value.trim();
  const statusEl = document.getElementById("zipStatus");

  if (!zip || zip.length < 5) {
    statusEl.innerHTML = '<span style="color:#ef4444">Please enter a valid 5-digit ZIP code.</span>';
    return;
  }

  statusEl.innerHTML = '<span style="color:#16a34a">&#10003; AutoExplorer Mobile Service is available in your area!</span>';
  renderStores(STORES);

  // Scroll stores into view on mobile
  document.getElementById("svcStores").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderStores(list) {
  const container = document.getElementById("svcStores");

  const storeCards = list.map(s => `
    <div class="store-card ${s.featured ? 'store-card-featured' : ''}">
      <div class="store-card-info">
        ${s.badge ? `<p class="store-badge">${s.distance} &bull; ${s.badge}</p>` : `<p class="store-distance">${s.distance}</p>`}
        <h3 class="store-name">${s.name}</h3>
        <div class="store-detail">${pinSvg}<span>${s.address}</span></div>
        <div class="store-detail">${phoneSvg}<a href="tel:${s.phone.replace(/\D/g,'')}">${s.phone}</a></div>
        <div class="store-detail">${clockSvg}<span class="store-hours">${s.hours}</span></div>
        <div class="store-actions">
          <a href="#" class="btn-book-appt">Book a Service Appointment</a>
          <a href="#" class="store-link-specials" onclick="switchTabById('specials');return false;">View Service Specials</a>
        </div>
      </div>
      <div class="store-card-img">
        <img src="${s.image}" alt="${s.name}" />
      </div>
    </div>
  `).join("");

  const mobileSvc = `
    <div class="mobile-svc-card">
      <p class="mobile-svc-badge">AutoExplorer Mobile Service</p>
      <p class="mobile-svc-tagline">Our Techs. Our Tools. Your Place.</p>
      <p style="font-size:0.82rem;color:var(--muted)">We bring all the parts and tools needed for your repair or service — you just provide the vehicle!</p>
      <ul class="mobile-svc-features">
        <li>Certified Expert Technicians</li>
        <li>Ultimate Convenience</li>
        <li>Contactless Service</li>
      </ul>
      <a href="#" class="btn-home-svc">Book Service at Home</a>
    </div>
  `;

  container.innerHTML = `<p class="store-count">${list.length} Store${list.length !== 1 ? 's' : ''} Near You</p>${storeCards}${mobileSvc}`;
}

// ── Geolocation ZIP fill ──────────────────────────────────────────────────────

function locateZip() {
  const statusEl = document.getElementById("zipStatus");
  if (!navigator.geolocation) {
    statusEl.innerHTML = '<span style="color:#ef4444">Geolocation not supported by your browser.</span>';
    return;
  }
  statusEl.innerHTML = '<span style="color:var(--muted)">Detecting your location&hellip;</span>';
  navigator.geolocation.getCurrentPosition(
    () => {
      // In a real app this would reverse-geocode; we simulate a result
      document.getElementById("zipInput").value = "75248";
      statusEl.innerHTML = '<span style="color:#16a34a">&#10003; Location detected!</span>';
      setTimeout(searchStores, 500);
    },
    () => {
      statusEl.innerHTML = '<span style="color:#ef4444">Location access denied. Please enter ZIP manually.</span>';
    }
  );
}

// ── Tab switching ─────────────────────────────────────────────────────────────

document.querySelectorAll(".svc-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".svc-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    document.querySelectorAll(".svc-tab-panel").forEach(p => p.style.display = "none");
    document.getElementById("panel-" + tab.dataset.panel).style.display = "";
  });
});

function switchTabById(id) {
  const tab = document.querySelector(`.svc-tab[data-panel="${id}"]`);
  if (tab) tab.click();
}

// ── Specials carousel ─────────────────────────────────────────────────────────

function scrollSpecials(dir) {
  const track = document.getElementById("specialsTrack");
  const card  = track.querySelector(".special-card");
  const step  = card ? card.offsetWidth + 18 : 260;
  track.scrollBy({ left: dir * step, behavior: "smooth" });
}

// ── Find A Store (opens Google Maps in new tab from service page) ─────────────

function findStoreMap() {
  if (!navigator.geolocation) {
    window.open("https://www.google.com/maps/search/car+dealerships+near+me", "_blank");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      window.open(`https://www.google.com/maps/search/car+dealerships/@${lat},${lng},13z`, "_blank");
    },
    () => window.open("https://www.google.com/maps/search/car+dealerships+near+me", "_blank")
  );
}
