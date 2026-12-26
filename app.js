const STAGES = ["Cutting", "Stitching", "Lasting", "QC & Packing", "Completed"];
const DELIVERY_STAGES = ["Packing", "Dispatched", "In Transit", "Delivered"];

const DEFAULT_DATA = {
  models: [
    { id: "SC-WMN-01", name: "Luna Satin Block Heel", category: "Women's Formal", cost: "$19.50", cycle: "48 min/pr", photo: "assets/shoe-heel.jpg" },
    { id: "SC-WMN-04", name: "Bella Patent Ballet Flat", category: "Women's Casual", cost: "$14.20", cycle: "34 min/pr", photo: "assets/shoe-flat.jpg" },
    { id: "SC-WMN-09", name: "Aria Strappy Wedge Sandal", category: "Women's Summer", cost: "$17.80", cycle: "40 min/pr", photo: "assets/shoe-wedge.jpg" },
    { id: "SC-WMN-02", name: "Aura Court Sneaker", category: "Women's Lifestyle", cost: "$16.50", cycle: "38 min/pr", photo: "assets/shoe-sneaker.jpg" },
    { id: "SC-WMN-07", name: "Velvet Ankle Bootie", category: "Women's Winter", cost: "$28.90", cycle: "62 min/pr", photo: "assets/shoe-boot.jpg" }
  ],
  batches: [
    { id: "B-2601", model: "Luna Satin Block Heel", sku: "SC-WMN-01", qty: 450, line: "Line 1 (Cutting/Upper)", stage: "Stitching", priority: "High", sizes: "EU 36–41 (Women)" },
    { id: "B-2602", model: "Velvet Ankle Bootie", sku: "SC-WMN-07", qty: 220, line: "Line 3 (Lasting/Sole)", stage: "Lasting", priority: "Urgent", sizes: "EU 36–41 (Women)" },
    { id: "B-2603", model: "Bella Patent Ballet Flat", sku: "SC-WMN-04", qty: 600, line: "Line 2 (Stitching)", stage: "Cutting", priority: "Normal", sizes: "EU 36–41 (Women)" },
    { id: "B-2604", model: "Aria Strappy Wedge Sandal", sku: "SC-WMN-09", qty: 320, line: "Line 4 (Express)", stage: "QC & Packing", priority: "High", sizes: "EU 36–41 (Women)" },
    { id: "B-2605", model: "Aura Court Sneaker", sku: "SC-WMN-02", qty: 180, line: "Line 3 (Lasting/Sole)", stage: "Completed", priority: "Normal", sizes: "EU 36–41 (Women)" }
  ],
  materials: [
    { id: "MAT-01", name: "PU Sole Bonding Glue (Heavy Duty)", category: "Glue", sub: "Glue", stock: 195, unit: "liters", min: 150, image: "" },
    { id: "MAT-02", name: "Latex Upper & Lining Adhesive", category: "Glue", sub: "Glue", stock: 110, unit: "liters", min: 140, image: "" },
    { id: "MAT-03", name: "Soft Synthetic Rexine (Matte & Patent)", category: "Materials", sub: "Rexine", stock: 1420, unit: "meters", min: 800, image: "" },
    { id: "MAT-04", name: "Satin, Velvet & Breathable Mesh Fabric", category: "Materials", sub: "Fabric", stock: 410, unit: "meters", min: 600, image: "" },
    { id: "MAT-05", name: "Microfiber Soft Insole Lining", category: "Materials", sub: "Lining", stock: 950, unit: "meters", min: 500, image: "" },
    { id: "MAT-06", name: "Block Heels & Wedge Bases (3–7 cm)", category: "Soles", sub: "Soles", stock: 1850, unit: "pairs", min: 1000, image: "" },
    { id: "MAT-07", name: "Flexible TPR & EVA Flat Soles", category: "Soles", sub: "Soles", stock: 340, unit: "pairs", min: 500, image: "" },
    { id: "MAT-08", name: "Metal Buckles, Rhinestones & Straps", category: "Trims", sub: "Trims", stock: 5400, unit: "pcs", min: 2000, image: "" }
  ],
  qcLogs: [
    { time: "13:40", batch: "B-2604", model: "Aria Strappy Wedge Sandal", inspected: 120, defects: 2, reason: "Sole Bond" },
    { time: "12:15", batch: "B-2602", model: "Velvet Ankle Bootie", inspected: 100, defects: 3, reason: "Stitching" },
    { time: "10:50", batch: "B-2605", model: "Aura Court Sneaker", inspected: 180, defects: 1, reason: "Finish/Scuff" }
  ],
  deliveries: [
    { id: "DSP-901", pkgCode: "PKG-2601", customer: "Odel Fashion Flagship (Colombo)", batch: "B-2605", model: "Aura Court Sneaker", date: "2026-12-26", lat: 6.9271, lng: 79.8612, pairs: 180, courier: "SoleCraft Van #02", status: "In Transit" },
    { id: "DSP-902", pkgCode: "PKG-2602", customer: "Kandy City Boutique", batch: "B-2604", model: "Aria Strappy Wedge Sandal", date: "2026-12-27", lat: 7.2906, lng: 80.6337, pairs: 320, courier: "Express Cargo LK", status: "Packing" },
    { id: "DSP-903", pkgCode: "PKG-2603", customer: "Galle Fort Footwear", batch: "B-2601", model: "Luna Satin Block Heel", date: "2026-12-28", lat: 6.0535, lng: 80.2210, pairs: 250, courier: "SoleCraft Van #01", status: "Dispatched" },
    { id: "DSP-904", pkgCode: "PKG-2604", customer: "Nugegoda Style Hub", batch: "B-2598", model: "Bella Patent Ballet Flat", date: "2026-12-25", lat: 6.8649, lng: 79.8997, pairs: 400, courier: "Direct Fleet", status: "Delivered" }
  ],
  hourlyOutput: [
    { hour: "06:00", pairs: 280 },
    { hour: "07:00", pairs: 320 },
    { hour: "08:00", pairs: 350 },
    { hour: "09:00", pairs: 310 },
    { hour: "10:00", pairs: 365 },
    { hour: "11:00", pairs: 340 },
    { hour: "12:00", pairs: 245 },
    { hour: "13:00", pairs: 270 }
  ],
  shifts: [
    { name: "Shift A — Morning", time: "06:00 – 14:00", supervisor: "K. Perera", staff: 142, efficiency: 94, status: "Active Now", dept: "All 4 Production Lines" },
    { name: "Shift B — Evening", time: "14:00 – 22:00", supervisor: "N. Silva", staff: 128, efficiency: 91, status: "Upcoming", dept: "Cutting, Stitching & Lasting" },
    { name: "Shift C — Night", time: "22:00 – 06:00", supervisor: "R. Fernando", staff: 64, efficiency: 88, status: "Standby", dept: "Molding & Packing Prep" }
  ]
};

