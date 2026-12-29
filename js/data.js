/**
 * UMAIBOZ FOODS LLP — Two Worlds, One Crunch
 * Brands: Imbo & POFAK Dubai
 *
 * EASY FLYER SWAP:
 * Set `image: "assets/flyers/your-flyer.jpg"` on any slide in `flyers`
 * to display your own custom seasonal banner image.
 */
window.UMAIBOZ_DATA = {
  company: {
    name: "Umaiboz",
    legalName: "UMAIBOZ FOODS LLP",
    phoneDisplay: "+91 7012 966 955",
    phoneDigits: "917012966955",
    email: "contact@umaibozfoods.com [Placeholder]",
    address: "UMAIBOZ FOODS LLP, KSIDC Industrial Growth Centre, Valiya Velicham, Koothuparamba, Kannur, Kerala 670643",
    socials: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/umaibozfoods?utm_source=qr&dmpr=MXNuaXJta29vNjE2dQ==",
        note: "@umaibozfoods",
      },
      { label: "Facebook", href: "#contact", note: "[Coming Soon]" },
    ],
  },

  logos: {
    umaiboz: "assets/logos/umaiboz-logo.png",
    imbo: "assets/logos/imbo-logo.png",
    pofak: "assets/logos/puffka-logo.jpg",
  },

  /* Brand worlds derived directly from each brand's logo colours */
  worlds: {
    imbo: {
      id: "imbo",
      label: "Imbo",
      logo: "assets/logos/imbo-logo.png",
      badge: "NEW LAUNCH • COMING SOON • ₹5/- PACKS",
      headline: "Street Crunch, Coming Soon!",
      description:
        "Bold Ruby Red & Sunshine Gold energy — crunchy corn rings, Mandi spice rice, Yummy Pasta, Katori Fried Chips, and interactive Pani Puri kits.",
      bg: "#fff1f2",
      accent: "#d61a2b",
      accentSecondary: "#ffcc00",
      textOnBlock: "#1f1214",
      defaultPackId: "imbo-rings",
    },
    pofak: {
      id: "pofak",
      label: "POFAK Dubai",
      logo: "assets/logos/puffka-logo.jpg",
      badge: "BAKED, NOT FRIED • DUBAI STYLE",
      headline: "Baked Light. Bold Taste.",
      description:
        "Obsidian Black & Royal Dubai Gold character — light oven-baked corn balls and corn curls crafted for 100% vegetarian sharing.",
      bg: "#171311",
      accent: "#f2b705",
      accentSecondary: "#fff8e6",
      textOnBlock: "#ffffff",
      defaultPackId: "pofak-cheese-ball",
    },
  },

  flyers: [
    {
      id: "promo",
      season: "FEATURED PROMO",
      title: "Two Worlds, One Crunch — Imbo Coming Soon!",
      subtitle:
        "Enjoy baked POFAK Dubai snacks today & get ready for the all-new crunchy ₹5/- Imbo launch from Umaiboz.",
      ctaText: "Switch Worlds Below",
      ctaHref: "#two-worlds",
      blockBg: "#ffe4e6",
      badgeBg: "#9e0b1a",
      packA: "assets/packs-png/imbo-rings.png",
      packB: "assets/packs-png/puffka-cheese-ball.png",
      image: "",
    },
    {
      id: "factory",
      season: "OUR MANUFACTURING FACILITY",
      title: "Crafted at KSIDC Growth Centre, Kannur",
      subtitle:
        "Modern snack processing, automated seasoning drums, and hygienic packaging lines for Imbo & POFAK Dubai.",
      ctaText: "Explore Our Facility",
      ctaHref: "#facility",
      blockBg: "#f3eee6",
      badgeBg: "#191314",
      packA: "",
      packB: "",
      factoryImage: "assets/factory/umaiboz-factory.jpg",
      image: "",
    },
    {
      id: "christmas",
      season: "CHRISTMAS",
      title: "Share Festive Crunch This Christmas",
      subtitle:
        "Bright party bowls of POFAK Cheese Ball, Tomato Sizzling, and Imbo Yummy Pasta.",
      ctaText: "Explore Catalogue",
      ctaHref: "#catalogue",
      blockBg: "#fee2e2",
      badgeBg: "#b91c1c",
      packA: "assets/packs-png/puffka-tomato-sizzling.png",
      packB: "assets/packs-png/imbo-yummy-pasta.png",
      image: "",
    },
    {
      id: "new-year",
      season: "NEW YEAR",
      title: "New Year, Bold New Cravings",
      subtitle:
        "Celebrate with fiery Korien Spicy curls and crispy Imbo Katori Fried Chips.",
      ctaText: "Pick Your Mood",
      ctaHref: "#flavour-picker",
      blockBg: "#fef3c7",
      badgeBg: "#b45309",
      packA: "assets/packs-png/puffka-korien-spicy.png",
      packB: "assets/packs-png/imbo-katori-chips.png",
      image: "",
    },
    {
      id: "ramadan",
      season: "RAMADAN",
      title: "Light Baked Crunch for Ramadan Evenings",
      subtitle:
        "100% Vegetarian and Baked, Not Fried POFAK Dubai snacks crafted for family tables.",
      ctaText: "See POFAK Dubai",
      ctaHref: "#catalogue",
      blockBg: "#fef9c3",
      badgeBg: "#854d0e",
      packA: "assets/packs-png/puffka-sweet-corn-balls.png",
      packB: "assets/packs-png/puffka-cream-onion.png",
      image: "",
    },
    {
      id: "eid",
      season: "EID",
      title: "Celebrate Eid With Crowd-Pleasing Flavours",
      subtitle:
        "From tangy Tamarind Corn Balls to spiced Imbo Mandhi — ready for every guest.",
      ctaText: "Become a Dealer",
      ctaHref: "#dealer",
      blockBg: "#dcfce7",
      badgeBg: "#15803d",
      packA: "assets/packs-png/puffka-tamarind-corn-balls.png",
      packB: "assets/packs-png/imbo-mandhi.png",
      image: "",
    },
    {
      id: "onam",
      season: "ONAM",
      title: "Festive Snacking for Onam Celebrations",
      subtitle:
        "Stock vibrant Imbo Pani Puri, Imbo Rings, and POFAK Cream Onion for peak festive shelves.",
      ctaText: "Browse Flavours",
      ctaHref: "#flavours",
      blockBg: "#ffedd5",
      badgeBg: "#c2410c",
      packA: "assets/packs-png/imbo-pani-puri.png",
      packB: "assets/packs-png/puffka-cream-onion.png",
      image: "",
    },
  ],

  storyCards: [
    {
      id: "story-1",
      step: "01",
      title: "Selected Corn & Spices",
      summary: "Every snack starts with carefully chosen corn grits and balanced seasonings.",
      detail:
        "[Placeholder: Add details about your corn milling, spice sourcing, and 100% vegetarian ingredient selection at Umaiboz.]",
      accent: "#d61a2b",
    },
    {
      id: "story-2",
      step: "02",
      title: "Baked & Fried Craft",
      summary: "POFAK Dubai is oven-baked for light crunch; Imbo brings crisp street-style bite.",
      detail:
        "[Placeholder: Describe your baking ovens for POFAK Dubai (Baked, Not Fried) and frying/extrusion lines for Imbo.]",
      accent: "#f2b705",
    },
    {
      id: "story-3",
      step: "03",
      title: "Flavour Locked Fresh",
      summary: "Sealed in bold metallic pouches designed to stand out on every shelf.",
      detail:
        "[Placeholder: Add quality testing, nitrogen/foil sealing, and batch freshness checks.]",
      accent: "#0e9f43",
    },
    {
      id: "story-4",
      step: "04",
      title: "From Our Kitchen to Your Hand",
      summary: "Built to reach Kirana shops, supermarkets, and family tables reliably.",
      detail:
        "[Placeholder: Add distributor dispatch, regional availability, and partner supply process.]",
      accent: "#7c3aed",
    },
  ],

  products: [
    // IMBO (5)
    {
      id: "imbo-rings",
      brand: "imbo",
      brandLabel: "Imbo",
      name: "Imbo Rings",
      tagline: "Crunchy Masti Non Stop • Free Toys Inside • ₹5/-",
      category: "Extruded Corn Rings",
      moods: ["salty", "spicy"],
      accent: "#eab308",
      tint: "#fffbeb",
      image: "assets/packs-png/imbo-rings.png",
      description:
        "Crispy golden corn rings with playful masala seasoning and free toys inside.",
    },
    {
      id: "imbo-mandhi",
      brand: "imbo",
      brandLabel: "Imbo",
      name: "Imbo Mandhi",
      tagline: "Cooked Mandi Rice Flavour • Free Imli Chutney • ₹5/-",
      category: "Spiced Rice Snack",
      moods: ["spicy", "salty"],
      accent: "#be123c",
      tint: "#fff1f2",
      image: "assets/packs-png/imbo-mandhi.png",
      description:
        "Aromatic Mandi spice rice snack paired with a free tangy Imli Chutney sachet inside.",
    },
    {
      id: "imbo-yummy-pasta",
      brand: "imbo",
      brandLabel: "Imbo",
      name: "Imbo Yummy Pasta",
      tagline: "Made for Gen Z Approved!",
      category: "Pasta Crunch",
      moods: ["cheesy", "sweet-tangy"],
      accent: "#6d28d9",
      tint: "#f5f3ff",
      image: "assets/packs-png/imbo-yummy-pasta.png",
      description:
        "Crunchy penne-shaped snack seasoned with savoury tomato and herb pasta flavour.",
    },
    {
      id: "imbo-katori-chips",
      brand: "imbo",
      brandLabel: "Imbo",
      name: "Imbo Katori Fried Chips",
      tagline: "Crispy • Spicy • Free Toys Inside • ₹5/-",
      category: "Katori Fried Chips",
      moods: ["spicy", "salty"],
      accent: "#db2777",
      tint: "#fdf2f8",
      image: "assets/packs-png/imbo-katori-chips.png",
      description:
        "Bowl-shaped katori fried chips with spicy crunch and free toys inside.",
    },
    {
      id: "imbo-pani-puri",
      brand: "imbo",
      brandLabel: "Imbo",
      name: "Imbo Pani Puri",
      tagline: "Indian Street Style • Free Jaljeera Powder • ₹5/-",
      category: "Street Snack Kit",
      moods: ["spicy", "sweet-tangy"],
      accent: "#059669",
      tint: "#ecfdf5",
      image: "assets/packs-png/imbo-pani-puri.png",
      description:
        "3-step street-style Pani Puri snack kit with crispy puffs and free Jaljeera powder.",
    },

    // POFAK DUBAI (6)
    {
      id: "pofak-cream-onion",
      brand: "pofak",
      brandLabel: "POFAK Dubai",
      name: "Cream Onion",
      tagline: "Crunchy Corn Ball • Baked, Not Fried",
      category: "Baked Corn Balls",
      moods: ["cheesy", "salty"],
      accent: "#16a34a",
      tint: "#f0fdf4",
      image: "assets/packs-png/puffka-cream-onion.png",
      description:
        "Smooth sour-cream and garden onion seasoning on light oven-baked corn balls.",
    },
    {
      id: "pofak-sweet-corn-balls",
      brand: "pofak",
      brandLabel: "POFAK Dubai",
      name: "Sweet Corn Balls",
      tagline: "Sweet | Crunchy | Delicious • Baked, Not Fried",
      category: "Baked Corn Balls",
      moods: ["sweet-tangy", "salty"],
      accent: "#7c3aed",
      tint: "#f5f3ff",
      image: "assets/packs-png/puffka-sweet-corn-balls.png",
      description:
        "Golden oven-baked corn balls finished with gentle sweet corn taste.",
    },
    {
      id: "pofak-cheese-ball",
      brand: "pofak",
      brandLabel: "POFAK Dubai",
      name: "Cheese Ball",
      tagline: "Crispy | Cheesy | Delicious • Baked, Not Fried",
      category: "Baked Corn Balls",
      moods: ["cheesy", "salty"],
      accent: "#d97706",
      tint: "#fffbeb",
      image: "assets/packs-png/puffka-cheese-ball.png",
      description:
        "Baked corn balls coated in rich, savoury cheddar cheese seasoning.",
    },
    {
      id: "pofak-tamarind-corn-balls",
      brand: "pofak",
      brandLabel: "POFAK Dubai",
      name: "Tamarind Corn Balls",
      tagline: "Tangy Tamarind Flavour • Baked, Not Fried",
      category: "Baked Corn Balls",
      moods: ["sweet-tangy", "spicy"],
      accent: "#9a3412",
      tint: "#fff7ed",
      image: "assets/packs-png/puffka-tamarind-corn-balls.png",
      description:
        "Bold sweet-and-tangy tamarind glaze over crisp oven-baked corn balls.",
    },
    {
      id: "pofak-tomato-sizzling",
      brand: "pofak",
      brandLabel: "POFAK Dubai",
      name: "Tomato Sizzling",
      tagline: "Tangy | Sizzling • Baked, Not Fried",
      category: "Baked Corn Curls",
      moods: ["sweet-tangy", "spicy"],
      accent: "#dc2626",
      tint: "#fef2f2",
      image: "assets/packs-png/puffka-tomato-sizzling.png",
      description:
        "Zesty sun-ripened tomato paired with sizzling spice on baked corn curls.",
    },
    {
      id: "pofak-korien-spicy",
      brand: "pofak",
      brandLabel: "POFAK Dubai",
      name: "Korien Spicy",
      tagline: "Flame Edition Corn Curls • Korean Heat Bold Flavor",
      category: "Baked Corn Curls",
      moods: ["spicy"],
      accent: "#b91c1c",
      tint: "#fff1f2",
      image: "assets/packs-png/puffka-korien-spicy.png",
      description:
        "Flame Edition baked corn curls delivering bold Korean-style chili heat.",
    },
  ],
};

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
