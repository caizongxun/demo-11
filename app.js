/* ==========================================================================
   Chrono V — Shared Multi-Page Horological Engine
   Zero external dependencies | Cross-page theme & View Transition fallback
   ========================================================================== */
(function () {
  "use strict";

  const THEME_KEY = "chrono_theme";
  const THEMES = ["sandstone", "sage", "midnight"];
  const THEME_LABELS = { sandstone: "Sandstone", sage: "Sage", midnight: "Midnight" };
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Cross-Page Theme Persistence */
  function applyTheme(theme) {
    const safe = THEMES.includes(theme) ? theme : "sandstone";
    document.documentElement.setAttribute("data-theme", safe);
    try {
      window.localStorage.setItem(THEME_KEY, safe);
    } catch (_e) {
      /* ignore */
    }
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-theme") === safe ? "true" : "false");
    });
    const mLbl = document.getElementById("mobileThemeLabel");
    if (mLbl) mLbl.textContent = THEME_LABELS[safe];
  }

  let initTheme = document.documentElement.getAttribute("data-theme") || "sandstone";
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved && THEMES.includes(saved)) initTheme = saved;
  } catch (_e) {
    /* ignore */
  }
  applyTheme(initTheme);

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-set-theme")));
  });

  const mCycle = document.getElementById("mobileThemeBtn");
  if (mCycle) {
    mCycle.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "sandstone";
      const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      applyTheme(next);
    });
  }

  /* 2. Hero Entrance Trigger */
  window.requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
  });

  /* 3. Bottom-Docked Mobile Drawer */
  const menuOpen = document.getElementById("menuOpenBtn");
  const menuClose = document.getElementById("menuCloseBtn");
  const drawer = document.getElementById("dockDrawer");
  const backdrop = document.getElementById("dockBackdrop");

  function setDrawer(open) {
    if (!drawer || !backdrop || !menuOpen) return;
    drawer.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    menuOpen.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (menuOpen) menuOpen.addEventListener("click", () => setDrawer(!drawer.classList.contains("is-open")));
  if (menuClose) menuClose.addEventListener("click", () => setDrawer(false));
  if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawer(false);
  });

  /* 4. Cross-Page Horological Iris Veil Fallback */
  const veil = document.getElementById("chronoVeil");
  const veilText = document.getElementById("veilText");
  document.querySelectorAll("a[data-nav-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || e.metaKey || e.ctrlKey || e.shiftKey) return;
      setDrawer(false);
      if (prefersReduced || !veil) return;
      e.preventDefault();
      if (veilText) veilText.textContent = link.getAttribute("data-nav-label") || "Chrono V";
      veil.classList.add("is-active");
      window.setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  });

  /* 5. Scroll-Driven Radial-Sweep Dial Manifesto & Crown Parallax */
  const radialZone = document.getElementById("chronographManifesto");
  const clauses = Array.from(document.querySelectorAll(".radial-clause"));
  const dialArc = document.getElementById("dialRingArc");
  const dialPct = document.getElementById("dialSweepPct");
  const crownPlate = document.getElementById("crownPlate");

  let ticking = false;
  function onScrollFrame() {
    ticking = false;
    const vh = window.innerHeight || 800;

    if (radialZone && clauses.length) {
      const r = radialZone.getBoundingClientRect();
      const start = vh * 0.84;
      const span = Math.max(260, r.height + vh * 0.25);
      const prog = Math.min(1, Math.max(0, (start - r.top) / span));

      if (dialPct) dialPct.textContent = `${Math.round(prog * 100)}%`;
      if (dialArc) dialArc.style.strokeDashoffset = (289 * (1 - prog)).toFixed(1);

      if (!prefersReduced) {
        const n = clauses.length;
        clauses.forEach((cl, idx) => {
          const s = idx / n;
          const e = (idx + 0.84) / n;
          const t = Math.min(1, Math.max(0, (prog - s) / Math.max(0.1, e - s)));
          cl.style.setProperty("--cl-op", (0.24 + t * 0.76).toFixed(3));
          cl.style.setProperty("--cl-y", `${((1 - t) * 10).toFixed(1)}px`);
          cl.querySelectorAll(".clip-highlight").forEach((hl) => {
            hl.style.setProperty("--clip-fill", `${Math.round(t * 100)}%`);
          });
        });
      }
    }

    if (crownPlate && !prefersReduced) {
      const r = crownPlate.getBoundingClientRect();
      const vis = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      crownPlate.style.setProperty("--crown-sc", (1.045 - vis * 0.045).toFixed(4));
      crownPlate.style.setProperty("--crown-y", `${((0.5 - vis) * 14).toFixed(1)}px`);
    }
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick, { passive: true });
  onScrollFrame();

  /* 6. Page 02: Segmented Pill Tab Filter */
  const pillBtns = Array.from(document.querySelectorAll("[data-cal-tab]"));
  const pillSlider = document.getElementById("pillTabSlider");
  const calGrid = document.getElementById("caliberGrid");

  const CALIBER_ITEMS = [
    { cat: "movement", tag: "Hybrid Movement", title: "Caliber CV-01 Dual Rotor", desc: "Physical Swiss-geared brass hands sit over a subtle warm OLED sub-dial that sleeps completely dark until summoned.", spec: "±0.2 sec/day drift" },
    { cat: "movement", tag: "Hybrid Movement", title: "28-Day Reserve Architecture", desc: "Dedicated low-power analog stepper runs autonomously even when smart notifications are switched off.", spec: "14–32 days per charge" },
    { cat: "biometrics", tag: "Biometrics", title: "Sapphire Optical Heart Array", desc: "Flush sapphire sensor window samples resting heart rate, HRV recovery, and sleep cadence calmly.", spec: "Medical-grade PPG" },
    { cat: "biometrics", tag: "Biometrics", title: "Silent Tactile Dawn Alarm", desc: "Linear resonant actuator wakes you with a soft wrist pulse instead of jarring bedside ringtones.", spec: "Sub-18 dB vibration" },
    { cat: "materials", tag: "Materials", title: "Grade 5 Bead-Blasted Titanium", desc: "Warm satin-milled 40mm and 42mm cases resist scratches while weighing only 42 grams on the wrist.", spec: "100 m water resistance" },
    { cat: "materials", tag: "Materials", title: "Domed Anti-Reflective Sapphire", desc: "Dual-coated sapphire crystal cuts overhead studio glare so hands remain crisp in noon sunlight.", spec: "2,000 Vickers hardness" }
  ];

  function movePillSlider(btn) {
    if (!pillSlider || !btn) return;
    pillSlider.style.width = `${btn.offsetWidth}px`;
    pillSlider.style.transform = `translateX(${btn.offsetLeft}px)`;
  }

  function renderCaliber(filter, animate) {
    if (!calGrid) return;
    const list = filter === "all" ? CALIBER_ITEMS : CALIBER_ITEMS.filter((c) => c.cat === filter);
    const paint = () => {
      calGrid.innerHTML = list
        .map(
          (c) => `
        <article class="caliber-card">
          <span class="caliber-tag">${c.tag}</span>
          <h3 class="caliber-title">${c.title}</h3>
          <p class="section-desc">${c.desc}</p>
          <div class="caliber-foot">${c.spec}</div>
        </article>`
        )
        .join("");
      calGrid.classList.remove("is-fading");
    };
    if (animate && !prefersReduced) {
      calGrid.classList.add("is-fading");
      window.setTimeout(paint, 140);
    } else {
      paint();
    }
  }

  if (pillBtns.length && calGrid) {
    pillBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        pillBtns.forEach((b) => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
        movePillSlider(btn);
        renderCaliber(btn.getAttribute("data-cal-tab"), true);
      });
    });
    renderCaliber("all", false);
    window.requestAnimationFrame(() => movePillSlider(pillBtns[0]));
    window.addEventListener("resize", () => {
      const active = pillBtns.find((b) => b.getAttribute("aria-selected") === "true") || pillBtns[0];
      movePillSlider(active);
    });
  }

  /* 7. Page 02: Interactive Watch Dial & Battery Autonomy Simulator */
  const modeBtns = Array.from(document.querySelectorAll("[data-dial-mode]"));
  const gpsSlider = document.getElementById("gpsSlider");
  const gpsReadout = document.getElementById("gpsReadout");
  const dialHourHand = document.getElementById("dialHourHand");
  const dialMinHand = document.getElementById("dialMinHand");
  const dialSubLabel = document.getElementById("dialSubLabel");
  const dialModeTitle = document.getElementById("dialModeTitle");
  const dialModeDesc = document.getElementById("dialModeDesc");
  const outReserve = document.getElementById("outReserve");
  const outDailyDraw = document.getElementById("outDailyDraw");
  const outFaceState = document.getElementById("outFaceState");

  const DIAL_MODES = {
    quiet:  { title: "Analog Quiet",     desc: "Sub-dial rests completely dark; only brushed brass hands sweep cleanly.", sub: "QUIET", hDeg: 300, mDeg: 60,  drawBase: 2.8 },
    heart:  { title: "Heart & Pace",     desc: "Sub-dial tracks live BPM zone and step completion without breaking dial calm.", sub: "64 BPM", hDeg: 45,  mDeg: 135, drawBase: 4.1 },
    travel: { title: "Dual-Time Travel", desc: "Sub-dial locks to home city UTC while main hands adjust to arrival timezone.", sub: "ZRH +8", hDeg: 150, mDeg: 240, drawBase: 3.4 },
    night:  { title: "Night Dimming",    desc: "Warm amber micro-lume dims automatically after 22:00 for restful evenings.", sub: "SLEEP", hDeg: 280, mDeg: 330, drawBase: 2.3 }
  };

  let curMode = "quiet";
  function updateDialSim() {
    if (!gpsSlider) return;
    const gpsMin = Number(gpsSlider.value);
    const m = DIAL_MODES[curMode] || DIAL_MODES.quiet;
    if (gpsReadout) gpsReadout.textContent = `${gpsMin} min / day`;

    const dailyDraw = Number((m.drawBase + (gpsMin / 90) * 3.8).toFixed(1));
    const days = Math.max(12, Math.min(34, Math.round(100 / dailyDraw)));

    if (dialHourHand) dialHourHand.setAttribute("transform", `rotate(${m.hDeg} 74 74)`);
    if (dialMinHand) dialMinHand.setAttribute("transform", `rotate(${m.mDeg} 74 74)`);
    if (dialSubLabel) dialSubLabel.textContent = m.sub;
    if (dialModeTitle) dialModeTitle.textContent = m.title;
    if (dialModeDesc) dialModeDesc.textContent = m.desc;
    if (outReserve) outReserve.textContent = `${days} days`;
    if (outDailyDraw) outDailyDraw.textContent = `${dailyDraw}% / day`;
    if (outFaceState) outFaceState.textContent = m.sub;
  }

  if (modeBtns.length && gpsSlider) {
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        curMode = btn.getAttribute("data-dial-mode") || "quiet";
        modeBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        updateDialSim();
      });
    });
    gpsSlider.addEventListener("input", updateDialSim);
    updateDialSim();
  }

  /* 8. Page 03: Bespoke Case & Strap Configurator + Reservation Form */
  const sizeBtns = Array.from(document.querySelectorAll("[data-cfg-size]"));
  const caseBtns = Array.from(document.querySelectorAll("[data-cfg-case]"));
  const strapBtns = Array.from(document.querySelectorAll("[data-cfg-strap]"));
  const chkEngrave = document.getElementById("ordEngrave");
  const chkDock = document.getElementById("ordDock");
  const outUpgrades = document.getElementById("ordUpgrades");
  const outTotal = document.getElementById("ordTotal");
  const outShip = document.getElementById("ordShip");
  const lockOrdBtn = document.getElementById("lockOrdBtn");
  const ordSummary = document.getElementById("ordSummary");
  const ordForm = document.getElementById("orderForm");
  const ordMsg = document.getElementById("orderMsg");

  const SIZE_MAP = { "40": { label: "40 mm", add: 0 }, "42": { label: "42 mm", add: 30 } };
  const CASE_MAP = {
    titanium:  { label: "Brushed Titanium", add: 0 },
    champagne: { label: "Warm Champagne",   add: 45 },
    slate:     { label: "Smoked Slate",     add: 45 }
  };
  const STRAP_MAP = {
    cognac: { label: "Cognac Calfskin",  add: 0 },
    woven:  { label: "Woven Slate Nylon", add: 25 },
    dual:   { label: "Dual Strap Set",    add: 85 }
  };

  let ord = { size: "40", case: "titanium", strap: "cognac" };

  function updateOrder() {
    if (!outTotal) return null;
    const base = 490;
    let extra = SIZE_MAP[ord.size].add + CASE_MAP[ord.case].add + STRAP_MAP[ord.strap].add;
    const addons = [];
    if (chkEngrave && chkEngrave.checked) { extra += 55; addons.push("Sapphire Caseback Engraving"); }
    if (chkDock && chkDock.checked) { extra += 45; addons.push("Extra Brass Travel Puck"); }
    const total = base + extra;
    if (outUpgrades) outUpgrades.textContent = `+$${extra}`;
    outTotal.textContent = `$${total.toLocaleString("en-US")}`;
    if (outShip) outShip.textContent = chkEngrave && chkEngrave.checked ? "Edition 03 · Ships in 6 business days" : "Edition 03 · Ships in 48 hours";
    return {
      total,
      text: `Chrono V (${SIZE_MAP[ord.size].label} · ${CASE_MAP[ord.case].label} · ${STRAP_MAP[ord.strap].label}${addons.length ? " · " + addons.join(", ") : ""}) — $${total.toLocaleString("en-US")}`
    };
  }

  function bindOrdGroup(btns, key) {
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        ord[key] = btn.getAttribute(`data-cfg-${key}`);
        btns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        updateOrder();
      });
    });
  }

  if (outTotal) {
    bindOrdGroup(sizeBtns, "size");
    bindOrdGroup(caseBtns, "case");
    bindOrdGroup(strapBtns, "strap");
    [chkEngrave, chkDock].forEach((el) => {
      if (el) el.addEventListener("change", updateOrder);
    });
    updateOrder();
  }

  if (lockOrdBtn && ordSummary) {
    lockOrdBtn.addEventListener("click", () => {
      const snap = updateOrder();
      if (snap) ordSummary.value = snap.text;
      ordSummary.focus();
    });
  }

  if (ordForm && ordMsg) {
    ordForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("ordName")?.value || "").trim();
      const email = (document.getElementById("ordEmail")?.value || "").trim();
      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        ordMsg.className = "order-msg is-visible is-error";
        ordMsg.textContent = "Please enter your name and a valid email address to reserve your Edition 03 serial.";
        return;
      }
      const snap = updateOrder();
      ordMsg.className = "order-msg is-visible is-ok";
      ordMsg.textContent = `Reserved for ${name}. Your Edition 03 build (${snap ? snap.text : "Chrono V"}) dossier has been prepared for ${email}.`;
    });
  }
})();
