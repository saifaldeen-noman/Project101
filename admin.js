const STORAGE_KEY = "autoexplorer_cars";

// ── Data Layer ────────────────────────────────────────────────────────────────

function loadCars() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  // First visit: seed from data.js
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
  return cars;
}

function saveCars(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function nextId(list) {
  return list.length > 0 ? Math.max(...list.map(c => c.id)) + 1 : 1;
}

// ── State ─────────────────────────────────────────────────────────────────────

let carList = loadCars();
let pendingDeleteId  = null;
let editingId        = null;
let activeImgTab     = "url";
let uploadedImageData = "";

// ── Stats ─────────────────────────────────────────────────────────────────────

function updateStats() {
  document.getElementById("statTotal").textContent     = carList.length;
  document.getElementById("statBrands").textContent    = new Set(carList.map(c => c.brand)).size;
  document.getElementById("statCategories").textContent = new Set(carList.map(c => c.category)).size;
  const newest = carList.length ? Math.max(...carList.map(c => c.year)) : "—";
  document.getElementById("statNewest").textContent    = newest;
}

// ── Table ─────────────────────────────────────────────────────────────────────

function categoryColor(cat) {
  const map = {
    "Sedan": "#3b82f6", "SUV": "#10b981", "Sports": "#ef4444",
    "Truck": "#f59e0b", "Electric": "#8b5cf6", "Luxury": "#d97706"
  };
  return map[cat] || "#6b7280";
}

function filterTable() {
  const q   = document.getElementById("adminSearch").value.toLowerCase();
  const cat = document.getElementById("adminFilterCat").value;
  const filtered = carList.filter(c => {
    const hay = `${c.brand} ${c.model} ${c.year} ${c.category}`.toLowerCase();
    return (!q || hay.includes(q)) && (!cat || c.category === cat);
  });
  renderTable(filtered);
}

function renderTable(list) {
  const tbody = document.getElementById("carTableBody");
  const empty = document.getElementById("tableEmpty");
  tbody.innerHTML = "";

  if (list.length === 0) {
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  list
    .slice()
    .sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model))
    .forEach(car => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="td-brand">${car.brand}</td>
        <td>${car.model}</td>
        <td class="td-year">${car.year}</td>
        <td><span class="cat-pill" style="background:${categoryColor(car.category)}">${car.category}</span></td>
        <td class="td-price">${car.price}</td>
        <td>
          <div class="action-btns">
            <button class="btn-edit"   onclick="openEdit(${car.id})">Edit</button>
            <button class="btn-remove" onclick="confirmDelete(${car.id})">Remove</button>
          </div>
        </td>`;
      tbody.appendChild(tr);
    });
}

// ── Form: Open / Close ────────────────────────────────────────────────────────

function openForm() {
  editingId = null;
  document.getElementById("formTitle").textContent = "Add New Car";
  document.getElementById("saveBtn").textContent   = "Save Car";
  document.getElementById("carForm").reset();
  document.getElementById("fId").value = "";
  resetImageField();
  clearValidation();
  document.getElementById("formError").textContent = "";
  document.getElementById("formPanel").classList.add("open");
  document.getElementById("fBrand").focus();
}

function openEdit(id) {
  const car = carList.find(c => c.id === id);
  if (!car) return;
  editingId = id;

  document.getElementById("formTitle").textContent = "Edit Car";
  document.getElementById("saveBtn").textContent   = "Update Car";
  document.getElementById("fId").value             = id;

  document.getElementById("fBrand").value        = car.brand;
  document.getElementById("fModel").value        = car.model;
  document.getElementById("fYear").value         = car.year;
  document.getElementById("fCategory").value     = car.category;
  document.getElementById("fPrice").value        = car.price;
  document.getElementById("fHorsepower").value   = car.horsepower;
  document.getElementById("fEngine").value       = car.engine;
  document.getElementById("fTransmission").value = car.transmission;
  document.getElementById("fMpg").value          = car.mpg;
  document.getElementById("fColor").value        = (car.color || []).join(", ");
  document.getElementById("fDescription").value  = car.description;

  // Restore image field — detect base64 vs URL
  resetImageField();
  if (car.image && car.image.startsWith("data:")) {
    switchImgTab("upload");
    uploadedImageData = car.image;
    document.getElementById("uploadFilename").textContent = "Uploaded image";
  } else {
    switchImgTab("url");
    document.getElementById("fImage").value = car.image || "";
  }
  updateImagePreview(car.image || "");

  clearValidation();
  document.getElementById("formError").textContent = "";
  document.getElementById("formPanel").classList.add("open");
  document.getElementById("formPanel").scrollTop = 0;
}

function closeForm() {
  document.getElementById("formPanel").classList.remove("open");
  editingId = null;
}

// ── Form: Validation ──────────────────────────────────────────────────────────

const requiredFields = ["fBrand","fModel","fYear","fCategory","fPrice","fHorsepower","fEngine","fTransmission","fMpg","fDescription"];

function clearValidation() {
  requiredFields.forEach(id => document.getElementById(id).classList.remove("invalid"));
}

function validateForm() {
  clearValidation();
  let valid = true;
  requiredFields.forEach(id => {
    const el = document.getElementById(id);
    if (!el.value.trim()) { el.classList.add("invalid"); valid = false; }
  });
  return valid;
}

// ── Form: Submit (Add or Edit) ────────────────────────────────────────────────

function submitForm(e) {
  e.preventDefault();
  document.getElementById("formError").textContent = "";

  if (!validateForm()) {
    document.getElementById("formError").textContent = "Please fill in all required fields.";
    return;
  }

  const colorRaw = document.getElementById("fColor").value.trim();
  const colors   = colorRaw ? colorRaw.split(",").map(s => s.trim()).filter(Boolean) : [];

  const entry = {
    brand:        document.getElementById("fBrand").value.trim(),
    model:        document.getElementById("fModel").value.trim(),
    year:         parseInt(document.getElementById("fYear").value, 10),
    category:     document.getElementById("fCategory").value,
    price:        document.getElementById("fPrice").value.trim(),
    horsepower:   document.getElementById("fHorsepower").value.trim(),
    engine:       document.getElementById("fEngine").value.trim(),
    transmission: document.getElementById("fTransmission").value.trim(),
    mpg:          document.getElementById("fMpg").value.trim(),
    color:        colors,
    image:        getCurrentImage(),
    description:  document.getElementById("fDescription").value.trim()
  };

  if (editingId !== null) {
    // Update existing
    const idx = carList.findIndex(c => c.id === editingId);
    if (idx !== -1) { carList[idx] = { ...carList[idx], ...entry }; }
    showToast("Car updated successfully.", "success");
  } else {
    // Add new
    entry.id = nextId(carList);
    carList.push(entry);
    showToast("Car added successfully.", "success");
  }

  saveCars(carList);
  updateStats();
  filterTable();
  closeForm();
}

// ── Delete ────────────────────────────────────────────────────────────────────

function confirmDelete(id) {
  const car = carList.find(c => c.id === id);
  if (!car) return;
  pendingDeleteId = id;
  document.getElementById("deleteMsg").textContent =
    `Are you sure you want to remove the ${car.year} ${car.brand} ${car.model}? This cannot be undone.`;
  document.getElementById("deleteOverlay").classList.add("active");
}

function closeDeleteModal() {
  document.getElementById("deleteOverlay").classList.remove("active");
  pendingDeleteId = null;
}

document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
  if (pendingDeleteId === null) return;
  carList = carList.filter(c => c.id !== pendingDeleteId);
  saveCars(carList);
  updateStats();
  filterTable();
  closeDeleteModal();
  showToast("Car removed.", "success");
  // If the form was open for this car, close it
  if (editingId === pendingDeleteId) closeForm();
});

// Close delete modal on overlay click
document.getElementById("deleteOverlay").addEventListener("click", e => {
  if (e.target === document.getElementById("deleteOverlay")) closeDeleteModal();
});

// ── Image: Tab switching, upload, preview ─────────────────────────────────────

function switchImgTab(tab) {
  activeImgTab = tab;
  document.getElementById("imgUrlPanel").style.display    = tab === "url"    ? "" : "none";
  document.getElementById("imgUploadPanel").style.display = tab === "upload" ? "" : "none";
  document.getElementById("tabUrl").classList.toggle("active",    tab === "url");
  document.getElementById("tabUpload").classList.toggle("active", tab === "upload");
}

function getCurrentImage() {
  if (activeImgTab === "url") return document.getElementById("fImage").value.trim();
  return uploadedImageData;
}

function updateImagePreview(src) {
  const preview  = document.getElementById("imgPreview");
  const clearBtn = document.getElementById("clearImgBtn");
  if (src) {
    preview.src = src;
    preview.style.display  = "block";
    clearBtn.style.display = "inline-flex";
    preview.onerror = () => {
      preview.style.display  = "none";
      clearBtn.style.display = "none";
    };
  } else {
    preview.style.display  = "none";
    clearBtn.style.display = "none";
  }
}

function clearImage() {
  uploadedImageData = "";
  document.getElementById("fImage").value             = "";
  document.getElementById("fImageFile").value         = "";
  document.getElementById("uploadFilename").textContent = "";
  updateImagePreview("");
}

function resetImageField() {
  uploadedImageData = "";
  switchImgTab("url");
  document.getElementById("fImage").value             = "";
  document.getElementById("fImageFile").value         = "";
  document.getElementById("uploadFilename").textContent = "";
  updateImagePreview("");
}

// URL input → live preview
document.getElementById("fImage").addEventListener("input", function () {
  updateImagePreview(this.value.trim());
});

// File picker → FileReader
document.getElementById("fImageFile").addEventListener("change", function () {
  const file = this.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    uploadedImageData = e.target.result;
    document.getElementById("uploadFilename").textContent = file.name;
    updateImagePreview(uploadedImageData);
  };
  reader.readAsDataURL(file);
});

// Drag-and-drop
(function initDrop() {
  const zone = document.getElementById("uploadDropZone");
  zone.addEventListener("dragover", e => {
    e.preventDefault();
    zone.classList.add("drag-over");
  });
  zone.addEventListener("dragleave", () => zone.classList.remove("drag-over"));
  zone.addEventListener("drop", e => {
    e.preventDefault();
    zone.classList.remove("drag-over");
    const file = e.dataTransfer.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = ev => {
      uploadedImageData = ev.target.result;
      document.getElementById("uploadFilename").textContent = file.name;
      updateImagePreview(uploadedImageData);
    };
    reader.readAsDataURL(file);
  });
})();

// ── Toast ─────────────────────────────────────────────────────────────────────

let toastTimer;
function showToast(msg, type = "success") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className   = `toast ${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.classList.remove("show"); }, 3000);
}

