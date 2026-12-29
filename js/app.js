(() => {
  const { company, logos, worlds, flyers, storyCards, products } = window.UMAIBOZ_DATA;

  const state = {
    flyerIndex: 0,
    activeWorld: "imbo",
    activeWorldPackId: worlds.imbo.defaultPackId,
    activeMood: "spicy",
    catFilter: "all",
  };

  let flyerTimer = null;
  let nyCountdownTimer = null;
  const festiveMode = detectFestiveMode();

  function detectFestiveMode() {
    const preview = new URLSearchParams(window.location.search).get("preview");
    if (preview === "christmas" || preview === "newyear" || preview === "midnight") {
      return preview;
    }
    const now = new Date();
    const m = now.getMonth();
    const d = now.getDate();
    if (m === 11 && d <= 25) return "christmas";
    if ((m === 11 && d >= 26) || (m === 0 && d <= 2)) {
      return now >= new Date(2027, 0, 1, 0, 0, 0) ? "midnight" : "newyear";
    }
    return null;
  }

  const el = {
    flyerShell: document.getElementById("flyerShell"),
    flyerSlides: document.getElementById("flyerSlides"),
    flyerDots: document.getElementById("flyerDots"),
    flyerPrevBtn: document.getElementById("flyerPrevBtn"),
    flyerNextBtn: document.getElementById("flyerNextBtn"),

    worldToggleBtns: document.querySelectorAll("[data-world]"),
    worldStage: document.getElementById("worldStage"),
    worldLogoImg: document.getElementById("worldLogoImg"),
    worldBadgeText: document.getElementById("worldBadgeText"),
    worldLaunchPill: document.getElementById("worldLaunchPill"),
    worldHeadline: document.getElementById("worldHeadline"),
    worldDesc: document.getElementById("worldDesc"),
    worldPackPills: document.getElementById("worldPackPills"),
    worldCtaBtn: document.getElementById("worldCtaBtn"),
    world3dStage: document.getElementById("world3dStage"),
    stageGlow: document.getElementById("stageGlow"),
    stageTiltWrap: document.getElementById("stageTiltWrap"),
    stagePacketShell: document.getElementById("stagePacketShell"),
    worldPackImg: document.getElementById("worldPackImg"),
    stageComingSoon: document.getElementById("stageComingSoon"),

    flavourNamesTrack: document.getElementById("flavourNamesTrack"),
    storyCollageFrames: document.getElementById("storyCollageFrames"),
    storyCardsGrid: document.getElementById("storyCardsGrid"),
    clawHeldPackImg: document.getElementById("clawHeldPackImg"),
    clawSoonTag: document.getElementById("clawSoonTag"),
    tiltedScrollRow: document.getElementById("tiltedScrollRow"),
    tiltedPrevBtn: document.getElementById("tiltedPrevBtn"),
    tiltedNextBtn: document.getElementById("tiltedNextBtn"),

    moodPills: document.getElementById("moodPills"),
    moodResultsGrid: document.getElementById("moodResultsGrid"),
    whyIconTrack: document.getElementById("whyIconTrack"),

    catFilterBtns: document.querySelectorAll("[data-cat]"),
    catalogueGrid: document.getElementById("catalogueGrid"),

    dealerForm: document.getElementById("dealerForm"),
    dealerFeedback: document.getElementById("dealerFeedback"),
    footerSocials: document.getElementById("footerSocials"),

    productModal: document.getElementById("productModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalMediaBg: document.getElementById("modalMediaBg"),
    modalImg: document.getElementById("modalImg"),
    modalBrandPill: document.getElementById("modalBrandPill"),
    modalTitle: document.getElementById("modalTitle"),
    modalTagline: document.getElementById("modalTagline"),
    modalDesc: document.getElementById("modalDesc"),
    modalBrand: document.getElementById("modalBrand"),
    modalCategory: document.getElementById("modalCategory"),
    modalDealerBtn: document.getElementById("modalDealerBtn"),

    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),
  };

  /* ---------------- 2. HERO SEASONAL FLYER SLIDER (+ FESTIVE FIRST SLIDE) ---------------- */
  function buildChristmasSlideHtml() {
    const snow = Array.from({ length: 20 })
      .map((_, i) => {
        const left = (i * 5 + (i % 3) * 2) % 98;
        const dur = (5 + (i % 5) * 1.1).toFixed(1);
        const delay = ((i % 7) * -0.8).toFixed(1);
        return `<span class="snowflake" style="left:${left}%;animation-duration:${dur}s;animation-delay:${delay}s"></span>`;
      })
      .join("");

    const confettiPieces = Array.from({ length: 14 })
      .map((_, i) => {
        const angle = (i / 14) * Math.PI * 2;
        const dist = 85 + (i % 3) * 35;
        const bx = `${Math.round(Math.cos(angle) * dist)}px`;
        const by = `${Math.round(Math.sin(angle) * dist - 60)}px`;
        const br = `${i * 35}deg`;
        const colors = ["#facc15", "#ef4444", "#22c55e", "#fde047"];
        return `<span class="burst-piece" style="background:${colors[i % colors.length]};--bx:${bx};--by:${by};--br:${br}"></span>`;
      })
      .join("");

    return `
      <div class="festive-slide festive-xmas" id="festiveXmasSlide">
        <div class="snow-layer" aria-hidden="true">${snow}</div>
        <div class="festive-inner">
          <div class="festive-copy">
            <div class="festive-brand-row">
              <img src="${logos.umaiboz}" alt="UMAIBOZ FOODS LLP" />
              <span class="festive-pill">SEASON’S GREETINGS</span>
            </div>
            <h2 class="festive-heading" id="xmasTitle">A Festive Crunch Awaits!</h2>
            <p class="festive-sub" id="xmasSub">
              Celebrate the season with crispy Imbo &amp; baked POFAK Dubai snacks from Umaiboz.
            </p>
            <div class="xmas-greeting">
              <a href="#catalogue" class="btn-pill flyer-cta-btn">Explore Festive Snacks &rarr;</a>
            </div>
          </div>

          <div class="gift-stage" id="giftStage">
            <div class="gift-pop-packs" aria-hidden="true">
              <img src="assets/packs-png/imbo-rings.png" alt="" class="pop-pack pp1" />
              <img src="assets/packs-png/puffka-cheese-ball.png" alt="" class="pop-pack pp2" />
              <img src="assets/packs-png/imbo-pani-puri.png" alt="" class="pop-pack pp3" />
              <img src="assets/packs-png/puffka-tomato-sizzling.png" alt="" class="pop-pack pp4" />
            </div>
            <div class="gift-burst-confetti" aria-hidden="true">${confettiPieces}</div>
            <button type="button" class="gift-box-btn" id="xmasGiftBtn" aria-label="Tap to unwrap the crunch">
              <div class="gift-lid"><div class="gift-bow"></div></div>
              <div class="gift-body"></div>
            </button>
            <span class="gift-tap-label">Tap to unwrap the crunch</span>
          </div>
        </div>
      </div>
    `;
  }

  function buildNewYearFireworksHtml() {
    const centers = [
      { left: "18%", top: "24%" },
      { left: "82%", top: "22%" },
      { left: "26%", top: "74%" },
      { left: "78%", top: "70%" },
    ];
    return centers
      .map((c, ci) => {
        const sparks = Array.from({ length: 10 })
          .map((_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const d = 48 + (i % 2) * 26;
            const fx = `${Math.round(Math.cos(a) * d)}px`;
            const fy = `${Math.round(Math.sin(a) * d)}px`;
            const cls = i % 3 === 0 ? "red" : i % 3 === 1 ? "orange" : "";
            return `<span class="fw-chip ${cls}" style="--fx:${fx};--fy:${fy};animation-delay:${(ci * 0.35).toFixed(2)}s"></span>`;
          })
          .join("");
        return `<div class="fw-cluster" style="left:${c.left};top:${c.top}">${sparks}</div>`;
      })
      .join("");
  }

  function buildNewYearSlideHtml() {
    return `
      <div class="festive-slide festive-ny" id="festiveNySlide">
        <div class="ny-fireworks" id="nyFireworks" aria-hidden="true" hidden>
          ${buildNewYearFireworksHtml()}
        </div>
        <div class="festive-inner">
          <div class="festive-copy">
            <div class="festive-brand-row">
              <img src="${logos.umaiboz}" alt="UMAIBOZ FOODS LLP" />
              <span class="festive-pill" id="nyBadge">COUNTDOWN TO 2027</span>
            </div>
            <h2 class="festive-heading" id="nyTitle">Counting Down to Crunch 2027!</h2>
            <p class="festive-sub" id="nySub">
              Get ready to ring in the New Year with Umaiboz — Imbo &amp; POFAK Dubai snacks.
            </p>
            <div class="ny-countdown" id="nyCountdown">
              <div class="ny-unit"><strong id="nyDays">00</strong><span>Days</span></div>
              <div class="ny-unit"><strong id="nyHours">00</strong><span>Hours</span></div>
              <div class="ny-unit"><strong id="nyMins">00</strong><span>Mins</span></div>
              <div class="ny-unit"><strong id="nySecs">00</strong><span>Secs</span></div>
            </div>
            <a href="#catalogue" class="btn-pill flyer-cta-btn">Explore All Flavours &rarr;</a>
          </div>

          <div class="ny-packs-row">
            <img src="assets/packs-png/puffka-korien-spicy.png" alt="POFAK Dubai Korien Spicy" />
            <img src="assets/packs-png/imbo-yummy-pasta.png" alt="Imbo Yummy Pasta" />
          </div>
        </div>
      </div>
    `;
  }

  function wireFestiveSlide() {
    if (festiveMode === "christmas") {
      const slide = document.getElementById("festiveXmasSlide");
      const stage = document.getElementById("giftStage");
      const btn = document.getElementById("xmasGiftBtn");
      const title = document.getElementById("xmasTitle");
      const sub = document.getElementById("xmasSub");
      if (!btn || !stage || !slide) return;

      btn.addEventListener("click", () => {
        if (stage.classList.contains("is-unwrapped")) return;
        stage.classList.add("is-unwrapped");
        slide.classList.add("is-unwrapped");
        title.textContent = "Merry Christmas from Umaiboz";
        sub.textContent = "Unwrapped joy! Enjoy crisp Imbo & baked POFAK Dubai snacks with everyone.";
        // Pause briefly so the unwrap animation can be enjoyed, then keep rotating automatically
        restartFlyerTimer(el.flyerSlides.children.length, 7000);
      });
    } else if (festiveMode === "newyear" || festiveMode === "midnight") {
      const target = new Date(2027, 0, 1, 0, 0, 0).getTime();
      const fw = document.getElementById("nyFireworks");
      const cd = document.getElementById("nyCountdown");
      const badge = document.getElementById("nyBadge");
      const title = document.getElementById("nyTitle");
      const sub = document.getElementById("nySub");

      function showMidnightCelebration() {
        clearInterval(nyCountdownTimer);
        if (fw) fw.hidden = false;
        if (cd) cd.hidden = true;
        if (badge) badge.textContent = "CELEBRATION 2027";
        if (title) title.textContent = "Happy New Year 2027";
        if (sub) sub.textContent = "Wishing you crisp joy & bold flavours all year long — from Umaiboz Foods LLP!";
      }

      if (festiveMode === "midnight") {
        showMidnightCelebration();
        return;
      }

      function tickCountdown() {
        const diff = target - Date.now();
        if (diff <= 0) {
          showMidnightCelebration();
          return;
        }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        const set = (id, val) => {
          const node = document.getElementById(id);
          if (node) node.textContent = String(val).padStart(2, "0");
        };
        set("nyDays", d);
        set("nyHours", h);
        set("nyMins", m);
        set("nySecs", s);
      }

      tickCountdown();
      nyCountdownTimer = setInterval(tickCountdown, 1000);
    }
  }

  function initFlyerSlider() {
    const showChristmas = festiveMode === "christmas";
    const activeFlyers = flyers.filter((f) => {
      if (f.id === "christmas") return false; // Never show duplicate static Christmas template; festive Christmas only shows until Dec 25
      return true;
    });

    function renderFlyerPack(src, alt, cls) {
      if (!src) return "";
      const isImbo = src.includes("imbo-");
      if (!isImbo) return `<img src="${src}" alt="${alt}" class="${cls}" />`;
      return `
        <div class="flyer-pack-wrap ${cls}-wrap">
          <img src="${src}" alt="${alt}" class="${cls}" />
          <span class="coming-soon-pill"><span class="soon-dot"></span>Coming Soon</span>
        </div>
      `;
    }

    const regularHtml = activeFlyers
      .map((f) => {
        if (f.image) {
          return `
            <div class="flyer-slide image-only">
              <a href="${f.ctaHref || "#catalogue"}">
                <img src="${f.image}" alt="${f.title}" />
              </a>
            </div>
          `;
        }
        if (f.factoryImage) {
          return `
            <div class="flyer-slide" style="background:${f.blockBg}">
              <div class="flyer-copy">
                <span class="flyer-badge" style="background:${f.badgeBg}">${f.season}</span>
                <h2>${f.title}</h2>
                <p>${f.subtitle}</p>
                <a href="${f.ctaHref}" class="btn-pill flyer-cta-btn">${f.ctaText} &rarr;</a>
              </div>
              <div class="flyer-visuals">
                <div class="flyer-factory-frame">
                  <img src="${f.factoryImage}" alt="${f.title}" />
                  <span class="factory-slide-tag">KSIDC &bull; KANNUR</span>
                </div>
              </div>
            </div>
          `;
        }
        return `
          <div class="flyer-slide" style="background:${f.blockBg}">
            <div class="flyer-copy">
              <span class="flyer-badge" style="background:${f.badgeBg}">${f.season}</span>
              <h2>${f.title}</h2>
              <p>${f.subtitle}</p>
              <a href="${f.ctaHref}" class="btn-pill flyer-cta-btn">${f.ctaText} &rarr;</a>
            </div>
            <div class="flyer-visuals">
              ${renderFlyerPack(f.packA, f.title, "flyer-pack-a")}
              ${renderFlyerPack(f.packB, f.season + " Umaiboz snack pack", "flyer-pack-b")}
            </div>
          </div>
        `;
      })
      .join("");

    let festiveHtml = "";
    if (showChristmas) {
      festiveHtml = buildChristmasSlideHtml();
    } else if (festiveMode === "newyear" || festiveMode === "midnight") {
      festiveHtml = buildNewYearSlideHtml();
    }

    el.flyerSlides.innerHTML = festiveHtml + regularHtml;
    const totalSlides = el.flyerSlides.children.length;

    el.flyerDots.innerHTML = Array.from({ length: totalSlides })
      .map(
        (_, i) =>
          `<button type="button" class="slider-dot ${i === 0 ? "active" : ""}" data-flyer-idx="${i}" aria-label="Slide ${i + 1}"></button>`
      )
      .join("");

    el.flyerPrevBtn.addEventListener("click", () => {
      setFlyerSlide((state.flyerIndex - 1 + totalSlides) % totalSlides);
      restartFlyerTimer(totalSlides);
    });

    el.flyerNextBtn.addEventListener("click", () => {
      setFlyerSlide((state.flyerIndex + 1) % totalSlides);
      restartFlyerTimer(totalSlides);
    });

    el.flyerDots.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-flyer-idx]");
      if (!dot) return;
      setFlyerSlide(Number(dot.dataset.flyerIdx));
      restartFlyerTimer(totalSlides);
    });

    el.flyerShell.addEventListener("mouseenter", () => clearInterval(flyerTimer));
    el.flyerShell.addEventListener("mouseleave", () => restartFlyerTimer(totalSlides));

    wireFestiveSlide();
    restartFlyerTimer(totalSlides);
  }

  function setFlyerSlide(idx) {
    state.flyerIndex = idx;
    el.flyerSlides.style.transform = `translateX(-${idx * 100}%)`;
    el.flyerDots.querySelectorAll(".slider-dot").forEach((d, i) => {
      d.classList.toggle("active", i === idx);
    });
  }

  function restartFlyerTimer(totalSlides = el.flyerSlides.children.length, delayMs = 4500) {
    clearInterval(flyerTimer);
    flyerTimer = setInterval(() => {
      setFlyerSlide((state.flyerIndex + 1) % totalSlides);
    }, delayMs);
  }

  /* ---------------- 3. BRAND SWITCH ("Two worlds, one crunch") + FLOATING FLAVOUR STAGE ---------------- */
  let worldFlavourTimer = null;
  let stagePaused = false;

  function toTransparentPackSrc(item) {
    const file = item.image.split("/").pop().replace(".jpg", ".png");
    return `assets/packs-png/${file}`;
  }

  function startWorldAutoCycle() {
    clearInterval(worldFlavourTimer);
    worldFlavourTimer = setInterval(() => {
      if (stagePaused) return;
      const list = products.filter((p) => p.brand === state.activeWorld);
      if (list.length < 2) return;
      const idx = list.findIndex((p) => p.id === state.activeWorldPackId);
      const next = list[(idx + 1) % list.length];
      setWorldPacket(next.id, true);
    }, 4000);
  }

  function initTwoWorlds() {
    el.worldToggleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        setWorld(btn.dataset.world);
      });
    });

    el.worldPackPills.addEventListener("click", (e) => {
      const pill = e.target.closest("[data-world-pack]");
      if (!pill) return;
      setWorldPacket(pill.dataset.worldPack, true);
      startWorldAutoCycle();
    });

    // Smooth <= 15deg pointer / touch tilt following user
    let curX = 0;
    let curY = 0;
    let targetX = 0;
    let targetY = 0;

    function updateTiltFromPoint(clientX, clientY) {
      const rect = el.world3dStage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
      targetY = nx * 15;
      targetX = -ny * 15;
    }

    function tiltLoop() {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      if (el.stageTiltWrap) {
        el.stageTiltWrap.style.transform = `rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg)`;
      }
      requestAnimationFrame(tiltLoop);
    }

    el.world3dStage.addEventListener("mouseenter", () => {
      stagePaused = true;
    });
    el.world3dStage.addEventListener("mousemove", (e) => {
      updateTiltFromPoint(e.clientX, e.clientY);
    });
    el.world3dStage.addEventListener("mouseleave", () => {
      stagePaused = false;
      targetX = 0;
      targetY = 0;
    });

    el.world3dStage.addEventListener(
      "touchstart",
      (e) => {
        stagePaused = true;
        if (e.touches[0]) updateTiltFromPoint(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
    el.world3dStage.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches[0]) updateTiltFromPoint(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
    el.world3dStage.addEventListener("touchend", () => {
      targetX = 0;
      targetY = 0;
      setTimeout(() => {
        stagePaused = false;
      }, 1400);
    });

    setWorld("imbo");
    startWorldAutoCycle();
    requestAnimationFrame(tiltLoop);
  }

  function setWorld(worldKey) {
    state.activeWorld = worldKey;
    const w = worlds[worldKey];

    el.worldToggleBtns.forEach((btn) => {
      const isActive = btn.dataset.world === worldKey;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    el.worldStage.className = `world-stage world-${worldKey}`;
    el.worldLogoImg.src = w.logo;
    el.worldLogoImg.alt = `${w.label} Logo`;
    el.worldBadgeText.textContent = w.badge;
    el.worldHeadline.textContent = w.headline;
    el.worldDesc.textContent = w.description;
    el.worldCtaBtn.textContent =
      worldKey === "imbo" ? "Preview Imbo • Coming Soon →" : `Explore ${w.label} →`;
    if (el.worldLaunchPill) {
      el.worldLaunchPill.hidden = worldKey !== "imbo";
    }
    if (el.stageComingSoon) {
      el.stageComingSoon.hidden = worldKey !== "imbo";
    }

    const worldProducts = products.filter((p) => p.brand === worldKey);
    el.worldPackPills.innerHTML = worldProducts
      .map(
        (p) =>
          `<button type="button" class="world-pack-pill" data-world-pack="${p.id}">${p.name.replace("Imbo ", "")}</button>`
      )
      .join("");

    setWorldPacket(w.defaultPackId, true);
    startWorldAutoCycle();
  }

  function setWorldPacket(packId, animate = false) {
    const item = products.find((p) => p.id === packId);
    if (!item) return;
    state.activeWorldPackId = item.id;

    el.worldPackPills.querySelectorAll(".world-pack-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.worldPack === item.id);
    });

    if (el.stageGlow) {
      el.stageGlow.style.background = `radial-gradient(circle, ${item.accent}88 0%, ${item.accent}28 52%, transparent 74%)`;
    }

    const nextSrc = toTransparentPackSrc(item);
    if (!animate || !el.stagePacketShell) {
      el.worldPackImg.src = nextSrc;
      el.worldPackImg.alt = `${item.brandLabel} ${item.name}`;
      return;
    }

    el.stagePacketShell.classList.remove("is-entering");
    el.stagePacketShell.classList.add("is-exiting");

    el.world3dStage.classList.remove("is-bursting");
    void el.world3dStage.offsetWidth;
    el.world3dStage.classList.add("is-bursting");
    setTimeout(() => {
      el.world3dStage.classList.remove("is-bursting");
    }, 650);

    setTimeout(() => {
      el.worldPackImg.src = nextSrc;
      el.worldPackImg.alt = `${item.brandLabel} ${item.name}`;
      el.stagePacketShell.classList.remove("is-exiting");
      el.stagePacketShell.classList.add("is-entering");
    }, 180);
  }

  /* ---------------- 4. MOVING STRIP OF FLAVOUR NAMES ---------------- */
  function renderFlavourNames() {
    const html = products
      .map((p) => `<div class="flavour-name-item"><span></span>${p.name}</div>`)
      .join("");
    el.flavourNamesTrack.innerHTML = html + html;
  }

  /* ---------------- 5. STORY CARDS (Tap framed image OR card to open) ---------------- */
  function openStoryCard(index) {
    const cards = el.storyCardsGrid.querySelectorAll(".story-card");
    const frames = el.storyCollageFrames ? el.storyCollageFrames.querySelectorAll(".story-frame") : [];
    cards.forEach((c, i) => {
      const active = i === index;
      c.classList.toggle("is-open", active);
      c.setAttribute("aria-expanded", String(active));
    });
    frames.forEach((f, i) => f.classList.toggle("is-active", i === index));
  }

  function renderStoryCards() {
    el.storyCardsGrid.innerHTML = storyCards
      .map(
        (c, i) => `
        <button type="button" class="story-card ${i === 0 ? "is-open" : ""}" data-story-card="${i}" aria-expanded="${i === 0}">
          <div class="story-card-top">
            <span class="story-step-badge" style="background:${c.accent}">${c.step}</span>
            <div class="story-title-group">
              <h3>${c.title}</h3>
              <p>${c.summary}</p>
            </div>
            <span class="story-plus" aria-hidden="true">+</span>
          </div>
          <div class="story-detail">${c.detail}</div>
        </button>
      `
      )
      .join("");

    el.storyCardsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-story-card]");
      if (!card) return;
      openStoryCard(Number(card.dataset.storyCard));
    });

    if (el.storyCollageFrames) {
      el.storyCollageFrames.addEventListener("click", (e) => {
        const frame = e.target.closest("[data-story-idx]");
        if (!frame) return;
        openStoryCard(Number(frame.dataset.storyIdx));
      });
    }
  }

  function initClawPackCycle() {
    if (!el.clawHeldPackImg) return;
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % products.length;
      el.clawHeldPackImg.src = products[idx].image;
      el.clawHeldPackImg.alt = products[idx].name;
      if (el.clawSoonTag) {
        el.clawSoonTag.hidden = products[idx].brand !== "imbo";
      }
    }, 5200);
  }

  /* ---------------- 6. TILTED SWIPEABLE FLAVOURS (~12 CARDS) ---------------- */
  function renderTiltedFlavours() {
    const realCards = products
      .map(
        (p) => `
        <button type="button" class="tilted-card ${p.brand === "imbo" ? "is-imbo-soon" : ""}" style="background:${p.accent}" data-open-modal="${p.id}">
          ${p.brand === "imbo" ? '<span class="card-soon-ribbon">&#10022; Coming Soon</span>' : ""}
          <img src="${p.image}" alt="${p.brandLabel} ${p.name} - ${p.category}" loading="lazy" decoding="async" />
          <h3>${p.name}</h3>
          <span>${p.brandLabel}</span>
        </button>
      `
      )
      .join("");

    const placeholder12 = `
      <div class="tilted-card tilted-placeholder" aria-label="Flavour 12 Placeholder">
        <div class="tilted-placeholder-box">
          <div>
            <img src="${logos.umaiboz}" alt="Umaiboz" />
            <strong>Flavour #12</strong>
            <span>[Upcoming Flavour Placeholder]</span>
          </div>
        </div>
        <h3>Coming Soon</h3>
        <span>Umaiboz Lineup</span>
      </div>
    `;

    const rowHtml = realCards + placeholder12;
    el.tiltedScrollRow.innerHTML = rowHtml + rowHtml;

    let paused = false;
    let resumeTimer = null;
    const row = el.tiltedScrollRow;

    function autoMove() {
      if (!paused && row.scrollWidth > row.clientWidth) {
        row.scrollLeft += 0.9;
        const half = row.scrollWidth / 2;
        if (row.scrollLeft >= half) {
          row.scrollLeft -= half;
        }
      }
      requestAnimationFrame(autoMove);
    }

    row.addEventListener("mouseenter", () => {
      paused = true;
    });
    row.addEventListener("mouseleave", () => {
      paused = false;
    });
    row.addEventListener(
      "touchstart",
      () => {
        clearTimeout(resumeTimer);
        paused = true;
      },
      { passive: true }
    );
    row.addEventListener("touchend", () => {
      resumeTimer = setTimeout(() => {
        paused = false;
      }, 1500);
    });

    el.tiltedPrevBtn.addEventListener("click", () => {
      paused = true;
      clearTimeout(resumeTimer);
      if (row.scrollLeft < 280) {
        row.scrollLeft += row.scrollWidth / 2;
      }
      row.scrollBy({ left: -280, behavior: "smooth" });
      resumeTimer = setTimeout(() => {
        paused = false;
      }, 1800);
    });
    el.tiltedNextBtn.addEventListener("click", () => {
      paused = true;
      clearTimeout(resumeTimer);
      row.scrollBy({ left: 280, behavior: "smooth" });
      resumeTimer = setTimeout(() => {
        paused = false;
      }, 1800);
    });

    requestAnimationFrame(autoMove);
  }

  /* ---------------- 7. MOOD FLAVOUR PICKER ---------------- */
  function initMoodPicker() {
    el.moodPills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mood]");
      if (!btn) return;
      state.activeMood = btn.dataset.mood;
      el.moodPills.querySelectorAll(".mood-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.mood === state.activeMood);
      });
      renderMoodResults();
    });
    renderMoodResults();
  }

  function renderMoodResults() {
    const matches = products.filter((p) => p.moods.includes(state.activeMood));
    el.moodResultsGrid.innerHTML = matches
      .map(
        (p) => `
        <button type="button" class="mood-card ${p.brand === "imbo" ? "is-imbo-soon" : ""}" data-open-modal="${p.id}">
          ${p.brand === "imbo" ? '<span class="card-soon-ribbon is-sm">&#10022; Coming Soon</span>' : ""}
          <img src="${p.image}" alt="${p.brandLabel} ${p.name} - ${p.category}" loading="lazy" decoding="async" />
          <strong>${p.name}</strong>
          <span>${p.brandLabel}</span>
        </button>
      `
      )
      .join("");
  }

  /* ---------------- 8. WHY US MOVING ICON STRIP ---------------- */
  function renderWhyUsStrip() {
    const items = [
      {
        title: "Strong<br/>Crunch",
        bg: "#FFF3C4",
        svg: `<svg viewBox="0 0 40 40" fill="none"><path d="M8 22c0-7 5-12 12-12l-2 9 7 3-5 8c-6 0-12-3-12-8Z" fill="#F2B705"/><path d="M25 12c4 2 7 6 7 10 0 5-3 8-8 9l3-7-5-3 3-9Z" fill="#D61A2B"/></svg>`,
      },
      {
        title: "Bold<br/>Flavour",
        bg: "#FFE4E6",
        svg: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 7c3 5 8 8 8 15a8 8 0 1 1-16 0c0-4 2-8 5-10 0 2 2 4 3 4-1-3 0-5 0-9Z" fill="#D61A2B"/><circle cx="20" cy="24" r="3" fill="#FFCC00"/></svg>`,
      },
      {
        title: "Pure<br/>Quality",
        bg: "#DCFCE7",
        svg: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="12" fill="#0DB14B"/><path d="M14 20l4 4 8-8" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      },
      {
        title: "Honest<br/>Value",
        bg: "#FFEDD5",
        svg: `<svg viewBox="0 0 40 40" fill="none"><rect x="11" y="8" width="18" height="24" rx="4" fill="#F59E0B"/><path d="M14 17h12v6H14z" fill="#9E0B1A"/></svg>`,
      },
      {
        title: "100%<br/>Vegetarian",
        bg: "#F3E8FF",
        svg: `<svg viewBox="0 0 40 40" fill="none"><rect x="9" y="9" width="22" height="22" rx="4" stroke="#0DB14B" stroke-width="3" fill="#fff"/><circle cx="20" cy="20" r="6" fill="#0DB14B"/></svg>`,
      },
    ];

    const html = items
      .map(
        (it) => `
        <div class="why-item">
          <div class="why-circle" style="background:${it.bg}">${it.svg}</div>
          <strong>${it.title}</strong>
        </div>
      `
      )
      .join("");
    el.whyIconTrack.innerHTML = html + html;
  }

  /* ---------------- 9. CATALOGUE WITH ALL / IMBO / POFAK FILTERS ---------------- */
  function initCatalogue() {
    el.catFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        el.catFilterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.catFilter = btn.dataset.cat;
        renderCatalogue();
      });
    });
    renderCatalogue();
  }

  function renderCatalogue() {
    const list =
      state.catFilter === "all"
        ? products
        : products.filter((p) => p.brand === state.catFilter);

    el.catalogueGrid.innerHTML = list
      .map(
        (p) => `
        <article class="cat-card ${p.brand === "imbo" ? "is-imbo-soon" : ""}">
          <div class="cat-stage" style="background:${p.tint}">
            <span class="cat-chip" style="background:${p.accent}">${p.brandLabel}</span>
            ${p.brand === "imbo" ? '<span class="cat-soon-pill">&#10022; Coming Soon</span>' : ""}
            <img src="${p.image}" alt="${p.brandLabel} ${p.name} - ${p.category}" loading="lazy" decoding="async" />
          </div>
          <h3>${p.name}</h3>
          <div class="cat-tag" style="color:${p.accent}">${p.tagline}</div>
          <p>${p.description}</p>
          <div class="cat-actions-pair">
            <button type="button" class="btn-pill cat-view-btn" data-open-modal="${p.id}">
              Quick View
            </button>
            <a href="products/${p.id}.html" class="btn-pill cat-detail-link" aria-label="Full details for ${p.name}">
              Details &rarr;
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ---------------- 10. DEALER FORM ---------------- */
  function handleDealerSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("dealerName").value.trim();
    const firm = document.getElementById("dealerFirm").value.trim();
    const phone = document.getElementById("dealerPhone").value.trim();
    const city = document.getElementById("dealerCity").value.trim();
    const brand = document.getElementById("dealerBrand").value;
    const type = document.getElementById("dealerType").value;
    const notes = document.getElementById("dealerNotes").value.trim();

    if (!name || !firm || !phone || !city) {
      el.dealerFeedback.hidden = false;
      el.dealerFeedback.className = "form-feedback error";
      el.dealerFeedback.textContent = "Please fill in your name, business name, phone, and city.";
      return;
    }

    const msg = [
      "Hello UMAIBOZ FOODS LLP (Dealer Enquiry),",
      `Name: ${name}`,
      `Business: ${firm}`,
      `Phone: ${phone}`,
      `City/State: ${city}`,
      `Interest: ${brand}`,
      `Role: ${type}`,
      notes ? `Message: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${company.phoneDigits}?text=${encodeURIComponent(msg)}`;

    try {
      const existing = JSON.parse(localStorage.getItem("umaiboz_dealer_leads_v1") || "[]");
      existing.unshift({
        id: `lead-${Date.now()}`,
        createdAt: new Date().toISOString(),
        name,
        firm,
        phone,
        city,
        brand,
        type,
        notes,
        status: "New",
        adminNote: "",
      });
      localStorage.setItem("umaiboz_dealer_leads_v1", JSON.stringify(existing.slice(0, 100)));
    } catch (_) {}

    el.dealerFeedback.hidden = false;
    el.dealerFeedback.className = "form-feedback";
    el.dealerFeedback.innerHTML = `Enquiry ready! <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">Open WhatsApp (${company.phoneDisplay}) &rarr;</a>`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  /* ---------------- MODAL, SOCIALS, SCROLL BURST, MOBILE NAV ---------------- */
  function openModal(id) {
    const item = products.find((p) => p.id === id);
    if (!item) return;

    el.modalMediaBg.style.background = item.tint;
    el.modalImg.src = item.image;
    el.modalImg.alt = `${item.brandLabel} ${item.name}`;
    el.modalBrandPill.textContent = item.brand === "imbo" ? "Imbo • Coming Soon" : item.brandLabel;
    el.modalTitle.textContent = item.name;
    el.modalTagline.textContent = item.tagline;
    el.modalTagline.style.color = item.accent;
    el.modalDesc.textContent = item.description;
    el.modalBrand.textContent = item.brandLabel;
    el.modalCategory.textContent = item.category;

    el.productModal.hidden = false;
    el.productModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    el.productModal.hidden = true;
    el.productModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderFooterSocials() {
    el.footerSocials.innerHTML = company.socials
      .map((s) => {
        const isExternal = s.href.startsWith("http");
        const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<li><a href="${s.href}"${attrs}>${s.label} <small>${s.note}</small></a></li>`;
      })
      .join("");
  }

  function initScrollBursts() {
    const nodes = document.querySelectorAll(".burst-on-scroll");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    nodes.forEach((n) => obs.observe(n));
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-modal]");
      if (trigger) openModal(trigger.dataset.openModal);
    });

    el.closeModalBtn.addEventListener("click", closeModal);
    el.modalDealerBtn.addEventListener("click", closeModal);
    el.productModal.addEventListener("click", (e) => {
      if (e.target === el.productModal) closeModal();
    });

    el.dealerForm.addEventListener("submit", handleDealerSubmit);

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
      if (e.key === "Escape" && !el.productModal.hidden) closeModal();
    });
  }

  function init() {
    document.getElementById("currentYear").textContent = String(new Date().getFullYear());
    initFlyerSlider();
    initTwoWorlds();
    renderFlavourNames();
    renderStoryCards();
    renderTiltedFlavours();
    initMoodPicker();
    renderWhyUsStrip();
    initCatalogue();
    initClawPackCycle();
    renderFooterSocials();
    initScrollBursts();
    bindEvents();
  }

  init();
})();