const STORAGE_KEY = "solecraft_factory_state_v5";
const THEME_KEY = "solecraft_theme_v1";
const AUTH_KEY = "solecraft_auth_user_v1";

let state = loadState();
let currentStageFilter = "ALL";
let searchQuery = "";
let pageLoaded = document.readyState === "complete";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore storage errors */ }
  return structuredClone(DEFAULT_DATA);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) { /* ignore storage errors */ }
}

/* =========================================================
   GOOGLE / FIREBASE AUTHENTICATION GATE
   Replace handleGoogleAuth() internals with Firebase:
   import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
   ========================================================= */
function getAuthUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function injectAuthGate() {
  if (document.getElementById("authGate")) return;
  const gate = document.createElement("div");
  gate.id = "authGate";
  gate.className = "auth-gate";
  gate.innerHTML = `
    <div class="auth-card">
      <div class="brand-icon" style="margin:0 auto;width:56px;height:56px;">
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="width:38px;height:38px;">
          <ellipse cx="32" cy="52" rx="24" ry="2.2" fill="currentColor" stroke="none"/>
          <path d="M13 48h34c3.5 0 6-1.6 6-4.5 0-2.1-1.5-3.6-4.2-4.4l-9.8-2.6-9.5-15.5c-1-1.5-2.3-2-3.8-1.4l-8.2 3.2c-1.4.6-2.2 1.8-2.5 3.4L13 42.5V48z"/>
          <path d="M13 43.5h39.5"/>
          <path d="M16 33l9-3 6 9"/>
          <path d="M29.5 23.5l3.5-1.5M32 27.5l3.5-1.5M34.5 31.5l3.5-1.5"/>
          <path d="M40 38.5c2 2.5 5 4.5 9 5"/>
        </svg>
      </div>
      <div>
        <h2 style="font-size:1.35rem;font-weight:700;">SoleCraft Mfg. Portal</h2>
        <p style="font-size:0.85rem;color:var(--text-muted);margin-top:4px;">Sign up or Sign in with Google (Firebase Auth Ready) to access factory operations.</p>
      </div>
      <button type="button" class="google-btn signup" id="googleSignUpBtn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2 6.5 2 12s4.42 10 10.1 10c5.83 0 9.6-4.1 9.6-9.85 0-.68-.07-1.05-.35-1.05z"/></svg>
        <span>Sign up with Google</span>
      </button>
      <button type="button" class="google-btn" id="googleSignInBtn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#ea580c"><path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2 6.5 2 12s4.42 10 10.1 10c5.83 0 9.6-4.1 9.6-9.85 0-.68-.07-1.05-.35-1.05z"/></svg>
        <span>Sign in with Google</span>
      </button>
      <p style="font-size:0.75rem;color:var(--text-muted);">Protected Factory Workspace • Firebase Google OAuth Hook</p>
    </div>
  `;
  document.body.appendChild(gate);

  document.getElementById("googleSignUpBtn").addEventListener("click", () => handleGoogleAuth("signup"));
  document.getElementById("googleSignInBtn").addEventListener("click", () => handleGoogleAuth("signin"));
}

