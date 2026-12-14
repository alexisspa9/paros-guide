(function () {
  const data = window.PROPERTY_DATA;
  if (!data) return;

  const UI = {
    en: {
      guideBadge: "Guest Guide",
      welcomePrefix: "Welcome",
      subtitle: "Everything you need for a smooth arrival and stay.",
      checkin: "Check-in",
      checkout: "Check-out",
      maps: "Google Maps",
      callHost: "Contact Host",
      tabCheckin: "Check-in",
      tabHouse: "House",
      tabArea: "Area",
      tabCheckout: "Check-out",
      stepsTitle: "Step-by-step arrival",
      tapZoom: "Tap photo to zoom",
      copy: "Copy",
      copied: "Copied!",
      wifiTitle: "Wi-Fi Connection",
      wifiName: "Network (SSID)",
      wifiPass: "Password",
      houseTipsTitle: "Appliances & House Rules",
      areaEssentialsTitle: "Nearby Essentials",
      areaFoodTitle: "Local Recommendations",
      transportTitle: "Taxis & Transport",
      mapsLink: "Maps ↗",
      checkoutTitle: "Before you leave",
      needHelp: "Need help? Message us anytime via Airbnb chat.",
      codeFallback: "Sent in Airbnb chat",
      offlineBadge: "Offline",
    },
    el: {
      guideBadge: "Οδηγός Επισκεπτών",
      welcomePrefix: "Καλώς ήρθατε",
      subtitle: "Όλα όσα χρειάζεστε για εύκολη άφιξη και διαμονή.",
      checkin: "Άφιξη (Check-in)",
      checkout: "Αναχώρηση",
      maps: "Χάρτης Google",
      callHost: "Επικοινωνία",
      tabCheckin: "Άφιξη",
      tabHouse: "Σπίτι",
      tabArea: "Περιοχή",
      tabCheckout: "Check-out",
      stepsTitle: "Βήμα-βήμα άφιξη",
      tapZoom: "Πατήστε για μεγέθυνση",
      copy: "Αντιγραφή",
      copied: "Αντιγράφηκε!",
      wifiTitle: "Σύνδεση Wi-Fi",
      wifiName: "Όνομα Δικτύου",
      wifiPass: "Κωδικός",
      houseTipsTitle: "Συσκευές & Κανόνες Σπιτιού",
      areaEssentialsTitle: "Χρήσιμα στην Περιοχή",
      areaFoodTitle: "Τοπικές Προτάσεις",
      transportTitle: "Ταξί & Μετακινήσεις",
      mapsLink: "Χάρτης ↗",
      checkoutTitle: "Πριν φύγετε",
      needHelp: "Χρειάζεστε βοήθεια; Στείλτε μας μήνυμα στο Airbnb.",
      codeFallback: "Στο μήνυμα Airbnb",
      offlineBadge: "Εκτός σύνδεσης",
    },
  };

  const storageKey = `paros_guide:${window.location.pathname.replace(/index\.html$/, "")}`;
  let savedState = {};
  try {
    savedState = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch (_) {
    savedState = {};
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(savedState));
    } catch (_) {}
  }

  const params = new URLSearchParams(window.location.search);
  const hasQuery = window.location.search.length > 1;

  let lang = params.get("lang") || (!hasQuery ? savedState.lang : "");
  if (lang !== "el" && lang !== "en") {
    lang =
      savedState.lang ||
      (navigator.language && navigator.language.toLowerCase().startsWith("el")
        ? "el"
        : "en");
  }

  const guestName = (
    params.get("guest") ||
    (!hasQuery ? savedState.guest || "" : "")
  )
    .trim()
    .slice(0, 40);
  const dynamicCode = (
    params.get("code") ||
    (!hasQuery ? savedState.code || "" : "")
  )
    .trim()
    .slice(0, 24);

  if (hasQuery) {
    savedState.code = dynamicCode;
    savedState.guest = guestName;
    savedState.flags = {};
    params.forEach((v, k) => {
      if (!["code", "guest", "lang"].includes(k)) {
        savedState.flags[k] = v;
      }
    });
    if (params.has("lang")) savedState.lang = lang;
    saveState();
  }

  function isParamTrue(name) {
    const raw = hasQuery
      ? params.get(name)
      : savedState.flags && savedState.flags[name];
    const val = (raw || "").trim().toLowerCase();
    return val === "true" || val === "1";
  }

  function getVisibleHouseItems() {
    return (data.houseItems || []).filter((item) => {
      if (item.showWhenParam && !isParamTrue(item.showWhenParam)) return false;
      if (item.hideWhenParam && isParamTrue(item.hideWhenParam)) return false;
      return true;
    });
  }

  let activeTab = "checkin";
  const hashTab = window.location.hash.replace("#", "");
  if (["checkin", "house", "area", "checkout"].includes(hashTab)) {
    activeTab = hashTab;
  }

  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || obj.el || "";
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function createCopyBox(labelText, valueText, isCode, allowCopy = true) {
    const box = el("div", "copy-box");
    const info = el("div", "copy-box-info");
    info.appendChild(el("div", "copy-label", labelText));
    info.appendChild(
      el("div", isCode ? "copy-value code" : "copy-value", valueText)
    );
    box.appendChild(info);

    if (allowCopy) {
      const btn = el("button", "copy-btn", UI[lang].copy);
      btn.type = "button";
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(valueText);
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = valueText;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        btn.classList.add("copied");
        btn.textContent = UI[lang].copied;
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = UI[lang].copy;
        }, 1600);
      });
      box.appendChild(btn);
    }

    return box;
  }

  function createPhotoWrap(src, captionText) {
    const wrap = el("div", "photo-wrap");
    const img = el("img");
    img.src = src;
    img.alt = captionText || "";
    img.loading = "lazy";
    wrap.appendChild(img);

    const cap = el("div", "photo-caption");
    cap.appendChild(el("span", "", captionText || UI[lang].tapZoom));
    cap.appendChild(el("span", "", "🔍"));
    wrap.appendChild(cap);

    wrap.addEventListener("click", () => openLightbox(src, captionText));
    return wrap;
  }

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  function render() {
    document.documentElement.setAttribute("lang", lang);
    document.title = `${t(data.name)} — ${UI[lang].guideBadge}`;

    const root = document.getElementById("app");
    root.innerHTML = "";

    // HERO
    const hero = el("header", "hero");
    const hasCover = Boolean(data.coverImage);

    const topBar = el(
      "div",
      hasCover ? "hero-top hero-top-overlay" : "hero-top"
    );
    const badges = el("div", "badge-group");
    badges.appendChild(el("span", "badge", UI[lang].guideBadge));
    if (navigator.onLine === false) {
      badges.appendChild(el("span", "badge badge-offline", UI[lang].offlineBadge));
    }
    topBar.appendChild(badges);

    const langToggle = el("div", "lang-toggle");
    ["en", "el"].forEach((code) => {
      const b = el(
        "button",
        `lang-btn${lang === code ? " active" : ""}`,
        code === "en" ? "EN" : "ΕΛ"
      );
      b.type = "button";
      b.addEventListener("click", () => {
        lang = code;
        savedState.lang = lang;
        saveState();
        render();
      });
      langToggle.appendChild(b);
    });
    topBar.appendChild(langToggle);

    if (hasCover) {
      const cover = el("div", "hero-cover has-image");
      cover.style.backgroundImage = `url('${data.coverImage}')`;
      cover.appendChild(topBar);
      hero.appendChild(cover);
    }

    const heroBody = el("div", "hero-body");
    if (!hasCover) heroBody.appendChild(topBar);

    const titleText = guestName
      ? `${UI[lang].welcomePrefix}, ${guestName} — ${t(data.name)}`
      : `${UI[lang].welcomePrefix} — ${t(data.name)}`;
    heroBody.appendChild(el("h1", "", titleText));
    heroBody.appendChild(el("p", "hero-subtitle", UI[lang].subtitle));

    const meta = el("div", "quick-meta");
    const mIn = el("div", "meta-box");
    mIn.appendChild(el("div", "meta-label", UI[lang].checkin));
    mIn.appendChild(el("div", "meta-value", data.checkinTime || "15:00+"));
    const mOut = el("div", "meta-box");
    mOut.appendChild(el("div", "meta-label", UI[lang].checkout));
    mOut.appendChild(el("div", "meta-value", data.checkoutTime || "11:00"));
    meta.appendChild(mIn);
    meta.appendChild(mOut);
    heroBody.appendChild(meta);
    hero.appendChild(heroBody);
    root.appendChild(hero);

    // QUICK ACTIONS
    const hasContact = Boolean(data.hostContactUrl || data.hostPhone);
    const actions = el("div", "actions-grid");
    if (!hasContact) {
      actions.style.gridTemplateColumns = "1fr";
    }
    const mapBtn = el("a", "btn btn-primary");
    mapBtn.href = data.mapsUrl || "#";
    mapBtn.target = "_blank";
    mapBtn.rel = "noopener";
    mapBtn.textContent = `📍 ${UI[lang].maps}`;
    actions.appendChild(mapBtn);

    if (hasContact) {
      const contactBtn = el("a", "btn");
      contactBtn.href = data.hostContactUrl || `tel:${data.hostPhone}`;
      if (contactBtn.href.startsWith("http")) {
        contactBtn.target = "_blank";
        contactBtn.rel = "noopener";
      }
      contactBtn.textContent = `💬 ${UI[lang].callHost}`;
      actions.appendChild(contactBtn);
    }
    root.appendChild(actions);

    // TAB 1: CHECK-IN
    const pCheckin = el(
      "div",
      `tab-panel${activeTab === "checkin" ? " active" : ""}`
    );
    pCheckin.appendChild(el("div", "section-title", UI[lang].stepsTitle));

    (data.steps || []).forEach((step, idx) => {
      const card = el("section", "card");
      const header = el("div", "step-header");
      header.appendChild(el("span", "step-num", String(idx + 1)));
      header.appendChild(el("h2", "step-title", t(step.title)));
      card.appendChild(header);

      card.appendChild(el("p", "step-text", t(step.text)));

      if (step.actionUrl && step.actionLabel) {
        const actionBtn = el("a", "step-action-btn", t(step.actionLabel));
        actionBtn.href = step.actionUrl;
        actionBtn.target = "_blank";
        actionBtn.rel = "noopener";
        card.appendChild(actionBtn);
      }

      if (step.copyValue) {
        card.appendChild(
          createCopyBox(t(step.copyLabel), t(step.copyValue), Boolean(step.isCode))
        );
      }

      if (step.isCodeStep) {
        const finalCode = dynamicCode || step.staticCode || "";
        if (finalCode) {
          card.appendChild(
            createCopyBox(t(step.codeLabel), finalCode, true, true)
          );
        } else {
          card.appendChild(
            createCopyBox(
              t(step.codeLabel),
              UI[lang].codeFallback,
              false,
              false
            )
          );
        }
      }

      if (step.images && step.images.length) {
        const grid = el("div", "photo-grid");
        step.images.forEach((p) => {
          grid.appendChild(
            createPhotoWrap(p.src, t(p.caption) || t(step.title))
          );
        });
        card.appendChild(grid);
      } else if (step.image) {
        card.appendChild(
          createPhotoWrap(step.image, t(step.caption) || t(step.title))
        );
      }

      if (step.tip) {
        card.appendChild(el("div", "callout", t(step.tip)));
      }

      pCheckin.appendChild(card);
    });

    function buildSpotCard(items) {
      const card = el("section", "card");
      items.forEach((spot) => {
        const row = el("div", "spot-item");
        const left = el("div", "spot-left");
        left.appendChild(el("span", "spot-icon", spot.icon || "📍"));
        const txt = el("div");
        txt.appendChild(el("div", "spot-name", t(spot.name)));
        if (spot.desc) txt.appendChild(el("div", "spot-desc", t(spot.desc)));
        left.appendChild(txt);
        row.appendChild(left);

        const linksWrap = el("div", "spot-links");
        if (spot.mapsUrl) {
          const a = el("a", "spot-link", UI[lang].mapsLink);
          a.href = spot.mapsUrl;
          a.target = "_blank";
          a.rel = "noopener";
          linksWrap.appendChild(a);
        }
        (spot.links || []).forEach((lnk) => {
          const a = el("a", "spot-link", t(lnk.label));
          a.href = lnk.url;
          if (lnk.url.startsWith("http")) {
            a.target = "_blank";
            a.rel = "noopener";
          }
          linksWrap.appendChild(a);
        });
        if (linksWrap.childNodes.length) {
          row.appendChild(linksWrap);
        }
        card.appendChild(row);
      });
      return card;
    }

    if (data.arrivalTransport && data.arrivalTransport.length) {
      pCheckin.appendChild(el("div", "section-title", UI[lang].transportTitle));
      pCheckin.appendChild(buildSpotCard(data.arrivalTransport));
    }

    root.appendChild(pCheckin);

    // TAB 2: HOUSE (Wi-Fi + Appliances/Rules)
    const pHouse = el(
      "div",
      `tab-panel${activeTab === "house" ? " active" : ""}`
    );
    if (data.wifi && (data.wifi.ssid || data.wifi.password)) {
      pHouse.appendChild(el("div", "section-title", UI[lang].wifiTitle));
      const wCard = el("section", "card");
      if (data.wifi.ssid) {
        wCard.appendChild(
          createCopyBox(UI[lang].wifiName, data.wifi.ssid, false)
        );
      }
      if (data.wifi.password) {
        wCard.appendChild(
          createCopyBox(UI[lang].wifiPass, data.wifi.password, true)
        );
      }
      pHouse.appendChild(wCard);
    }

    const visibleHouseItems = getVisibleHouseItems();

    if (visibleHouseItems.length) {
      pHouse.appendChild(el("div", "section-title", UI[lang].houseTipsTitle));
      const hCard = el("section", "card");
      visibleHouseItems.forEach((item, i) => {
        const det = el("details", "accordion");
        if (i === 0) det.open = true;
        const sum = el("summary");
        const left = el("span", "accordion-left");
        left.appendChild(el("span", "", item.icon || "•"));
        left.appendChild(el("span", "", t(item.title)));
        sum.appendChild(left);
        sum.appendChild(el("span", "accordion-chevron", "▾"));
        det.appendChild(sum);
        const body = el("div", "accordion-body");
        body.appendChild(el("p", "", t(item.text)));
        if (item.image) {
          body.appendChild(
            createPhotoWrap(item.image, t(item.caption) || t(item.title))
          );
        }
        det.appendChild(body);
        hCard.appendChild(det);
      });
      pHouse.appendChild(hCard);
    }
    root.appendChild(pHouse);

    // TAB 3: AREA
    const pArea = el(
      "div",
      `tab-panel${activeTab === "area" ? " active" : ""}`
    );
    function renderSpotGroup(title, items) {
      if (!items || !items.length) return;
      pArea.appendChild(el("div", "section-title", title));
      pArea.appendChild(buildSpotCard(items));
    }
    renderSpotGroup(UI[lang].areaEssentialsTitle, data.areaEssentials);
    renderSpotGroup(UI[lang].areaFoodTitle, data.areaFood);
    renderSpotGroup(UI[lang].transportTitle, data.arrivalTransport);
    root.appendChild(pArea);

    // TAB 4: CHECK-OUT
    const pOut = el(
      "div",
      `tab-panel${activeTab === "checkout" ? " active" : ""}`
    );
    pOut.appendChild(el("div", "section-title", UI[lang].checkoutTitle));
    const oCard = el("section", "card");
    const ul = el("ul", "checklist");
    (data.checkoutChecklist || []).forEach((c) => {
      const li = el("li");
      li.appendChild(el("span", "", c.icon || "✓"));
      li.appendChild(el("span", "", t(c.text)));
      ul.appendChild(li);
    });
    oCard.appendChild(ul);
    oCard.appendChild(el("div", "callout", UI[lang].needHelp));
    pOut.appendChild(oCard);
    root.appendChild(pOut);

    // BOTTOM NAV
    const nav = document.getElementById("bottom-nav");
    nav.innerHTML = "";
    const navInner = el("div", "bottom-nav-inner");
    [
      { id: "checkin", icon: "🔑", label: UI[lang].tabCheckin },
      { id: "house", icon: "🏡", label: UI[lang].tabHouse },
      { id: "area", icon: "🗺️", label: UI[lang].tabArea },
      { id: "checkout", icon: "🧳", label: UI[lang].tabCheckout },
    ].forEach((tab) => {
      const btn = el(
        "button",
        `nav-btn${activeTab === tab.id ? " active" : ""}`
      );
      btn.type = "button";
      const pill = el("span", "nav-pill");
      pill.appendChild(el("span", "nav-icon", tab.icon));
      btn.appendChild(pill);
      btn.appendChild(el("span", "", tab.label));
      btn.addEventListener("click", () => {
        activeTab = tab.id;
        history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}#${tab.id}`
        );
        window.scrollTo({ top: 0, behavior: "smooth" });
        render();
      });
      navInner.appendChild(btn);
    });
    nav.appendChild(navInner);
  }

  render();

  window.addEventListener("online", render);
  window.addEventListener("offline", render);

  // Register Service Worker and precache only this property's assets for offline use
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("../sw.js", { scope: "../" })
        .then((reg) => {
          const urls = new Set([
            window.location.pathname,
            "./index.html",
            "./data.js",
            "./manifest.webmanifest",
            "../shared/style.css",
            "../shared/app.js",
            "../shared/icon-192.png",
          ]);
          if (data.coverImage) urls.add(data.coverImage);
          (data.steps || []).forEach((s) => {
            if (s.image) urls.add(s.image);
            (s.images || []).forEach((p) => {
              if (p.src) urls.add(p.src);
            });
          });
          getVisibleHouseItems().forEach((item) => {
            if (item.image) urls.add(item.image);
          });

          const sendPrecache = (sw) => {
            if (sw) sw.postMessage({ type: "PRECACHE_URLS", urls: [...urls] });
          };
          if (reg.active) sendPrecache(reg.active);
          if (reg.installing) {
            reg.installing.addEventListener("statechange", (e) => {
              if (e.target.state === "activated") sendPrecache(e.target);
            });
          }
          if (reg.waiting) sendPrecache(reg.waiting);
        })
        .catch(() => {});
    });
  }
})();
