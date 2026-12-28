/**
 * UMAIBOZ FOODS LLP — Private Admin Console
 * Matches main website theme and manages browser overrides + live data.js export.
 */
(function () {
  "use strict";

  const SESSION_KEY = "umaiboz_panel_sess_v1";
  const AUTH_HASH_KEY = "umaiboz_panel_hash_v1";
  const OVERRIDE_KEY = "umaiboz_cms_overrides_v1";
  const LEADS_KEY = "umaiboz_dealer_leads_v1";
  const DEFAULT_HASH = "2cf05eaea7356efb7a17a13ace3a51ad2ea67e1379348c051290275ede47c580";

  const IMAGE_CHOICES = [
    "assets/packs-png/imbo-rings.png",
    "assets/packs-png/imbo-mandhi.png",
    "assets/packs-png/imbo-yummy-pasta.png",
    "assets/packs-png/imbo-katori-chips.png",
    "assets/packs-png/imbo-pani-puri.png",
    "assets/packs-png/puffka-cream-onion.png",
    "assets/packs-png/puffka-sweet-corn-balls.png",
    "assets/packs-png/puffka-cheese-ball.png",
    "assets/packs-png/puffka-tamarind-corn-balls.png",
    "assets/packs-png/puffka-tomato-sizzling.png",
    "assets/packs-png/puffka-korien-spicy.png",
  ];

  // Pure-JS SHA-256 (works across https://, http://localhost, and file://)
  function sha256Hex(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const bytes = new TextEncoder().encode(ascii);
    const words = [];
    for (let i = 0; i < bytes.length; i++) {
      words[i >>> 2] |= bytes[i] << (24 - (i % 4) * 8);
    }
    const bitLen = bytes.length * 8;
    words[bitLen >>> 5] |= 0x80 << (24 - (bitLen % 32));
    words[(((bitLen + 64) >>> 9) << 4) + 15] = bitLen;

    const hash = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ];
    const k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];

    const w = new Array(64);
    for (let i = 0; i < words.length; i += 16) {
      let [a, b, c, d, e, f, g, h] = hash;
      for (let t = 0; t < 64; t++) {
        if (t < 16) {
          w[t] = words[i + t] | 0;
        } else {
          const s0 = rightRotate(w[t - 15], 7) ^ rightRotate(w[t - 15], 18) ^ (w[t - 15] >>> 3);
          const s1 = rightRotate(w[t - 2], 17) ^ rightRotate(w[t - 2], 19) ^ (w[t - 2] >>> 10);
          w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
        }
        const S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + k[t] + w[t]) | 0;
        const S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      hash[0] = (hash[0] + a) | 0; hash[1] = (hash[1] + b) | 0;
      hash[2] = (hash[2] + c) | 0; hash[3] = (hash[3] + d) | 0;
      hash[4] = (hash[4] + e) | 0; hash[5] = (hash[5] + f) | 0;
      hash[6] = (hash[6] + g) | 0; hash[7] = (hash[7] + h) | 0;
    }
    return hash.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const state = {
    cms: clone(window.UMAIBOZ_DATA),
    leads: [],
    prodBrandFilter: "all",
    prodSearch: "",
    activeTab: "overview",
  };

  const el = {
    loginGate: document.getElementById("loginGate"),
    adminApp: document.getElementById("adminApp"),
    loginForm: document.getElementById("loginForm"),
    loginUser: document.getElementById("loginUser"),
    loginPass: document.getElementById("loginPass"),
    togglePassBtn: document.getElementById("togglePassBtn"),
    loginError: document.getElementById("loginError"),
    logoutBtn: document.getElementById("logoutBtn"),
    saveStateBadge: document.getElementById("saveStateBadge"),
    adminNav: document.getElementById("adminNav"),
    statsGrid: document.getElementById("statsGrid"),
    adminProdFilters: document.getElementById("adminProdFilters"),
    adminProdSearch: document.getElementById("adminProdSearch"),
    adminProductsGrid: document.getElementById("adminProductsGrid"),
    adminFlyersList: document.getElementById("adminFlyersList"),
    adminWorldsGrid: document.getElementById("adminWorldsGrid"),
    adminStoryGrid: document.getElementById("adminStoryGrid"),
    adminLeadsList: document.getElementById("adminLeadsList"),
    editorModal: document.getElementById("editorModal"),
    editorTitle: document.getElementById("editorTitle"),
    editorForm: document.getElementById("editorForm"),
    closeEditorBtn: document.getElementById("closeEditorBtn"),
    toastMsg: document.getElementById("toastMsg"),
  };

  let toastTimer = null;
  function showToast(msg) {
    clearTimeout(toastTimer);
    el.toastMsg.textContent = msg;
    el.toastMsg.hidden = false;
    toastTimer = setTimeout(() => {
      el.toastMsg.hidden = true;
    }, 2600);
  }

  function loadLeads() {
    try {
      state.leads = JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
    } catch (_) {
      state.leads = [];
    }
  }

  function saveLeads() {
    localStorage.setItem(LEADS_KEY, JSON.stringify(state.leads));
  }

  function updateSaveBadge() {
    const hasOverrides = Boolean(localStorage.getItem(OVERRIDE_KEY));
    el.saveStateBadge.textContent = hasOverrides ? "Browser Preview Saved" : "Default Site Data";
    el.saveStateBadge.classList.toggle("has-overrides", hasOverrides);
  }

  function persistCms(msg) {
    localStorage.setItem(OVERRIDE_KEY, JSON.stringify({
      company: state.cms.company,
      worlds: state.cms.worlds,
      flyers: state.cms.flyers,
      storyCards: state.cms.storyCards,
      products: state.cms.products,
    }));
    updateSaveBadge();
    renderAll();
    if (msg) showToast(msg);
  }

  /* ---------------- AUTHENTICATION ---------------- */
  function getActiveAuthHash() {
    return localStorage.getItem(AUTH_HASH_KEY) || DEFAULT_HASH;
  }

  function unlockConsole() {
    el.loginGate.hidden = true;
    el.adminApp.hidden = false;
    loadLeads();
    updateSaveBadge();
    renderAll();
  }

  function lockConsole() {
    sessionStorage.removeItem(SESSION_KEY);
    el.adminApp.hidden = true;
    el.loginGate.hidden = false;
    el.loginForm.reset();
    el.loginError.hidden = true;
  }

  function initAuth() {
    el.togglePassBtn.addEventListener("click", () => {
      const showing = el.loginPass.type === "text";
      el.loginPass.type = showing ? "password" : "text";
      el.togglePassBtn.textContent = showing ? "Show" : "Hide";
    });

    el.loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = el.loginUser.value.trim();
      const pass = el.loginPass.value;
      if (!user || !pass) {
        el.loginError.hidden = false;
        el.loginError.textContent = "Please enter both username and password.";
        return;
      }
      const attempt = sha256Hex(`${user}::${pass}`);
      if (attempt === getActiveAuthHash()) {
        sessionStorage.setItem(SESSION_KEY, "active");
        el.loginError.hidden = true;
        unlockConsole();
      } else {
        el.loginError.hidden = false;
        el.loginError.textContent = "Invalid username or password.";
      }
    });

    el.logoutBtn.addEventListener("click", lockConsole);

    // Stay locked unless already signed in during this active tab session
    if (sessionStorage.getItem(SESSION_KEY) === "active") {
      unlockConsole();
    }
  }

  /* ---------------- TABS & MODAL ---------------- */
  function switchTab(tabId) {
    state.activeTab = tabId;
    el.adminNav.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.hidden = p.id !== `tab-${tabId}`;
    });
  }

  function openEditor(title, formHtml, onSubmit) {
    el.editorTitle.textContent = title;
    el.editorForm.innerHTML = formHtml;
    el.editorForm.onsubmit = (e) => {
      e.preventDefault();
      onSubmit();
      closeEditor();
    };
    el.editorModal.hidden = false;
    el.editorModal.setAttribute("aria-hidden", "false");
  }

  function closeEditor() {
    el.editorModal.hidden = true;
    el.editorModal.setAttribute("aria-hidden", "true");
    el.editorForm.innerHTML = "";
    el.editorForm.onsubmit = null;
  }

  /* ---------------- RENDERERS ---------------- */
  function renderOverview() {
    const imboCount = state.cms.products.filter((p) => p.brand === "imbo").length;
    const pofakCount = state.cms.products.filter((p) => p.brand === "pofak").length;
    const newLeads = state.leads.filter((l) => l.status === "New").length;

    const cards = [
      { label: "Total Products", val: state.cms.products.length },
      { label: "Imbo Lineup", val: imboCount },
      { label: "POFAK Dubai Lineup", val: pofakCount },
      { label: "Seasonal Flyers", val: state.cms.flyers.length },
      { label: "Dealer Leads", val: `${state.leads.length} (${newLeads} new)` },
    ];
    el.statsGrid.innerHTML = cards
      .map((c) => `<div class="stat-card"><span>${c.label}</span><strong>${c.val}</strong></div>`)
      .join("");
  }

  function renderProducts() {
    const q = state.prodSearch.toLowerCase();
    const list = state.cms.products.filter((p) => {
      const brandOk = state.prodBrandFilter === "all" || p.brand === state.prodBrandFilter;
      const textOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q);
      return brandOk && textOk;
    });

    el.adminProductsGrid.innerHTML = list
      .map(
        (p) => `
      <article class="prod-admin-card">
        <div class="prod-thumb-stage" style="background:${esc(p.tint)}">
          <span class="brand-chip" style="background:${esc(p.accent)}">${esc(p.brandLabel)}</span>
          <img src="${esc(p.image)}" alt="${esc(p.name)}" />
        </div>
        <h4>${esc(p.name)}</h4>
        <p class="muted-small">${esc(p.tagline)}</p>
        <p class="muted-small"><strong>Moods:</strong> ${esc((p.moods || []).join(", "))}</p>
        <div class="card-actions-row">
          <button type="button" class="btn-pill btn-outline btn-sm" data-edit-prod="${esc(p.id)}">Edit</button>
          <button type="button" class="btn-pill btn-danger btn-sm" data-del-prod="${esc(p.id)}">Delete</button>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderFlyers() {
    el.adminFlyersList.innerHTML = state.cms.flyers
      .map(
        (f, idx) => `
      <div class="flyer-admin-row">
        <div class="flyer-row-preview">
          <div class="flyer-swatch" style="background:${esc(f.blockBg)}">
            <img src="${esc(f.image || f.packA)}" alt="${esc(f.season)}" />
          </div>
          <div>
            <span class="eyebrow">${esc(f.season)}</span>
            <h4>${esc(f.title)}</h4>
            <p class="muted-small">${esc(f.subtitle)}</p>
          </div>
        </div>
        <div class="card-actions-row">
          <button type="button" class="btn-pill btn-outline btn-sm" data-edit-flyer="${idx}">Edit Slide</button>
          <button type="button" class="btn-pill btn-danger btn-sm" data-del-flyer="${idx}">Remove</button>
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderWorlds() {
    const keys = ["imbo", "pofak"];
    el.adminWorldsGrid.innerHTML = keys
      .map((key) => {
        const w = state.cms.worlds[key];
        const brandProds = state.cms.products.filter((p) => p.brand === key);
        const options = brandProds
          .map((p) => `<option value="${esc(p.id)}" ${w.defaultPackId === p.id ? "selected" : ""}>${esc(p.name)}</option>`)
          .join("");
        return `
          <form class="admin-card form-stack" data-world-form="${key}">
            <span class="eyebrow">${esc(w.label)} WORLD</span>
            <h3>${esc(w.label)} Showcase</h3>
            <div class="field-group">
              <label>Top Badge</label>
              <input type="text" name="badge" value="${esc(w.badge)}" required />
            </div>
            <div class="field-group">
              <label>Headline</label>
              <input type="text" name="headline" value="${esc(w.headline)}" required />
            </div>
            <div class="field-group">
              <label>Description</label>
              <textarea name="description" rows="3" required>${esc(w.description)}</textarea>
            </div>
            <div class="field-group">
              <label>Default Floating Pack</label>
              <select name="defaultPackId">${options}</select>
            </div>
            <button type="submit" class="btn-pill btn-primary">Save ${esc(w.label)}</button>
          </form>
        `;
      })
      .join("");
  }

  function renderStory() {
    el.adminStoryGrid.innerHTML = state.cms.storyCards
      .map(
        (s, idx) => `
      <form class="admin-card form-stack" data-story-form="${idx}">
        <span class="eyebrow">STEP ${esc(s.step)}</span>
        <h3>${esc(s.title)}</h3>
        <div class="field-group">
          <label>Title</label>
          <input type="text" name="title" value="${esc(s.title)}" required />
        </div>
        <div class="field-group">
          <label>Short Summary</label>
          <textarea name="summary" rows="2" required>${esc(s.summary)}</textarea>
        </div>
        <div class="field-group">
          <label>Expanded Detail</label>
          <textarea name="detail" rows="3" required>${esc(s.detail)}</textarea>
        </div>
        <button type="submit" class="btn-pill btn-primary">Save Step ${esc(s.step)}</button>
      </form>
    `
      )
      .join("");
  }

  function renderLeads() {
    if (!state.leads.length) {
      el.adminLeadsList.innerHTML = `<div class="admin-card"><p>No dealer enquiries logged in this browser yet.</p></div>`;
      return;
    }

    el.adminLeadsList.innerHTML = state.leads
      .map((l, idx) => {
        const dt = new Date(l.createdAt || Date.now()).toLocaleString();
        const waReply = `https://wa.me/${String(l.phone || "").replace(/\D/g, "")}?text=${encodeURIComponent(
          `Hello ${l.name}, thank you for contacting UMAIBOZ FOODS LLP regarding ${l.brand} dealership.`
        )}`;
        return `
          <div class="lead-card">
            <div>
              <strong>${esc(l.name)}</strong> &mdash; <span>${esc(l.firm)}</span>
              <div class="lead-meta">
                <span class="lead-tag">${esc(l.phone)}</span>
                <span class="lead-tag">${esc(l.city)}</span>
                <span class="lead-tag">${esc(l.brand)}</span>
                <span class="lead-tag">${esc(l.type)}</span>
                <span class="lead-tag">${esc(dt)}</span>
              </div>
              ${l.notes ? `<p class="muted-small" style="margin-top:6px;">Message: ${esc(l.notes)}</p>` : ""}
            </div>
            <div class="card-actions-row">
              <select data-lead-status="${idx}" aria-label="Lead Status">
                ${["New", "Contacted", "Approved", "Archived"]
                  .map((st) => `<option value="${st}" ${l.status === st ? "selected" : ""}>${st}</option>`)
                  .join("")}
              </select>
              <a href="${waReply}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-gold btn-sm">Reply</a>
              <button type="button" class="btn-pill btn-danger btn-sm" data-del-lead="${idx}">Delete</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderCompanyForm() {
    const c = state.cms.company;
    document.getElementById("cfgPhoneDisplay").value = c.phoneDisplay || "";
    document.getElementById("cfgPhoneDigits").value = c.phoneDigits || "";
    document.getElementById("cfgEmail").value = c.email || "";
    document.getElementById("cfgAddress").value = c.address || "";
    const insta = (c.socials || []).find((s) => s.label === "Instagram");
    const fb = (c.socials || []).find((s) => s.label === "Facebook");
    document.getElementById("cfgInsta").value = insta ? insta.href : "";
    document.getElementById("cfgFb").value = fb ? fb.href : "";
  }

  function renderAll() {
    renderOverview();
    renderProducts();
    renderFlyers();
    renderWorlds();
    renderStory();
    renderLeads();
    renderCompanyForm();
  }

  /* ---------------- MODAL EDITORS ---------------- */
  function openProductModal(existingId) {
    const isNew = !existingId;
    const item = isNew
      ? {
          id: `flavour-${Date.now()}`,
          brand: "imbo",
          brandLabel: "Imbo",
          name: "",
          tagline: "",
          category: "Extruded Corn Snack",
          moods: ["spicy"],
          accent: "#d61a2b",
          tint: "#fff1f2",
          image: IMAGE_CHOICES[0],
          description: "",
        }
      : state.cms.products.find((p) => p.id === existingId);
    if (!item) return;

    const imgOptions = IMAGE_CHOICES.map(
      (img) => `<option value="${img}" ${item.image === img ? "selected" : ""}>${img.split("/").pop()}</option>`
    ).join("");
    const allMoods = ["spicy", "cheesy", "salty", "sweet-tangy"];
    const moodHtml = allMoods
      .map(
        (m) => `
        <label class="mood-check-pill">
          <input type="checkbox" name="moods" value="${m}" ${(item.moods || []).includes(m) ? "checked" : ""} />
          <span>${m}</span>
        </label>
      `
      )
      .join("");

    openEditor(
      isNew ? "Add New Flavour" : `Edit ${item.name}`,
      `
        <div class="field-group">
          <label>Brand</label>
          <select id="edBrand">
            <option value="imbo" ${item.brand === "imbo" ? "selected" : ""}>Imbo</option>
            <option value="pofak" ${item.brand === "pofak" ? "selected" : ""}>POFAK Dubai</option>
          </select>
        </div>
        <div class="field-group">
          <label>Flavour Name *</label>
          <input type="text" id="edName" value="${esc(item.name)}" required />
        </div>
        <div class="field-group">
          <label>Tagline *</label>
          <input type="text" id="edTagline" value="${esc(item.tagline)}" required />
        </div>
        <div class="field-group">
          <label>Category *</label>
          <input type="text" id="edCategory" value="${esc(item.category)}" required />
        </div>
        <div class="field-group">
          <label>Mood Tags</label>
          <div class="mood-checks">${moodHtml}</div>
        </div>
        <div class="field-group">
          <label>Packet Image Preset</label>
          <select id="edImgPreset">${imgOptions}</select>
        </div>
        <div class="field-group">
          <label>Custom Image Path (or Data URL)</label>
          <input type="text" id="edImgPath" value="${esc(item.image)}" required />
        </div>
        <div class="field-group">
          <label>Accent Colour &amp; Card Tint</label>
          <div style="display:flex;gap:10px;">
            <input type="color" id="edAccent" value="${esc(item.accent)}" />
            <input type="color" id="edTint" value="${esc(item.tint)}" />
          </div>
        </div>
        <div class="field-group">
          <label>Description *</label>
          <textarea id="edDesc" rows="3" required>${esc(item.description)}</textarea>
        </div>
        <button type="submit" class="btn-pill btn-primary">${isNew ? "Add Product" : "Save Changes"}</button>
      `,
      () => {
        const brand = document.getElementById("edBrand").value;
        const moods = Array.from(el.editorForm.querySelectorAll('input[name="moods"]:checked')).map((c) => c.value);
        const updated = {
          id: item.id,
          brand,
          brandLabel: brand === "imbo" ? "Imbo" : "POFAK Dubai",
          name: document.getElementById("edName").value.trim(),
          tagline: document.getElementById("edTagline").value.trim(),
          category: document.getElementById("edCategory").value.trim(),
          moods: moods.length ? moods : ["salty"],
          accent: document.getElementById("edAccent").value,
          tint: document.getElementById("edTint").value,
          image: document.getElementById("edImgPath").value.trim(),
          description: document.getElementById("edDesc").value.trim(),
        };
        if (isNew) {
          state.cms.products.push(updated);
        } else {
          const i = state.cms.products.findIndex((p) => p.id === item.id);
          if (i >= 0) state.cms.products[i] = updated;
        }
        persistCms(isNew ? "Product added to preview." : "Product updated.");
      }
    );

    const preset = document.getElementById("edImgPreset");
    const pathInp = document.getElementById("edImgPath");
    preset.addEventListener("change", () => {
      pathInp.value = preset.value;
    });
  }

  function openFlyerModal(idx) {
    const isNew = idx === null;
    const item = isNew
      ? {
          id: `flyer-${Date.now()}`,
          season: "SPECIAL OFFER",
          title: "",
          subtitle: "",
          ctaText: "Explore Snacks",
          ctaHref: "#catalogue",
          blockBg: "#ffe4e6",
          badgeBg: "#9e0b1a",
          packA: IMAGE_CHOICES[0],
          packB: IMAGE_CHOICES[7],
          image: "",
        }
      : state.cms.flyers[idx];
    if (!item) return;

    const optsA = IMAGE_CHOICES.map((img) => `<option value="${img}" ${item.packA === img ? "selected" : ""}>${img.split("/").pop()}</option>`).join("");
    const optsB = IMAGE_CHOICES.map((img) => `<option value="${img}" ${item.packB === img ? "selected" : ""}>${img.split("/").pop()}</option>`).join("");

    openEditor(
      isNew ? "Add Flyer Slide" : `Edit Flyer: ${item.season}`,
      `
        <div class="field-group">
          <label>Season / Badge Label *</label>
          <input type="text" id="flSeason" value="${esc(item.season)}" required />
        </div>
        <div class="field-group">
          <label>Headline *</label>
          <input type="text" id="flTitle" value="${esc(item.title)}" required />
        </div>
        <div class="field-group">
          <label>Subtitle *</label>
          <textarea id="flSub" rows="2" required>${esc(item.subtitle)}</textarea>
        </div>
        <div class="field-group">
          <label>Button Text &amp; Target Link</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <input type="text" id="flCta" value="${esc(item.ctaText)}" required />
            <input type="text" id="flHref" value="${esc(item.ctaHref)}" required />
          </div>
        </div>
        <div class="field-group">
          <label>Slide Background &amp; Badge Colour</label>
          <div style="display:flex;gap:10px;">
            <input type="color" id="flBg" value="${esc(item.blockBg)}" />
            <input type="color" id="flBadgeBg" value="${esc(item.badgeBg)}" />
          </div>
        </div>
        <div class="field-group">
          <label>Left &amp; Right Product Packets</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <select id="flPackA">${optsA}</select>
            <select id="flPackB">${optsB}</select>
          </div>
        </div>
        <div class="field-group">
          <label>Custom Full-Bleed Banner Path (optional, overrides pack layout)</label>
          <input type="text" id="flCustomImg" value="${esc(item.image || "")}" placeholder="e.g. assets/flyers/eid-banner.jpg" />
        </div>
        <button type="submit" class="btn-pill btn-primary">${isNew ? "Add Flyer" : "Save Flyer"}</button>
      `,
      () => {
        const updated = {
          id: item.id,
          season: document.getElementById("flSeason").value.trim(),
          title: document.getElementById("flTitle").value.trim(),
          subtitle: document.getElementById("flSub").value.trim(),
          ctaText: document.getElementById("flCta").value.trim(),
          ctaHref: document.getElementById("flHref").value.trim(),
          blockBg: document.getElementById("flBg").value,
          badgeBg: document.getElementById("flBadgeBg").value,
          packA: document.getElementById("flPackA").value,
          packB: document.getElementById("flPackB").value,
          image: document.getElementById("flCustomImg").value.trim(),
        };
        if (isNew) {
          state.cms.flyers.push(updated);
        } else {
          state.cms.flyers[idx] = updated;
        }
        persistCms("Seasonal flyer saved.");
      }
    );
  }

  function openManualLeadModal() {
    openEditor(
      "Log Dealer Enquiry",
      `
        <div class="field-group"><label>Contact Name *</label><input type="text" id="ldName" required /></div>
        <div class="field-group"><label>Business / Store *</label><input type="text" id="ldFirm" required /></div>
        <div class="field-group"><label>Phone / WhatsApp *</label><input type="tel" id="ldPhone" required /></div>
        <div class="field-group"><label>City &amp; State *</label><input type="text" id="ldCity" required /></div>
        <div class="field-group">
          <label>Brand Interest</label>
          <select id="ldBrand">
            <option value="Both Imbo & POFAK Dubai">Both Imbo &amp; POFAK Dubai</option>
            <option value="Imbo">Imbo</option>
            <option value="POFAK Dubai">POFAK Dubai</option>
          </select>
        </div>
        <div class="field-group">
          <label>Role</label>
          <select id="ldType">
            <option value="Distributor">Distributor</option>
            <option value="Super Stockist">Super Stockist</option>
            <option value="Wholesaler">Wholesaler</option>
            <option value="Retailer">Retailer</option>
          </select>
        </div>
        <div class="field-group"><label>Notes</label><textarea id="ldNotes" rows="2"></textarea></div>
        <button type="submit" class="btn-pill btn-primary">Save Lead</button>
      `,
      () => {
        state.leads.unshift({
          id: `lead-${Date.now()}`,
          createdAt: new Date().toISOString(),
          name: document.getElementById("ldName").value.trim(),
          firm: document.getElementById("ldFirm").value.trim(),
          phone: document.getElementById("ldPhone").value.trim(),
          city: document.getElementById("ldCity").value.trim(),
          brand: document.getElementById("ldBrand").value,
          type: document.getElementById("ldType").value,
          notes: document.getElementById("ldNotes").value.trim(),
          status: "New",
        });
        saveLeads();
        renderOverview();
        renderLeads();
        showToast("Dealer enquiry logged.");
      }
    );
  }

  /* ---------------- EXPORTS & IMPORTS ---------------- */
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportDataJs() {
    const payload = JSON.stringify(state.cms, null, 2);
    const out = `/**
 * UMAIBOZ FOODS LLP — Two Worlds, One Crunch
 * Exported from Umaiboz Admin Console
 */
window.UMAIBOZ_DATA = ${payload};

(function () {
  try {
    var raw = localStorage.getItem("umaiboz_cms_overrides_v1");
    if (!raw) return;
    var ov = JSON.parse(raw);
    if (ov.company) Object.assign(window.UMAIBOZ_DATA.company, ov.company);
    if (ov.worlds) Object.assign(window.UMAIBOZ_DATA.worlds, ov.worlds);
    if (Array.isArray(ov.flyers) && ov.flyers.length) window.UMAIBOZ_DATA.flyers = ov.flyers;
    if (Array.isArray(ov.storyCards) && ov.storyCards.length) window.UMAIBOZ_DATA.storyCards = ov.storyCards;
    if (Array.isArray(ov.products) && ov.products.length) window.UMAIBOZ_DATA.products = ov.products;
  } catch (e) {}
})();
`;
    downloadFile("data.js", out, "application/javascript;charset=utf-8");
    showToast("Downloaded js/data.js for GitHub publishing.");
  }

  function exportLeadsCsv() {
    if (!state.leads.length) {
      showToast("No dealer leads to export.");
      return;
    }
    const headers = ["Date", "Name", "Business", "Phone", "City", "Brand", "Role", "Status", "Notes"];
    const rows = state.leads.map((l) =>
      [l.createdAt, l.name, l.firm, l.phone, l.city, l.brand, l.type, l.status, l.notes || ""]
        .map((v) => `"${String(v || "").replace(/"/g, '""')}"`)
        .join(",")
    );
    downloadFile("umaiboz-dealer-enquiries.csv", [headers.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    showToast("Exported dealer enquiries CSV.");
  }

  /* ---------------- EVENT WIRING ---------------- */
  function bindEvents() {
    el.adminNav.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (btn) switchTab(btn.dataset.tab);
    });

    document.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump-tab]");
      if (jump) switchTab(jump.dataset.jumpTab);

      const editProd = e.target.closest("[data-edit-prod]");
      if (editProd) openProductModal(editProd.dataset.editProd);

      const delProd = e.target.closest("[data-del-prod]");
      if (delProd) {
        const id = delProd.dataset.delProd;
        if (state.cms.products.length <= 1) {
          showToast("Keep at least 1 product.");
          return;
        }
        state.cms.products = state.cms.products.filter((p) => p.id !== id);
        persistCms("Product removed.");
      }

      const editFlyer = e.target.closest("[data-edit-flyer]");
      if (editFlyer) openFlyerModal(Number(editFlyer.dataset.editFlyer));

      const delFlyer = e.target.closest("[data-del-flyer]");
      if (delFlyer) {
        if (state.cms.flyers.length <= 1) {
          showToast("Keep at least 1 seasonal flyer.");
          return;
        }
        state.cms.flyers.splice(Number(delFlyer.dataset.delFlyer), 1);
        persistCms("Flyer removed.");
      }

      const delLead = e.target.closest("[data-del-lead]");
      if (delLead) {
        state.leads.splice(Number(delLead.dataset.delLead), 1);
        saveLeads();
        renderOverview();
        renderLeads();
        showToast("Lead deleted.");
      }
    });

    el.adminProdFilters.addEventListener("click", (e) => {
      const pill = e.target.closest("[data-brand]");
      if (!pill) return;
      state.prodBrandFilter = pill.dataset.brand;
      el.adminProdFilters.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.brand === state.prodBrandFilter);
      });
      renderProducts();
    });

    el.adminProdSearch.addEventListener("input", () => {
      state.prodSearch = el.adminProdSearch.value;
      renderProducts();
    });

    el.adminWorldsGrid.addEventListener("submit", (e) => {
      const form = e.target.closest("[data-world-form]");
      if (!form) return;
      e.preventDefault();
      const key = form.dataset.worldForm;
      const fd = new FormData(form);
      state.cms.worlds[key].badge = String(fd.get("badge")).trim();
      state.cms.worlds[key].headline = String(fd.get("headline")).trim();
      state.cms.worlds[key].description = String(fd.get("description")).trim();
      state.cms.worlds[key].defaultPackId = String(fd.get("defaultPackId"));
      persistCms(`${state.cms.worlds[key].label} world updated.`);
    });

    el.adminStoryGrid.addEventListener("submit", (e) => {
      const form = e.target.closest("[data-story-form]");
      if (!form) return;
      e.preventDefault();
      const idx = Number(form.dataset.storyForm);
      const fd = new FormData(form);
      state.cms.storyCards[idx].title = String(fd.get("title")).trim();
      state.cms.storyCards[idx].summary = String(fd.get("summary")).trim();
      state.cms.storyCards[idx].detail = String(fd.get("detail")).trim();
      persistCms(`Story step ${state.cms.storyCards[idx].step} updated.`);
    });

    el.adminLeadsList.addEventListener("change", (e) => {
      const sel = e.target.closest("[data-lead-status]");
      if (!sel) return;
      state.leads[Number(sel.dataset.leadStatus)].status = sel.value;
      saveLeads();
      renderOverview();
      showToast("Lead status updated.");
    });

    document.getElementById("companySettingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.cms.company.phoneDisplay = document.getElementById("cfgPhoneDisplay").value.trim();
      state.cms.company.phoneDigits = document.getElementById("cfgPhoneDigits").value.trim();
      state.cms.company.email = document.getElementById("cfgEmail").value.trim();
      state.cms.company.address = document.getElementById("cfgAddress").value.trim();
      const instaUrl = document.getElementById("cfgInsta").value.trim();
      const fbUrl = document.getElementById("cfgFb").value.trim();
      state.cms.company.socials = [
        { label: "Instagram", href: instaUrl || "#contact", note: instaUrl ? "@umaibozfoods" : "[Add URL]" },
        { label: "Facebook", href: fbUrl || "#contact", note: fbUrl && fbUrl !== "#contact" ? "Facebook Page" : "[Coming Soon]" },
      ];
      persistCms("Company settings saved.");
    });

    document.getElementById("securitySettingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("newAdminUser").value.trim();
      const p = document.getElementById("newAdminPass").value;
      if (!u || p.length < 6) {
        showToast("Username and 6+ char password required.");
        return;
      }
      localStorage.setItem(AUTH_HASH_KEY, sha256Hex(`${u}::${p}`));
      e.target.reset();
      showToast("Admin login updated on this browser.");
    });

    document.getElementById("addProductBtn").addEventListener("click", () => openProductModal(null));
    document.getElementById("addFlyerBtn").addEventListener("click", () => openFlyerModal(null));
    document.getElementById("addManualLeadBtn").addEventListener("click", openManualLeadModal);
    document.getElementById("quickSaveBtn").addEventListener("click", () => persistCms("Saved browser preview."));
    document.getElementById("exportDataJsBtn").addEventListener("click", exportDataJs);
    document.getElementById("exportLeadsCsvBtn").addEventListener("click", exportLeadsCsv);
    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      downloadFile("umaiboz-backup.json", JSON.stringify(state.cms, null, 2), "application/json");
      showToast("Exported JSON backup.");
    });

    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed.products && parsed.flyers && parsed.company) {
            state.cms = parsed;
            persistCms("Backup imported and saved.");
          } else {
            showToast("Invalid backup JSON structure.");
          }
        } catch (_) {
          showToast("Could not parse JSON file.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetDefaultBtn").addEventListener("click", () => {
      localStorage.removeItem(OVERRIDE_KEY);
      updateSaveBadge();
      showToast("Browser overrides cleared. Reloading default data...");
      setTimeout(() => window.location.reload(), 650);
    });

    el.closeEditorBtn.addEventListener("click", closeEditor);
    el.editorModal.addEventListener("click", (e) => {
      if (e.target === el.editorModal) closeEditor();
    });
  }

  initAuth();
  bindEvents();
})();
