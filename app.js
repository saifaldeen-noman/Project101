const STORAGE_KEY = "autoexplorer_cars";

// ── Data ──────────────────────────────────────────────────────────────────────

function loadCars() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
  return cars;
}

let carData = loadCars();

// ── Active price filter state ─────────────────────────────────────────────────
let priceMin = 0;
let priceMax = Infinity;

function parsePrice(str) {
  return parseInt((str || "0").replace(/[^0-9]/g, ""), 10) || 0;
}

// ── Banner counts ─────────────────────────────────────────────────────────────

(function initBanner() {
  const count   = document.getElementById("bannerCount");
  const brands  = document.getElementById("bannerBrands");
  if (count)  count.textContent  = carData.length;
  if (brands) brands.textContent = new Set(carData.map(c => c.brand)).size;
})();

// ── Dropdown filters ──────────────────────────────────────────────────────────

(function initFilters() {
  const brandList = [...new Set(carData.map(c => c.brand))].sort();
  const yearList  = [...new Set(carData.map(c => c.year))].sort((a, b) => b - a);

  const brandSel = document.getElementById("filterBrand");
  brandList.forEach(b => {
    const o = document.createElement("option");
    o.value = b; o.textContent = b;
    brandSel.appendChild(o);
  });

  const yearSel = document.getElementById("filterYear");
  yearList.forEach(y => {
    const o = document.createElement("option");
    o.value = y; o.textContent = y;
    yearSel.appendChild(o);
  });
})();

// ── Mega menu: populate brands + years ────────────────────────────────────────

(function initMega() {
  const brandList = [...new Set(carData.map(c => c.brand))].sort();
  const yearList  = [...new Set(carData.map(c => c.year))].sort((a, b) => b - a);

  const grid = document.getElementById("megaBrands");
  if (grid) {
    grid.innerHTML = brandList.map(b =>
      `<a class="brand-mega-link" href="#browse"
          onclick="filterBrand('${b.replace(/'/g,"\\'")}');closeMega()">${b}</a>`
    ).join("");
  }

  const yearsEl = document.getElementById("megaYears");
  if (yearsEl) {
    yearsEl.innerHTML = yearList.map(y =>
      `<li><a href="#browse" onclick="filterYear(${y});closeMega()">${y}</a></li>`
    ).join("");
  }
})();

// ── Mega menu open / close ────────────────────────────────────────────────────

let megaTimer;

function openMega() {
  clearTimeout(megaTimer);
  document.getElementById("megaMenu").classList.add("open");
  document.getElementById("megaBackdrop").classList.add("show");
  document.getElementById("navBrowse").classList.add("mega-open");
}
function closeMega() {
  clearTimeout(megaTimer);
  document.getElementById("megaMenu").classList.remove("open");
  document.getElementById("megaBackdrop").classList.remove("show");
  document.getElementById("navBrowse").classList.remove("mega-open");
}
function toggleMega() {
  const open = document.getElementById("megaMenu").classList.contains("open");
  open ? closeMega() : openMega();
}
function keepMega()       { clearTimeout(megaTimer); }
function delayCloseMega() { megaTimer = setTimeout(closeMega, 120); }

// Close mega when mouse leaves the nav-btn area
document.getElementById("navBrowse").addEventListener("mouseleave", delayCloseMega);
document.getElementById("navBrowse").addEventListener("mouseenter", keepMega);

// ── Mobile nav ────────────────────────────────────────────────────────────────

function toggleMobileNav() {
  document.getElementById("mainNav").classList.toggle("mobile-open");
}

// ── Filters: helpers called from mega menu ────────────────────────────────────

function filterCat(cat) {
  document.getElementById("filterCategory").value = cat;
  priceMin = 0; priceMax = Infinity;
  applyFilters();
  scrollToBrowse();
}

function filterBrand(brand) {
  document.getElementById("filterBrand").value = brand;
  priceMin = 0; priceMax = Infinity;
  applyFilters();
  scrollToBrowse();
}

function filterYear(year) {
  document.getElementById("filterYear").value = year;
  priceMin = 0; priceMax = Infinity;
  applyFilters();
  scrollToBrowse();
}