function handleGoogleAuth(mode) {
  // TODO: Connect Firebase Authentication here:
  // const provider = new GoogleAuthProvider();
  // signInWithPopup(auth, provider).then((result) => { ... });
  const demoUser = {
    name: mode === "signup" ? "New Factory Admin" : "Factory Manager",
    email: "admin@solecraft-mfg.lk",
    provider: "google.com"
  };
  localStorage.setItem(AUTH_KEY, JSON.stringify(demoUser));
  syncAuthUI();
  showToast(mode === "signup" ? "Signed up with Google!" : "Signed in with Google!");
}

function signOutUser() {
  localStorage.removeItem(AUTH_KEY);
  syncAuthUI();
}

function syncAuthUI() {
  injectAuthGate();
  const user = getAuthUser();
  const gate = document.getElementById("authGate");
  const slot = document.getElementById("userStatusSlot");

  if (!user) {
    gate.classList.add("open");
    if (slot) slot.innerHTML = "";
  } else {
    gate.classList.remove("open");
    if (slot) {
      slot.innerHTML = `
        <div class="user-pill">
          <span>${user.name}</span>
          <button type="button" class="btn-ghost-sm" style="color:var(--text);border-color:var(--border);padding:2px 8px;" id="signOutBtn">Sign Out</button>
        </div>
      `;
      document.getElementById("signOutBtn")?.addEventListener("click", signOutUser);
    }
  }
}

// Persist Theme across pages
try {
  if (localStorage.getItem(THEME_KEY) === "dark") {
    document.body.classList.add("dark");
  }
} catch (e) { /* ignore */ }

document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  try {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  } catch (e) { /* ignore */ }
});

document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
  document.getElementById("sidebar")?.classList.toggle("open");
});

document.getElementById("globalSearch")?.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderAll();
});

document.querySelectorAll("#stageFilters .pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#stageFilters .pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    currentStageFilter = pill.dataset.stage;
    renderProductionBoard();
  });
});

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function stageBadgeClass(stage) {
  if (stage === "Cutting") return "cutting";
  if (stage === "Stitching") return "stitching";
  if (stage === "Lasting") return "lasting";
  if (stage === "QC & Packing") return "qc";
  return "completed";
}