// ── Auth ──────────────────────────────────────────────────────────────────────

const CREDS_KEY   = "autoexplorer_creds";
const SESSION_KEY = "autoexplorer_session";
const DEFAULT_USER = "admin";
const DEFAULT_PASS = "admin123";

function getStoredCreds() {
  const raw = localStorage.getItem(CREDS_KEY);
  if (raw) return JSON.parse(raw);
  return { username: DEFAULT_USER, password: DEFAULT_PASS };
}

function adminLogout() {
  localStorage.removeItem(SESSION_KEY);
  location.href = "login.html";
}

// ── Change Credentials Panel ──────────────────────────────────────────────────

function toggleCredsPanel() {
  const body    = document.getElementById("credsBody");
  const chevron = document.getElementById("credsChevron");
  const open    = body.style.display === "block";
  body.style.display    = open ? "none" : "block";
  chevron.style.transform = open ? "rotate(0deg)" : "rotate(90deg)";
}

function saveCredentials(e) {
  e.preventDefault();
  const errorEl     = document.getElementById("credsError");
  const currentPass = document.getElementById("cCurrentPass").value;
  const newUser     = document.getElementById("cNewUser").value.trim();
  const newPass     = document.getElementById("cNewPass").value;
  const confirmPass = document.getElementById("cConfirmPass").value;

  errorEl.textContent = "";

  const stored = getStoredCreds();
  if (currentPass !== stored.password) {
    errorEl.textContent = "Current password is incorrect.";
    return;
  }
  if (!newUser) {
    errorEl.textContent = "New username cannot be empty.";
    return;
  }
  if (newPass.length < 6) {
    errorEl.textContent = "New password must be at least 6 characters.";
    return;
  }
  if (newPass !== confirmPass) {
    errorEl.textContent = "Passwords do not match.";
    return;
  }

  localStorage.setItem(CREDS_KEY, JSON.stringify({ username: newUser, password: newPass }));
  document.getElementById("credsForm").reset();
  toggleCredsPanel();
  showToast("Credentials updated. Please log in again.", "success");
  setTimeout(adminLogout, 1800);
}

// ── Init ──────────────────────────────────────────────────────────────────────

updateStats();
filterTable();