function filterPrice(min, max) {
  priceMin = min;
  priceMax = max;
  document.getElementById("filterBrand").value    = "";
  document.getElementById("filterYear").value     = "";
  document.getElementById("filterCategory").value = "";
  document.getElementById("searchInput").value    = "";
  applyFilters();
  scrollToBrowse();
}

function scrollToBrowse() {
  const el = document.getElementById("browse");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ── Core filter ───────────────────────────────────────────────────────────────

function getFilters() {
  return {
    brand:    document.getElementById("filterBrand").value,
    year:     document.getElementById("filterYear").value,
    category: document.getElementById("filterCategory").value,
    search:   document.getElementById("searchInput").value.toLowerCase().trim()
  };
}

function applyFilters() {
  const f = getFilters();
  const filtered = carData.filter(c => {
    if (f.brand    && c.brand    !== f.brand)              return false;
    if (f.year     && String(c.year) !== String(f.year))   return false;
    if (f.category && c.category !== f.category)           return false;
    if (f.search) {
      const hay = `${c.brand} ${c.model} ${c.year} ${c.category}`.toLowerCase();
      if (!hay.includes(f.search)) return false;
    }
    if (priceMin > 0 || priceMax < Infinity) {
      const p = parsePrice(c.price);
      if (p < priceMin || p > priceMax) return false;
    }
    return true;
  });
  renderGrid(filtered);
}

function resetFilters() {
  document.getElementById("filterBrand").value    = "";
  document.getElementById("filterYear").value     = "";
  document.getElementById("filterCategory").value = "";
  document.getElementById("searchInput").value    = "";
  priceMin = 0; priceMax = Infinity;
  renderGrid(carData);
}

// ── Category colour ───────────────────────────────────────────────────────────

function categoryColor(cat) {
  const map = {
    "Sedan":    "#3b82f6",
    "SUV":      "#059669",
    "Sports":   "#e31837",
    "Truck":    "#d97706",
    "Electric": "#7c3aed",
    "Luxury":   "#b45309"
  };
  return map[cat] || "#64748b";
}

// ── Render grid ───────────────────────────────────────────────────────────────

function renderGrid(list) {
  const grid  = document.getElementById("carGrid");
  const count = document.getElementById("resultCount");
  count.textContent = `${list.length} vehicle${list.length !== 1 ? "s" : ""} found`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results"><span>&#128663;</span><p>No cars match your search.</p><button onclick="resetFilters()">Clear filters</button></div>`;
    return;
  }

  const byBrand = {};
  list.forEach(c => {
    if (!byBrand[c.brand]) byBrand[c.brand] = [];
    byBrand[c.brand].push(c);
  });

  grid.innerHTML = "";
  Object.keys(byBrand).sort().forEach(brand => {
    const section = document.createElement("section");
    section.className = "brand-section";
    section.innerHTML = `<h2 class="brand-heading"><span>${brand}</span><em>${byBrand[brand].length} model${byBrand[brand].length !== 1 ? "s" : ""}</em></h2>`;

    const cards = document.createElement("div");
    cards.className = "cards";

    byBrand[brand]
      .sort((a, b) => b.year - a.year || a.model.localeCompare(b.model))
      .forEach(car => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <div class="card-img-wrap">
            <img src="${car.image || ''}" alt="${car.brand} ${car.model}" loading="lazy"
              onerror="this.src='https://placehold.co/600x380/f1f5f9/94a3b8?text=${encodeURIComponent(car.brand + ' ' + car.model)}'" />
            <span class="badge" style="background:${categoryColor(car.category)}">${car.category}</span>
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span class="card-year">${car.year}</span>
              <span class="card-brand">${car.brand}</span>
            </div>
            <h3 class="card-model">${car.model}</h3>
            <div class="card-specs">
              <span>&#9889; ${car.horsepower}</span>
              <span>&#9881; ${car.engine}</span>
              <span>&#9981; ${car.mpg}</span>
            </div>
            <div class="card-footer">
              <span class="card-price">${car.price}</span>
              <button onclick="openModal(${car.id})">View Details</button>
            </div>
          </div>`;
        cards.appendChild(card);
      });

    section.appendChild(cards);
    grid.appendChild(section);
  });
}

// ── Modal ─────────────────────────────────────────────────────────────────────

function openModal(id) {
  const car = carData.find(c => c.id === id);
  if (!car) return;
  const colors = Array.isArray(car.color) ? car.color : [];
  document.getElementById("modalContent").innerHTML = `
    <div class="modal-img-wrap">
      <img src="${car.image || ''}" alt="${car.brand} ${car.model}"
        onerror="this.src='https://placehold.co/800x450/f1f5f9/94a3b8?text=${encodeURIComponent(car.brand + ' ' + car.model)}'" />
      <span class="badge" style="background:${categoryColor(car.category)}">${car.category}</span>
    </div>
    <div class="modal-details">
      <div class="modal-header">
        <div>
          <span class="modal-year">${car.year}</span>
          <h2>${car.brand} ${car.model}</h2>
        </div>
        <span class="modal-price">${car.price}</span>
      </div>
      <p class="modal-desc">${car.description}</p>
      <div class="specs-grid">
        <div class="spec"><span>Engine</span><strong>${car.engine}</strong></div>
        <div class="spec"><span>Power</span><strong>${car.horsepower}</strong></div>
        <div class="spec"><span>Transmission</span><strong>${car.transmission}</strong></div>
        <div class="spec"><span>Fuel Economy</span><strong>${car.mpg}</strong></div>
      </div>
      ${colors.length ? `<div class="modal-colors"><span>Available Colors:</span>${colors.map(c => `<span class="color-chip">${c}</span>`).join("")}</div>` : ""}
    </div>`;
  document.getElementById("modalOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(e) {
  if (e && e.target !== document.getElementById("modalOverlay") && !e.target.classList.contains("modal-close")) return;
  document.getElementById("modalOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

document.getElementById("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") applyFilters();
});

// Close mega / map modal on Escape
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeMega();
    closeMapModal({ target: document.getElementById("mapOverlay") });
  }
});

// ── Reviews carousel ──────────────────────────────────────────────────────────

function scrollReviews(dir) {
  const track = document.getElementById("reviewsTrack");
  if (!track) return;
  const card  = track.querySelector(".review-card");
  const gap   = 24;
  const step  = card ? card.offsetWidth + gap : 340;
  track.scrollBy({ left: dir * step, behavior: "smooth" });
}

(function initReviewsProgress() {
  const track = document.getElementById("reviewsTrack");
  const bar   = document.getElementById("reviewsBar");
  if (!track || !bar) return;
  function update() {
    const max = track.scrollWidth - track.clientWidth;
    const pct = max > 0 ? (track.scrollLeft / max) * 100 : 0;
    bar.style.width = pct + "%";
  }
  track.addEventListener("scroll", update);
  update();
})();

// ── Find A Store → embedded Google Maps modal ─────────────────────────────────

function findStore() {
  const overlay = document.getElementById("mapOverlay");
  const loading = document.getElementById("mapLoading");
  const frame   = document.getElementById("mapFrame");

  // Reset state
  frame.style.display = "none";
  frame.src = "";
  loading.style.display = "flex";
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";

  if (!navigator.geolocation) {
    loadMapEmbed("car dealerships near me");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      loadMapEmbed(`car dealerships near me&ll=${lat},${lng}&z=13`);
    },
    () => loadMapEmbed("car dealerships near me")
  );
}

function loadMapEmbed(query) {
  const frame   = document.getElementById("mapFrame");
  const loading = document.getElementById("mapLoading");
  frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  frame.onload = () => {
    loading.style.display = "none";
    frame.style.display   = "block";
  };
}

function closeMapModal(e) {
  if (e && e.target !== document.getElementById("mapOverlay") &&
      !e.target.classList.contains("map-close-btn")) return;
  document.getElementById("mapOverlay").classList.remove("active");
  document.getElementById("mapFrame").src = "";
  document.body.style.overflow = "";
}

// ── Account icon: login vs admin ──────────────────────────────────────────────

(function initAccountBtn() {
  const btn = document.getElementById("accountBtn");
  if (!btn) return;
  if (localStorage.getItem("autoexplorer_session")) {
    btn.title = "Admin Panel";
    btn.classList.add("account-admin");
    btn.addEventListener("click", () => location.href = "admin.html");
  } else {
    btn.title = "Login";
    btn.addEventListener("click", () => location.href = "login.html");
  }
})();

// ── Init ──────────────────────────────────────────────────────────────────────

renderGrid(carData);