function advanceBatch(batchId) {
  const batch = state.batches.find(b => b.id === batchId);
  if (!batch) return;
  const idx = STAGES.indexOf(batch.stage);
  if (idx < STAGES.length - 1) {
    batch.stage = STAGES[idx + 1];
    saveState();
    renderAll();
    showToast(`${batch.id} moved to ${batch.stage}`);
  }
}

function advanceDelivery(dispatchId) {
  const item = state.deliveries.find(d => d.id === dispatchId);
  if (!item) return;
  const idx = DELIVERY_STAGES.indexOf(item.status);
  if (idx < DELIVERY_STAGES.length - 1) {
    item.status = DELIVERY_STAGES[idx + 1];
    saveState();
    renderAll();
    showToast(`${item.id} status updated to ${item.status}`);
  }
}

function restockMaterial(matId) {
  const mat = state.materials.find(m => m.id === matId);
  if (!mat) return;
  mat.stock += 500;
  saveState();
  renderAll();
  showToast(`Restocked +500 ${mat.unit} of ${mat.name}`);
}

function handleMaterialImageUpload(matId, inputEl) {
  const file = inputEl.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const mat = state.materials.find(m => m.id === matId);
    if (!mat) return;
    mat.image = reader.result;
    saveState();
    renderInventory();
    showToast(`Photo added for ${mat.name}`);
  };
  reader.readAsDataURL(file);
}

/* Deferred Lazy Loading: loads images smoothly AFTER the website finishes loading */
function triggerDeferredLazyImages() {
  const runLoad = () => {
    const imgs = document.querySelectorAll("img.mat-thumb[data-src]");
    if (!imgs.length) return;
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry, idx) => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        setTimeout(() => {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          img.onload = () => img.classList.add("loaded");
        }, 120 + idx * 80);
        obs.unobserve(img);
      });
    }, { rootMargin: "80px" });
    imgs.forEach(img => observer.observe(img));
  };

  if (pageLoaded) {
    runLoad();
  } else {
    window.addEventListener("load", runLoad, { once: true });
  }
}

window.addEventListener("load", () => { pageLoaded = true; });

function matchesSearch(text) {
  if (!searchQuery) return true;
  return text.toLowerCase().includes(searchQuery);
}

function renderBadgesAndKPIs() {
  const active = state.batches.filter(b => b.stage !== "Completed");
  const activePairs = active.reduce((sum, b) => sum + b.qty, 0);
  const lowStock = state.materials.filter(m => m.stock < m.min).length;

  const totalInspected = state.qcLogs.reduce((s, l) => s + l.inspected, 0);
  const totalDefects = state.qcLogs.reduce((s, l) => s + l.defects, 0);
  const passRate = totalInspected ? (((totalInspected - totalDefects) / totalInspected) * 100).toFixed(1) : "100.0";

  const activeBadge = document.getElementById("activeBatchesBadge");
  if (activeBadge) activeBadge.textContent = active.length;
  const lowBadge = document.getElementById("lowStockBadge");
  if (lowBadge) lowBadge.textContent = lowStock;

  const kpiActiveBatches = document.getElementById("kpiActiveBatches");
  if (kpiActiveBatches) kpiActiveBatches.innerHTML = `${active.length} <small>orders</small>`;
  const kpiActivePairs = document.getElementById("kpiActivePairs");
  if (kpiActivePairs) kpiActivePairs.textContent = `${activePairs.toLocaleString()} pairs in progress`;
  const kpiLowStock = document.getElementById("kpiLowStock");
  if (kpiLowStock) kpiLowStock.innerHTML = `${lowStock} <small>items</small>`;
  const kpiPassRate = document.getElementById("kpiPassRate");
  if (kpiPassRate) kpiPassRate.textContent = `${passRate}%`;
  const kpiDefectCount = document.getElementById("kpiDefectCount");
  if (kpiDefectCount) kpiDefectCount.textContent = `${totalDefects} defects in ${totalInspected} inspected`;
  const kpiStockTrend = document.getElementById("kpiStockTrend");
  if (kpiStockTrend) kpiStockTrend.textContent = lowStock > 0 ? "Reorder Soon" : "Healthy";
}

