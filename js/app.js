(() => {
  const { flavours, brand } = window.POFAK_DATA;
  const activeFlavours = flavours.filter((f) => !f.comingSoon);

  const HOTSPOTS = [
    {
      label: "HOTSPOT 01 • BAKED CRAFT",
      title: "Baked, Not Fried (مخبوز)",
      body: "Every Pofak Dubai pack is precision oven-baked rather than deep-fried, delivering an airy, crisp texture without heavy oil.",
      poster: "assets/posters/01-cheese-ball.jpg",
    },
    {
      label: "HOTSPOT 02 • 6-FLAVOUR SERIES",
      title: "Dubai-Style Global Seasonings",
      body: "From classic Cheese Ball and Sweet Corn Balls to Korien Spicy Flame Edition, Tomato Sizzling, and Bold Tamarind.",
      poster: "assets/posters/02-korien-spicy.jpg",
    },
    {
      label: "HOTSPOT 03 • 100% VEGETARIAN",
      title: "Quality Seal by Umaiboz Foods LLP",
      body: "Crafted strictly with 100% Vegetarian ingredients and sealed in metallic pouches to preserve crunch from factory to shelf.",
      poster: "assets/posters/03-sweet-corn-balls.jpg",
    },
  ];

  const TESTIMONIALS = [
    {
      quote:
        "At Umaiboz Foods LLP, we treat our distributors and retail partners as family. Our mission with Pofak Dubai is simple — deliver unmatched baked crunch, bold flavours, and unstoppable shelf appeal.",
      author: "Umaiboz Foods LLP",
      role: "Makers of Pofak Dubai • Partner Desk: +91 7012 966 955",
    },
    {
      quote:
        "From Korien Spicy Flame Edition to Golden Cheese Ball and Tangy Tamarind, every Pofak Dubai pouch is baked light and packed with high-rotation flavours customers come back for.",
      author: "Pofak Dubai Brand Team",
      role: "100% Vegetarian • Baked, Not Fried • Premium Quality",
    },
  ];

  const TILTED_THEMES = [
    { bg: "#22090f", text: "#ffcc00" },
    { bg: "#ffcc00", text: "#1a1513" },
    { bg: "#7e0b1d", text: "#ffffff" },
  ];

  const state = {
    heroIndex: 0,
    hotspotIndex: 0,
    testimonialIndex: 0,
    filter: "all",
    search: "",
    modalFlavourId: null,
    modalView: "pack",
    basket: loadBasket(),
  };

  let heroTimer = null;

  const el = {
    heroSlideBg: document.getElementById("heroSlideBg"),
    clawHeldPackImg: document.getElementById("clawHeldPackImg"),
    heroFlavourTag: document.getElementById("heroFlavourTag"),
    heroTitle: document.getElementById("heroTitle"),
    heroTagline: document.getElementById("heroTagline"),
    heroDesc: document.getElementById("heroDesc"),
    heroPackImg: document.getElementById("heroPackImg"),
    heroCounter: document.getElementById("heroCounter"),
    heroQuickTabs: document.getElementById("heroQuickTabs"),
    heroPrevBtn: document.getElementById("heroPrevBtn"),
    heroNextBtn: document.getElementById("heroNextBtn"),
    heroPosterBtn: document.getElementById("heroPosterBtn"),

    tickerTrack: document.getElementById("tickerTrack"),
    hotspotShowcaseImg: document.getElementById("hotspotShowcaseImg"),
    hotspotCardLabel: document.getElementById("hotspotCardLabel"),
    hotspotCardTitle: document.getElementById("hotspotCardTitle"),
    hotspotCardBody: document.getElementById("hotspotCardBody"),
    hotspotDots: document.querySelectorAll(".hotspot-dot"),

    tiltedCardsTrack: document.getElementById("tiltedCardsTrack"),
    filterPills: document.querySelectorAll(".filter-pill"),
    searchInput: document.getElementById("flavourSearchInput"),
    openSearchBtn: document.getElementById("openSearchBtn"),
    productsGrid: document.getElementById("productsGrid"),

    slidingTextTrack: document.getElementById("slidingTextTrack"),
    craftPreviewImg: document.getElementById("craftPreviewImg"),
    craftStepPills: document.querySelectorAll(".craft-step-pill"),
    explorePostersBtn: document.getElementById("explorePostersBtn"),

    testimonialQuote: document.getElementById("testimonialQuote"),
    testimonialAuthor: document.getElementById("testimonialAuthor"),
    testimonialRole: document.getElementById("testimonialRole"),
    testiPrevBtn: document.getElementById("testiPrevBtn"),
    testiNextBtn: document.getElementById("testiNextBtn"),

    crispyGrid: document.getElementById("crispyGrid"),

    partnerFlavourChecks: document.getElementById("partnerFlavourChecks"),
    partnerForm: document.getElementById("partnerForm"),
    formFeedback: document.getElementById("formFeedback"),

    flavourModal: document.getElementById("flavourModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalImage: document.getElementById("modalImage"),
    modalBadge: document.getElementById("modalBadge"),
    modalArabic: document.getElementById("modalArabic"),
    modalTitle: document.getElementById("modalTitle"),
    modalTagline: document.getElementById("modalTagline"),
    modalDesc: document.getElementById("modalDesc"),
    modalFormat: document.getElementById("modalFormat"),
    modalAddBasketBtn: document.getElementById("modalAddBasketBtn"),
    modalPartnerJumpBtn: document.getElementById("modalPartnerJumpBtn"),
    viewTabs: document.querySelectorAll(".view-tab"),

    advisoryModal: document.getElementById("advisoryModal"),
    openAdvisoryBtn: document.getElementById("openAdvisoryBtn"),
    closeAdvisoryBtn: document.getElementById("closeAdvisoryBtn"),

    basketDrawer: document.getElementById("basketDrawer"),
    openBasketBtn: document.getElementById("openBasketBtn"),
    closeBasketBtn: document.getElementById("closeBasketBtn"),
    basketCount: document.getElementById("basketCount"),
    basketItems: document.getElementById("basketItems"),
    proceedPartnerFormBtn: document.getElementById("proceedPartnerFormBtn"),

    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),
  };

  function loadBasket() {
    try {
      const saved = JSON.parse(localStorage.getItem("pofak_partner_basket") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveBasket() {
    try {
      localStorage.setItem("pofak_partner_basket", JSON.stringify(state.basket));
    } catch {
      // Ignore storage errors
    }
  }

  function toggleBasketItem(id) {
    state.basket = state.basket.includes(id)
      ? state.basket.filter((x) => x !== id)
      : [...state.basket, id];
    saveBasket();
    syncBasketUI();
  }

  /* ---------------- 1. HERO SLIDESHOW ---------------- */
  function initHero() {
    el.heroQuickTabs.innerHTML = activeFlavours
      .map(
        (f, i) =>
          `<button type="button" class="hero-quick-tab ${i === 0 ? "active" : ""}" data-hero-idx="${i}">${f.shortLabel}</button>`
      )
      .join("");

    el.heroQuickTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hero-idx]");
      if (!btn) return;
      setHeroSlide(Number(btn.dataset.heroIdx));
      startHeroTimer();
    });

    el.heroPrevBtn.addEventListener("click", () => {
      setHeroSlide((state.heroIndex - 1 + activeFlavours.length) % activeFlavours.length);
      startHeroTimer();
    });

    el.heroNextBtn.addEventListener("click", () => {
      setHeroSlide((state.heroIndex + 1) % activeFlavours.length);
      startHeroTimer();
    });

    el.heroPosterBtn.addEventListener("click", () => {
      openModal(activeFlavours[state.heroIndex].id, "poster");
    });

    setHeroSlide(0);
    startHeroTimer();
  }

  function setHeroSlide(idx) {
    state.heroIndex = idx;
    const item = activeFlavours[idx];

    el.heroFlavourTag.textContent = `${item.flavourLabel} • BAKED, NOT FRIED`;
    el.heroTitle.textContent = item.name.toUpperCase();
    el.heroTagline.textContent = item.tagline.replace(/\|/g, "•");
    el.heroDesc.textContent = item.description;
    el.heroCounter.textContent = `${idx + 1} of ${activeFlavours.length}`;

    el.heroPackImg.style.opacity = "0.35";
    setTimeout(() => {
      el.heroPackImg.src = item.packImage;
      el.heroPackImg.alt = `Pofak Dubai ${item.name}`;
      el.heroPackImg.style.opacity = "1";
    }, 100);

    document.querySelectorAll(".hero-quick-tab").forEach((b, i) => {
      b.classList.toggle("active", i === idx);
    });
  }

  function initClawPackCycle() {
    if (!el.clawHeldPackImg) return;
    let clawIdx = 0;
    setInterval(() => {
      clawIdx = (clawIdx + 1) % activeFlavours.length;
      el.clawHeldPackImg.src = activeFlavours[clawIdx].packImage;
      el.clawHeldPackImg.alt = `Pofak Dubai ${activeFlavours[clawIdx].name}`;
    }, 5400);
  }

  function startHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      setHeroSlide((state.heroIndex + 1) % activeFlavours.length);
    }, 5500);
  }

  /* ---------------- 2. YELLOW TICKER MARQUEE ---------------- */
  function renderTickerMarquee() {
    const items = [
      { title: "POFAK DUBAI", badge: "بوفاك" },
      { title: "BAKED, NOT FRIED", badge: "مخبوز" },
      { title: "100% VEGETARIAN", badge: "VEG" },
      { title: "UMAIBOZ FOODS LLP", badge: "PARTNER" },
      { title: "CHEESE BALL • KORIEN SPICY", badge: "6 FLAVOURS" },
      { title: "SWEET CORN • TOMATO • TAMARIND", badge: "DUBAI STYLE" },
    ];
    const html = items
      .map(
        (it) =>
          `<div class="marquee-item"><span>${it.title}</span><span class="marquee-badge">${it.badge}</span></div>`
      )
      .join("");
    el.tickerTrack.innerHTML = html + html;
  }

  /* ---------------- 3. INTERACTIVE HOTSPOTS ---------------- */
  function setHotspot(idx) {
    state.hotspotIndex = idx;
    const h = HOTSPOTS[idx];
    el.hotspotCardLabel.textContent = h.label;
    el.hotspotCardTitle.textContent = h.title;
    el.hotspotCardBody.textContent = h.body;
    el.hotspotShowcaseImg.src = h.poster;
    el.hotspotDots.forEach((dot, i) => dot.classList.toggle("active", i === idx));
  }

  /* ---------------- 4. TILTED COLOR CARDS (#cards) ---------------- */
  function renderTiltedCards() {
    const cards = [
      {
        id: "all",
        name: "Shop All",
        front: "assets/packs/01-cheese-ball-pack.jpg",
        back: "assets/posters/01-cheese-ball.jpg",
        theme: TILTED_THEMES[0],
      },
      ...activeFlavours.map((f, i) => ({
        id: f.id,
        name: f.name,
        front: f.packImage,
        back: f.posterImage,
        theme: TILTED_THEMES[(i + 1) % TILTED_THEMES.length],
      })),
    ];

    el.tiltedCardsTrack.innerHTML = cards
      .map(
        (c) => `
        <button type="button" class="tilted-card" style="background-color:${c.theme.bg}" data-tilted-id="${c.id}">
          <div class="back-image">
            <img src="${c.back}" alt="${c.name} Poster" loading="lazy" />
          </div>
          <div class="front-image">
            <img src="${c.front}" alt="${c.name} Pack" loading="lazy" />
          </div>
          <div class="tilted-card-label" style="color:${c.theme.text}">
            <span>${c.name}</span>
            <span>&rarr;</span>
          </div>
        </button>
      `
      )
      .join("");
  }

  /* ---------------- 5. SHOP ALL FILTER GRID ---------------- */
  function renderProductsGrid() {
    const q = state.search.trim().toLowerCase();
    const list = flavours.filter((f) => {
      const okFilter =
        state.filter === "all" || f.category === state.filter || f.tags.includes(state.filter);
      const okQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.tagline.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q);
      return okFilter && okQuery;
    });

    if (!list.length) {
      el.productsGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:30px;">No flavours match your search.</p>`;
      return;
    }

    el.productsGrid.innerHTML = list
      .map((item) => {
        const inBasket = state.basket.includes(item.id);
        if (item.comingSoon) {
          return `
            <article class="shop-card">
              <div class="shop-card-img-wrap" style="background:${item.cardTint}">
                <span class="shop-badge">${item.flavourLabel}</span>
                <span class="shop-veg">100% VEG</span>
                <div class="teaser-card-box">
                  <div>
                    <strong>5</strong>
                    <span>FLAVOUR 5 OF 6<br />LAUNCHING SOON</span>
                  </div>
                </div>
              </div>
              <h3>${item.name}</h3>
              <div class="shop-card-sub">${item.tagline}</div>
              <p>${item.description}</p>
              <div class="shop-card-actions">
                <a href="#contact-us" class="btn-small" style="text-align:center;">Reserve Stock</a>
              </div>
            </article>
          `;
        }

        return `
          <article class="shop-card">
            <div class="shop-card-img-wrap" style="background:${item.cardTint}">
              <span class="shop-badge">${item.flavourLabel}</span>
              <span class="shop-veg">100% VEG &bull; BAKED</span>
              <img src="${item.packImage}" alt="Pofak Dubai ${item.name}" loading="lazy" />
            </div>
            <h3>${item.name}</h3>
            <div class="shop-card-sub">${item.tagline}</div>
            <p>${item.description}</p>
            <div class="shop-card-actions">
              <button type="button" class="btn-small" data-open-modal="${item.id}">View Poster</button>
              <button type="button" class="btn-small ${inBasket ? "btn-small-added" : "btn-small-fill"}" data-toggle-basket="${item.id}">
                ${inBasket ? "✓ Added" : "+ Basket"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------------- 6. SLIDING TEXT STRIP ---------------- */
  function renderSlidingText() {
    const attributes = [
      { icon: "01", text: "Bold<br/>seasonings" },
      { icon: "02", text: "Baked,<br/>not fried" },
      { icon: "03", text: "Strong<br/>crunch" },
      { icon: "04", text: "100%<br/>vegetarian" },
      { icon: "05", text: "Premium<br/>quality" },
      { icon: "06", text: "Dubai<br/>style" },
    ];
    const html = attributes
      .map(
        (a) => `
        <div class="sliding-item-chip">
          <span class="sliding-icon">${a.icon}</span>
          <strong>${a.text}</strong>
        </div>
      `
      )
      .join("");
    el.slidingTextTrack.innerHTML = html + html;
  }

  /* ---------------- 7. TESTIMONIALS ---------------- */
  function renderTestimonial() {
    const t = TESTIMONIALS[state.testimonialIndex];
    el.testimonialQuote.textContent = t.quote;
    el.testimonialAuthor.textContent = t.author;
    el.testimonialRole.textContent = t.role;
  }

  /* ---------------- 8. CRISPY STORIES GALLERY ---------------- */
  function renderCrispyStories() {
    el.crispyGrid.innerHTML = activeFlavours
      .map(
        (f) => `
        <article class="crispy-card">
          <div class="crispy-img-wrap">
            <span class="article-tag">${f.flavourLabel}</span>
            <img src="${f.posterImage}" alt="${f.name} Poster" loading="lazy" />
          </div>
          <div class="crispy-body">
            <div class="crispy-meta">${f.categoryLabel} &bull; Baked Not Fried</div>
            <h3>${f.name} — ${f.tagline}</h3>
            <button type="button" class="crispy-link" data-open-poster="${f.id}">View Poster &rarr;</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ---------------- MODAL & DRAWER ---------------- */
  function openModal(id, view = "pack") {
    const item = activeFlavours.find((f) => f.id === id);
    if (!item) return;

    state.modalFlavourId = id;
    state.modalView = view;

    el.modalBadge.textContent = item.flavourLabel;
    el.modalArabic.textContent = item.arabicSub;
    el.modalTitle.textContent = item.name;
    el.modalTagline.textContent = item.tagline;
    el.modalDesc.textContent = item.description;
    el.modalFormat.textContent = item.categoryLabel;

    updateModalImage();
    updateModalBtn();

    el.flavourModal.hidden = false;
    el.flavourModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function updateModalImage() {
    const item = activeFlavours.find((f) => f.id === state.modalFlavourId);
    if (!item) return;
    el.modalImage.src = state.modalView === "poster" ? item.posterImage : item.packImage;
    el.modalImage.alt = `${item.name} ${state.modalView}`;
    el.viewTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === state.modalView));
  }

  function updateModalBtn() {
    if (!state.modalFlavourId) return;
    const inBasket = state.basket.includes(state.modalFlavourId);
    el.modalAddBasketBtn.querySelector("span").textContent = inBasket
      ? "✓ Added to Basket (Remove)"
      : "+ Add to Partner Basket";
  }

  function closeModal() {
    el.flavourModal.hidden = true;
    el.flavourModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function syncBasketUI() {
    el.basketCount.textContent = String(state.basket.length);

    if (!state.basket.length) {
      el.basketItems.innerHTML = `<p style="text-align:center;color:var(--ink-soft);padding:24px 0;">Your Partner Basket is empty. Add flavours from the lineup.</p>`;
    } else {
      el.basketItems.innerHTML = state.basket
        .map((id) => {
          const item = activeFlavours.find((f) => f.id === id);
          if (!item) return "";
          return `
            <div class="basket-item">
              <img src="${item.packImage}" alt="${item.name}" />
              <div class="basket-item-info">
                <strong>${item.name}</strong>
                <span>${item.flavourLabel}</span>
              </div>
              <button type="button" class="remove-btn" data-remove-basket="${item.id}">&times;</button>
            </div>
          `;
        })
        .join("");
    }

    el.partnerFlavourChecks.innerHTML = activeFlavours
      .map(
        (f) => `
        <label class="check-chip">
          <input type="checkbox" value="${f.id}" ${state.basket.includes(f.id) ? "checked" : ""} />
          <span>${f.name}</span>
        </label>
      `
      )
      .join("");

    renderProductsGrid();
    updateModalBtn();
  }

  function handlePartnerSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("partnerName").value.trim();
    const business = document.getElementById("businessName").value.trim();
    const phone = document.getElementById("partnerPhone").value.trim();
    const city = document.getElementById("partnerCity").value.trim();
    const type = document.getElementById("partnerType").value;

    if (!name || !business || !phone || !city) {
      el.formFeedback.hidden = false;
      el.formFeedback.className = "form-feedback error";
      el.formFeedback.textContent = "Please fill in your name, firm/store name, mobile, and city.";
      return;
    }

    const selectedIds = Array.from(
      el.partnerFlavourChecks.querySelectorAll('input[type="checkbox"]:checked')
    ).map((c) => c.value);

    const selectedNames = selectedIds
      .map((id) => activeFlavours.find((f) => f.id === id)?.name)
      .filter(Boolean);

    const flavourText = selectedNames.length ? selectedNames.join(", ") : "Full 6-Flavour Range";
    const msg = [
      "Hello Umaiboz Foods LLP (Pofak Dubai Partner Desk),",
      `Name: ${name}`,
      `Firm/Store: ${business}`,
      `Phone: ${phone}`,
      `City/State: ${city}`,
      `Partnership: ${type}`,
      `Flavours: ${flavourText}`,
    ].join("\n");

    const waUrl = `https://wa.me/${brand.phoneDigits}?text=${encodeURIComponent(msg)}`;
    el.formFeedback.hidden = false;
    el.formFeedback.className = "form-feedback";
    el.formFeedback.innerHTML = `Inquiry ready! <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:800;">Open WhatsApp (+91 7012 966 955) &rarr;</a>`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  function bindEvents() {
    el.hotspotDots.forEach((dot) => {
      dot.addEventListener("click", () => setHotspot(Number(dot.dataset.hotspot)));
    });

    el.tiltedCardsTrack.addEventListener("click", (e) => {
      const card = e.target.closest("[data-tilted-id]");
      if (!card) return;
      const id = card.dataset.tiltedId;
      if (id === "all") {
        document.getElementById("shop-grid").scrollIntoView({ behavior: "smooth" });
      } else {
        openModal(id, "pack");
      }
    });

    el.filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        el.filterPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        state.filter = pill.dataset.filter;
        renderProductsGrid();
      });
    });

    el.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProductsGrid();
    });

    el.openSearchBtn.addEventListener("click", () => {
      document.getElementById("shop-grid").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => el.searchInput.focus(), 400);
    });

    el.productsGrid.addEventListener("click", (e) => {
      const modalBtn = e.target.closest("[data-open-modal]");
      if (modalBtn) return openModal(modalBtn.dataset.openModal, "pack");
      const basketBtn = e.target.closest("[data-toggle-basket]");
      if (basketBtn) return toggleBasketItem(basketBtn.dataset.toggleBasket);
    });

    el.craftStepPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        el.craftStepPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        el.craftPreviewImg.src = `assets/posters/${pill.dataset.craftPoster}.jpg`;
      });
    });

    el.explorePostersBtn.addEventListener("click", () => {
      openModal(activeFlavours[0].id, "poster");
    });

    el.testiPrevBtn.addEventListener("click", () => {
      state.testimonialIndex = (state.testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      renderTestimonial();
    });

    el.testiNextBtn.addEventListener("click", () => {
      state.testimonialIndex = (state.testimonialIndex + 1) % TESTIMONIALS.length;
      renderTestimonial();
    });

    el.crispyGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-poster]");
      if (btn) openModal(btn.dataset.openPoster, "poster");
    });

    el.viewTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.modalView = tab.dataset.view;
        updateModalImage();
      });
    });

    el.modalAddBasketBtn.addEventListener("click", () => {
      if (state.modalFlavourId) toggleBasketItem(state.modalFlavourId);
    });

    el.modalPartnerJumpBtn.addEventListener("click", closeModal);
    el.closeModalBtn.addEventListener("click", closeModal);
    el.flavourModal.addEventListener("click", (e) => {
      if (e.target === el.flavourModal) closeModal();
    });

    el.openAdvisoryBtn.addEventListener("click", () => {
      el.advisoryModal.hidden = false;
      el.advisoryModal.setAttribute("aria-hidden", "false");
    });

    el.closeAdvisoryBtn.addEventListener("click", () => {
      el.advisoryModal.hidden = true;
      el.advisoryModal.setAttribute("aria-hidden", "true");
    });

    el.advisoryModal.addEventListener("click", (e) => {
      if (e.target === el.advisoryModal) {
        el.advisoryModal.hidden = true;
        el.advisoryModal.setAttribute("aria-hidden", "true");
      }
    });

    el.openBasketBtn.addEventListener("click", () => {
      el.basketDrawer.hidden = false;
      el.basketDrawer.setAttribute("aria-hidden", "false");
    });

    el.closeBasketBtn.addEventListener("click", () => {
      el.basketDrawer.hidden = true;
      el.basketDrawer.setAttribute("aria-hidden", "true");
    });

    el.proceedPartnerFormBtn.addEventListener("click", () => {
      el.basketDrawer.hidden = true;
      el.basketDrawer.setAttribute("aria-hidden", "true");
    });

    el.basketDrawer.addEventListener("click", (e) => {
      if (e.target === el.basketDrawer) {
        el.basketDrawer.hidden = true;
        el.basketDrawer.setAttribute("aria-hidden", "true");
      }
    });

    el.basketItems.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-basket]");
      if (btn) toggleBasketItem(btn.dataset.removeBasket);
    });

    el.partnerFlavourChecks.addEventListener("change", (e) => {
      const cb = e.target.closest('input[type="checkbox"]');
      if (cb) toggleBasketItem(cb.value);
    });

    el.partnerForm.addEventListener("submit", handlePartnerSubmit);

    el.mobileMenuBtn.addEventListener("click", () => {
      const open = el.mobileNav.hidden;
      el.mobileNav.hidden = !open;
      el.mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });

    el.mobileNav.addEventListener("click", (e) => {
      if (e.target.matches("a")) {
        el.mobileNav.hidden = true;
        el.mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        el.advisoryModal.hidden = true;
        el.basketDrawer.hidden = true;
      }
    });
  }

  function init() {
    document.getElementById("currentYear").textContent = String(new Date().getFullYear());
    initHero();
    initClawPackCycle();
    renderTickerMarquee();
    setHotspot(0);
    renderTiltedCards();
    renderSlidingText();
    renderTestimonial();
    renderCrispyStories();
    syncBasketUI();
    bindEvents();
  }

  init();
})();
