// ── Account icon ──────────────────────────────────────────────────────────────
(function() {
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

// ── Monthly payment cards using real car data ─────────────────────────────────

(function initMonthlyCards() {
  const grid = document.getElementById("finMonthlyGrid");
  if (!grid || typeof cars === "undefined") return;

  function parsePrice(str) {
    return parseInt((str || "0").replace(/[^0-9]/g, ""), 10) || 0;
  }

  // Monthly payment: 60-month loan at 6% APR
  function calcMonthly(price) {
    const r = 0.06 / 12;
    const n = 60;
    return Math.round(price * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  }

  const tiers = [
    { label: "Budget",  minP: 0,      maxP: 25000,   catHint: ["Sedan", "Electric"] },
    { label: "Mid-Range", minP: 25000, maxP: 55000,  catHint: ["SUV", "Truck", "Sports"] },
    { label: "Premium",  minP: 55000,  maxP: Infinity, catHint: ["Luxury", "Sports"] }
  ];

  const usedIds = new Set();

  const cards = tiers.map(tier => {
    // Filter cars in this price range with an image, prefer the tier's hint categories
    const pool = cars.filter(c => {
      const p = parsePrice(c.price);
      return p >= tier.minP && p < tier.maxP && c.image && !usedIds.has(c.id);
    });

    // Sort: preferred categories first, then pick the first match
    pool.sort((a, b) => {
      const aHint = tier.catHint.includes(a.category) ? 0 : 1;
      const bHint = tier.catHint.includes(b.category) ? 0 : 1;
      return aHint - bHint || parsePrice(b.price) - parsePrice(a.price);
    });

    const car = pool[0];
    if (!car) return null;
    usedIds.add(car.id);

    const price    = parsePrice(car.price);
    const monthly  = calcMonthly(price);
    const minLabel = tier.minP > 0 ? `$${calcMonthly(tier.minP).toLocaleString()}` : null;
    const maxLabel = tier.maxP < Infinity ? `$${calcMonthly(tier.maxP).toLocaleString()}` : null;

    let rangeLabel;
    if (!minLabel)      rangeLabel = `Vehicles under ${maxLabel}/mo`;
    else if (!maxLabel) rangeLabel = `Vehicles ${minLabel}/mo &amp; above`;
    else                rangeLabel = `Vehicles ${minLabel}&ndash;${maxLabel}/mo`;

    return { car, monthly, rangeLabel };
  }).filter(Boolean);

  grid.innerHTML = cards.map(({ car, monthly, rangeLabel }) => `
    <a class="fin-monthly-card" href="index.html#browse">
      <div class="fin-monthly-img fin-car-img-wrap">
        <img src="${car.image}" alt="${car.year} ${car.brand} ${car.model}"
             onerror="this.src='https://placehold.co/320x200/1b3564/e2e8f0?text=${encodeURIComponent(car.brand)}'" />
        <div class="fin-car-overlay">
          <span class="fin-car-name">${car.year} ${car.brand} ${car.model}</span>
          <span class="fin-car-est">Est. $${monthly.toLocaleString()}/mo</span>
        </div>
      </div>
      <span class="fin-monthly-label">${rangeLabel}</span>
    </a>
  `).join("");
})();

// ── Pre-Qualify Modal ─────────────────────────────────────────────────────────

function openPrequalModal() {
  document.getElementById("prequalOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
  // Reset form on open
  document.getElementById("prequalSuccess").style.display = "none";
  document.getElementById("prequalForm").reset();
  document.querySelectorAll(".pq-invalid").forEach(el => el.classList.remove("pq-invalid"));
}

function closePrequalModal(e) {
  if (e && e.target !== document.getElementById("prequalOverlay") &&
      !e.target.classList.contains("prequal-close")) return;
  document.getElementById("prequalOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closePrequalModal({ target: document.getElementById("prequalOverlay") });
});

// ── Form submission ───────────────────────────────────────────────────────────

function submitPrequalForm(e) {
  e.preventDefault();

  // Validate required fields
  const required = ["pqFirstName","pqLastName","pqEmail","pqAddress","pqCity","pqState","pqZip","pqIncome","pqEmployment"];
  let valid = true;
  required.forEach(id => {
    const el = document.getElementById(id);
    if (!el || !el.value.trim()) {
      if (el) el.classList.add("pq-invalid");
      valid = false;
    } else {
      el.classList.remove("pq-invalid");
    }
  });

  if (!valid) {
    const firstInvalid = document.querySelector(".pq-invalid");
    if (firstInvalid) firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  // Simulate submission — show success
  const submitBtn = document.querySelector(".btn-prequal-submit");
  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting…";

  setTimeout(() => {
    submitBtn.style.display = "none";
    document.getElementById("prequalSuccess").style.display = "flex";
    document.getElementById("prequalPanel").scrollTo({ top: 0, behavior: "smooth" });
  }, 900);
}

// ── Find A Store ──────────────────────────────────────────────────────────────

function findStoreFinance() {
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