function renderHourlyChart() {
  const container = document.getElementById("hourlyChart");
  if (!container) return;
  const max = Math.max(...state.hourlyOutput.map(d => d.pairs), 400);
  container.innerHTML = state.hourlyOutput.map(d => {
    const pct = Math.round((d.pairs / max) * 100);
    return `
      <div class="bar-col">
        <span class="bar-val">${d.pairs}</span>
        <div class="bar-rect" style="height: ${pct}%" title="${d.hour}: ${d.pairs} pairs"></div>
        <span class="bar-lbl">${d.hour}</span>
      </div>
    `;
  }).join("");
}

function renderPipelineSummary() {
  const container = document.getElementById("pipelineSummary");
  if (!container) return;
  const totalPairs = Math.max(state.batches.reduce((s, b) => s + b.qty, 0), 1);
  container.innerHTML = STAGES.map(stage => {
    const pairs = state.batches.filter(b => b.stage === stage).reduce((s, b) => s + b.qty, 0);
    const pct = Math.round((pairs / totalPairs) * 100);
    return `
      <div class="pipeline-row">
        <div class="pipeline-meta">
          <span>${stage}</span>
          <span>${pairs.toLocaleString()} pairs</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill ${stage === "Completed" ? "success" : ""}" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderDashboardBatches() {
  const tbody = document.getElementById("dashboardBatchesBody");
  if (!tbody) return;
  const rows = state.batches
    .filter(b => matchesSearch(`${b.id} ${b.model} ${b.sku} ${b.line} ${b.stage}`))
    .map(b => {
      const isDone = b.stage === "Completed";
      return `
        <tr>
          <td class="mono">${b.id}</td>
          <td><strong>${b.model}</strong><div class="card-sub">${b.sku} • ${b.sizes}</div></td>
          <td class="mono">${b.qty}</td>
          <td>${b.line}</td>
          <td><span class="badge ${stageBadgeClass(b.stage)}">${b.stage}</span></td>
          <td><span class="badge ${b.priority.toLowerCase()}">${b.priority}</span></td>
          <td>
            ${isDone
              ? `<span class="card-sub">Ready for dispatch</span>`
              : `<button class="btn-advance" onclick="advanceBatch('${b.id}')">Advance Stage →</button>`}
          </td>
        </tr>
      `;
    }).join("");
  tbody.innerHTML = rows || `<tr><td colspan="7" class="card-sub">No matching batches found.</td></tr>`;
}

function renderProductionBoard() {
  const board = document.getElementById("productionBoard");
  if (!board) return;
  const filtered = state.batches.filter(b => {
    const stageOk = currentStageFilter === "ALL" || b.stage === currentStageFilter;
    const searchOk = matchesSearch(`${b.id} ${b.model} ${b.sku} ${b.line}`);
    return stageOk && searchOk;
  });

  board.innerHTML = filtered.map(b => {
    const isDone = b.stage === "Completed";
    return `
      <article class="batch-card">
        <div class="batch-top">
          <span class="mono">${b.id}</span>
          <span class="badge ${b.priority.toLowerCase()}">${b.priority}</span>
        </div>
        <div>
          <div class="batch-title">${b.model}</div>
          <div class="card-sub">${b.sku}</div>
        </div>
        <div class="batch-details">
          <div><span>Quantity</span><strong>${b.qty} pairs</strong></div>
          <div><span>Size Run</span><strong>${b.sizes}</strong></div>
          <div><span>Line</span><strong>${b.line}</strong></div>
          <div><span>Stage</span><strong>${b.stage}</strong></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="badge ${stageBadgeClass(b.stage)}">${b.stage}</span>
          ${isDone
            ? `<span class="card-sub">Dispatched ✓</span>`
            : `<button class="btn-advance" onclick="advanceBatch('${b.id}')">Next Stage →</button>`}
        </div>
      </article>
    `;
  }).join("") || `<p class="card-sub">No batches in this stage.</p>`;
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;
  grid.innerHTML = state.models
    .filter(m => matchesSearch(`${m.id} ${m.name} ${m.category}`))
    .map(m => `
      <article class="shoe-card">
        <div class="shoe-photo-wrap">
          <img class="shoe-photo" src="${m.photo || "assets/shoe-heel.jpg"}" loading="lazy" decoding="async" alt="${m.name}" />
          <span class="shoe-sku-pill">${m.id} • ${m.category}</span>
        </div>
        <div>
          <div class="batch-title">${m.name}</div>
          <div class="card-sub">Women's EU 36–41 Tooling Ready</div>
        </div>
        <div class="shoe-specs">
          <span>Unit Cost: <strong>${m.cost}</strong></span>
          <span>Cycle: <strong>${m.cycle}</strong></span>
        </div>
        <button class="btn-secondary" onclick="openBatchForModel('${m.id}')">+ Schedule Batch</button>
      </article>
    `).join("");
}

function renderInventory() {
  const tbody = document.getElementById("inventoryBody");
  if (!tbody) return;
  const params = new URLSearchParams(window.location.search);
  const selectedCat = params.get("cat");
  const selectedSub = params.get("sub");

  document.querySelectorAll(".nav-subitem[data-cat]").forEach(link => {
    const isAll = link.dataset.cat === "ALL" && !selectedCat && !selectedSub;
    link.classList.toggle("active", isAll || (link.dataset.cat === selectedCat && !selectedSub));
  });
  document.querySelectorAll(".nav-subitem[data-sub]").forEach(link => {
    link.classList.toggle("active", link.dataset.sub === selectedSub);
  });

  tbody.innerHTML = state.materials
    .filter(m =>
      (!selectedCat || m.category === selectedCat) &&
      (!selectedSub || m.sub === selectedSub) &&
      matchesSearch(`${m.name} ${m.category} ${m.sub || ""}`)
    )
    .map(m => {
      const low = m.stock < m.min;
      const thumbHtml = m.image
        ? `<img class="mat-thumb" data-src="${m.image}" loading="lazy" decoding="async" alt="${m.name}" />`
        : `<span class="mat-placeholder">No Img</span>`;
      return `
        <tr>
          <td>
            <div class="mat-cell">
              <div class="mat-thumb-wrap">${thumbHtml}</div>
              <div>
                <strong>${m.name}</strong>
                <div class="card-sub">${m.id} • ${m.sub || m.category}</div>
              </div>
            </div>
          </td>
          <td>${m.category}</td>
          <td class="mono">${m.stock.toLocaleString()} ${m.unit}</td>
          <td class="mono">${m.min.toLocaleString()} ${m.unit}</td>
          <td><span class="badge ${low ? "urgent" : "completed"}">${low ? "Low Stock" : "Optimal"}</span></td>
          <td style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <label class="upload-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
              <span>Add Photo</span>
              <input type="file" accept="image/*" onchange="handleMaterialImageUpload('${m.id}', this)" />
            </label>
            <button class="btn-secondary" onclick="restockMaterial('${m.id}')">+500 ${m.unit}</button>
          </td>
        </tr>
      `;
    }).join("") || `<tr><td colspan="6" class="card-sub">No matching materials found.</td></tr>`;

  triggerDeferredLazyImages();
}

function renderQC() {
  const select = document.getElementById("qcBatchSelect");
  const tbody = document.getElementById("qcLogBody");
  if (!select || !tbody) return;

  select.innerHTML = state.batches.map(b => `<option value="${b.id}">${b.id} — ${b.model}</option>`).join("");
  tbody.innerHTML = state.qcLogs
    .filter(l => matchesSearch(`${l.batch} ${l.model} ${l.reason}`))
    .map(log => {
      const rate = (((log.inspected - log.defects) / log.inspected) * 100).toFixed(1);
      return `
        <tr>
          <td class="mono">${log.time}</td>
          <td class="mono">${log.batch}</td>
          <td>${log.model}</td>
          <td class="mono">${log.inspected}</td>
          <td class="mono">${log.defects}</td>
          <td><span class="badge ${Number(rate) >= 97 ? "completed" : "high"}">${rate}%</span></td>
          <td>${log.reason}</td>
        </tr>
      `;
    }).join("");
}

let slMap = null;
let slMarkersLayer = null;
let selectedCoords = null;

function renderDelivery() {
  const tbody = document.getElementById("deliveryBody");
  if (!tbody) return;
  tbody.innerHTML = state.deliveries
    .filter(d => matchesSearch(`${d.id} ${d.pkgCode || ""} ${d.customer} ${d.model} ${d.date || ""} ${d.status}`))
    .map(d => {
      const isDone = d.status === "Delivered";
      const badgeCls = isDone ? "completed" : d.status === "In Transit" ? "stitching" : d.status === "Dispatched" ? "lasting" : "qc";
      return `
        <tr>
          <td class="mono"><strong>${d.pkgCode || d.id}</strong><div class="card-sub">${d.id}</div></td>
          <td><strong>${d.customer}</strong></td>
          <td>${d.model}<div class="card-sub">${d.batch}</div></td>
          <td class="mono">${d.date || "2026-12-26"}</td>
          <td class="mono">${d.pairs}</td>
          <td>${d.courier}</td>
          <td><span class="badge ${badgeCls}">${d.status}</span></td>
          <td>
            ${isDone
              ? `<span class="card-sub">Completed ✓</span>`
              : `<button class="btn-advance" onclick="advanceDelivery('${d.id}')">Next Step →</button>`}
          </td>
        </tr>
      `;
    }).join("") || `<tr><td colspan="8" class="card-sub">No matching shipments found.</td></tr>`;

  renderSriLankaMapPins();
}

function initSriLankaMap() {
  const mapEl = document.getElementById("slMap");
  if (!mapEl || typeof L === "undefined") return;

  const dateInput = document.getElementById("delDate");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  slMap = L.map("slMap").setView([7.8731, 80.7718], 7);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(slMap);

  slMarkersLayer = L.layerGroup().addTo(slMap);

  slMap.on("click", (e) => {
    selectedCoords = { lat: e.latlng.lat, lng: e.latlng.lng };
    const chip = document.getElementById("selectedCoordsChip");
    if (chip) {
      chip.textContent = `Pin: ${selectedCoords.lat.toFixed(3)}, ${selectedCoords.lng.toFixed(3)}`;
    }
    showToast("Map location selected! Fill shop name, date & package code.");
  });

  renderSriLankaMapPins();
}

function renderSriLankaMapPins() {
  if (!slMarkersLayer || typeof L === "undefined") return;
  slMarkersLayer.clearLayers();
  state.deliveries.forEach(d => {
    if (typeof d.lat !== "number" || typeof d.lng !== "number") return;
    const marker = L.marker([d.lat, d.lng]).addTo(slMarkersLayer);
    const label = `<strong>${d.customer}</strong><br/>Date: ${d.date || "TBD"}<br/>Code: <b>${d.pkgCode || d.id}</b> • ${d.pairs} pairs (${d.status})`;
    marker.bindPopup(label);
    marker.bindTooltip(`${d.customer} | ${d.date || ""} | ${d.pkgCode || d.id}`, { direction: "top" });
  });
}

document.getElementById("addDeliveryForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const customer = document.getElementById("delShopName").value.trim();
  const pkgCode = document.getElementById("delPkgCode").value.trim().toUpperCase();
  const date = document.getElementById("delDate").value;
  const pairs = Number(document.getElementById("delPairs").value);
  const cityVal = document.getElementById("delCitySelect").value.split(",").map(Number);

  const lat = selectedCoords ? selectedCoords.lat : cityVal[0];
  const lng = selectedCoords ? selectedCoords.lng : cityVal[1];
  const nextId = `DSP-${901 + state.deliveries.length}`;

  state.deliveries.unshift({
    id: nextId,
    pkgCode,
    customer,
    batch: "B-2606",
    model: "Women's Footwear Order",
    date,
    lat,
    lng,
    pairs,
    courier: "SoleCraft Express",
    status: "Packing"
  });

  selectedCoords = null;
  const chip = document.getElementById("selectedCoordsChip");
  if (chip) chip.textContent = "Click map to set pin";
  e.target.reset();
  document.getElementById("delDate").value = date;

  saveState();
  renderDelivery();
  if (slMap) slMap.setView([lat, lng], 9);
  showToast(`Added ${pkgCode} for ${customer} on ${date}`);
});

function renderShifts() {
  const grid = document.getElementById("shiftsGrid");
  if (!grid) return;
  grid.innerHTML = state.shifts
    .filter(s => matchesSearch(`${s.name} ${s.supervisor} ${s.dept}`))
    .map(s => `
      <article class="shift-card">
        <div class="batch-top">
          <div class="batch-title">${s.name}</div>
          <span class="badge ${s.status === "Active Now" ? "completed" : "normal"}">${s.status}</span>
        </div>
        <div class="card-sub">${s.time} • ${s.dept}</div>
        <div class="batch-details">
          <div><span>Supervisor</span><strong>${s.supervisor}</strong></div>
          <div><span>Operators</span><strong>${s.staff} staff</strong></div>
        </div>
        <div>
          <div class="pipeline-meta"><span>Line Efficiency</span><span>${s.efficiency}%</span></div>
          <div class="progress-bar"><div class="progress-fill success" style="width:${s.efficiency}%"></div></div>
        </div>
      </article>
    `).join("");
}

// Modal logic
const modal = document.getElementById("batchModal");
function openModal(preselectSku) {
  const sel = document.getElementById("batchModelSelect");
  if (!sel || !modal) return;
  sel.innerHTML = state.models.map(m => `<option value="${m.id}">${m.name} (${m.id})</option>`).join("");
  if (preselectSku) sel.value = preselectSku;
  modal.classList.add("open");
}

function openBatchForModel(sku) {
  openModal(sku);
}

function closeModal() {
  modal?.classList.remove("open");
}

document.getElementById("openNewBatchBtn")?.addEventListener("click", () => openModal());
document.getElementById("closeModalBtn")?.addEventListener("click", closeModal);
document.getElementById("cancelModalBtn")?.addEventListener("click", closeModal);

document.getElementById("newBatchForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const sku = document.getElementById("batchModelSelect").value;
  const modelObj = state.models.find(m => m.id === sku);
  const qty = Number(document.getElementById("batchQty").value);
  const line = document.getElementById("batchLine").value;
  const sizes = document.getElementById("batchSizes").value;
  const priority = document.getElementById("batchPriority").value;
  const nextNum = 2601 + state.batches.length;

  state.batches.unshift({
    id: `B-${nextNum}`,
    model: modelObj.name,
    sku: modelObj.id,
    qty,
    line,
    stage: "Cutting",
    priority,
    sizes
  });

  saveState();
  renderAll();
  closeModal();
  showToast(`Batch B-${nextNum} (${qty} pairs) launched on ${line}`);
});

document.getElementById("qcForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const batchId = document.getElementById("qcBatchSelect").value;
  const inspected = Number(document.getElementById("qcInspected").value);
  const defects = Math.min(Number(document.getElementById("qcDefects").value), inspected);
  const reason = document.getElementById("qcReason").value;
  const batch = state.batches.find(b => b.id === batchId);
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  state.qcLogs.unshift({
    time,
    batch: batchId,
    model: batch ? batch.model : "Unknown",
    inspected,
    defects,
    reason
  });

  saveState();
  renderAll();
  showToast(`QC log recorded for ${batchId}`);
});

document.getElementById("resetDemoBtn")?.addEventListener("click", () => {
  state = structuredClone(DEFAULT_DATA);
  saveState();
  renderAll();
  showToast("Demo factory data reset");
});

function renderAll() {
  renderBadgesAndKPIs();
  renderHourlyChart();
  renderPipelineSummary();
  renderDashboardBatches();
  renderProductionBoard();
  renderCatalog();
  renderInventory();
  renderQC();
  renderDelivery();
  renderShifts();
}

syncAuthUI();
initSriLankaMap();
renderAll();
