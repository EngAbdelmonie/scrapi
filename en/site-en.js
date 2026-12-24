/* Rakidly English (LTR) shared script.
   Full English behaviour for every /en/ page: mobile menu / More + Escape,
   search + category filter together with an empty-state message, lot detail
   with a live countdown and simulated bidding that updates the checkout
   amount and summary together, registration + deal-completion forms with
   mobile/email validation and field-linked English errors, source-tagged
   WhatsApp buttons with no false receipt claim, an English cookie banner
   (GA4 only after consent, relative privacy link), and toast messages.
   Illustrative demo lots only, pilot-safe categories.
   Every block is guarded so pages without that section still run cleanly. */
(function () {
  "use strict";

  var CONFIG = { WHATSAPP: "201156307605", EMAIL: "" };
  var WA_SOURCE = "I am coming from the Rakidly English page";

  function $(id) { return document.getElementById(id); }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function scrollToEl(el) {
    if (!el) return;
    try { el.scrollIntoView({ behavior: "smooth", block: "center" }); }
    catch (e) { el.scrollIntoView(); }
  }

  /* ---------- Toast ---------- */
  var toastEl = $("toast");
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3800);
  }

  /* ---------- Source-tagged send actions (WhatsApp / copy / download) ---------- */
  function sendActions(containerId, text, filename) {
    var c = $(containerId);
    if (!c) return;
    c.innerHTML = "";
    function mk(label, cls) {
      var a = document.createElement("a");
      a.className = "btn " + cls + " btn-sm";
      a.textContent = label;
      a.target = "_blank";
      a.rel = "noopener";
      return a;
    }
    if (CONFIG.WHATSAPP) {
      var wa = mk("Send via WhatsApp", "btn-green");
      wa.href = "https://wa.me/" + CONFIG.WHATSAPP + "?text=" + encodeURIComponent(text);
      c.appendChild(wa);
    }
    if (CONFIG.EMAIL) {
      var em = mk("Send by email", "btn-ghost");
      em.href = "mailto:" + CONFIG.EMAIL +
        "?subject=" + encodeURIComponent("Rakidly request") +
        "&body=" + encodeURIComponent(text);
      c.appendChild(em);
    }
    var dl = document.createElement("button");
    dl.type = "button";
    dl.className = "btn btn-ghost btn-sm";
    dl.textContent = "Download request (text file)";
    dl.addEventListener("click", function () {
      var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    });
    c.appendChild(dl);
  }

  function copyText(text, okMsg) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { toast(okMsg); },
        function () { toast("Automatic copy failed — the summary is shown on screen."); }
      );
    } else {
      toast("The summary is shown on screen in the confirmation card.");
    }
  }

  /* ---------- Field errors (linked to their fields) ---------- */
  function setFieldError(id, msg) {
    var f = $(id), e = $(id + "-error");
    if (f) f.setAttribute("aria-invalid", msg ? "true" : "false");
    if (e) { e.textContent = msg || ""; e.hidden = !msg; }
    return f;
  }
  ["coLot", "coName", "coAmountInput", "coPhone",
   "fCompany", "fCR", "fCity", "fCat", "fPhone", "fContact", "fEmail"
  ].forEach(function (id) {
    var f = $(id);
    if (f) {
      f.addEventListener("input", function () { setFieldError(id, ""); });
      f.addEventListener("change", function () { setFieldError(id, ""); });
    }
  });

  function validMobile(phone) {
    var d = String(phone || "").replace(/[\s\-()]/g, "");
    return /^05\d{8}$/.test(d) ||
           /^\+9665\d{8}$/.test(d) ||
           /^009665\d{8}$/.test(d) ||
           /^\+\d{8,15}$/.test(d);
  }
  function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }
  var ERR = {
    required: "This field is required.",
    summary: "Please complete the highlighted fields, then try again.",
    company: "Please enter your company name.",
    cr: "Please enter a valid commercial registration number.",
    mobile: "Please enter a valid mobile number (for example 05xxxxxxxx or +9665xxxxxxxx).",
    email: "Please enter a valid email address, or leave it empty.",
    amount: "Please enter the amount in Saudi riyals, numbers only.",
    deal: "Please choose a deal from the list."
  };

  /* ---------- Mobile menu / More + Escape ---------- */
  var header = $("siteHeader") || document.querySelector("header");
  var menuBtn = $("menuBtn");
  var moreBtn = $("moreBtn");
  function setMenu(open) {
    if (!header) return;
    header.classList.toggle("open", open);
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    if (moreBtn) moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function toggleMenu() {
    if (!header) return;
    var open = !header.classList.contains("open");
    setMenu(open);
    if (open) window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (menuBtn) menuBtn.addEventListener("click", toggleMenu);
  if (moreBtn) moreBtn.addEventListener("click", toggleMenu);
  if (header) {
    header.querySelectorAll(".mobile-menu a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
  }
  /* Details-based More panel used on the other English pages */
  document.querySelectorAll(".more-menu").forEach(function (d) {
    d.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { d.removeAttribute("open"); });
    });
  });

  /* ---------- Seller / Buyer toggle (illustrative dashboard) ---------- */
  var roles = {
    seller: {
      title: "Seller dashboard — illustrative",
      cards: [["12", "active listings now"], ["48", "price offers this week"], ["96%", "deal completion rate"]],
      note: "Follow price offers, auctions and payments moment by moment from one place. (Figures are illustrative for the pre-launch stage.)",
      points: [
        ["01", "Flexible dealing", "Sell at a fixed price or open an auction — you set the method and the minimum price."],
        ["02", "Wider reach", "Your listing reaches the network of verified traders and recyclers across Egypt, the Gulf and the world."],
        ["03", "The right match", "We match your material with the right buyer as fast as possible, and surface your listings to those who ask for them."]
      ]
    },
    buyer: {
      title: "Buyer dashboard — illustrative",
      cards: [["300+", "new listings weekly"], ["8", "main categories"], ["360°", "viewing at launch"]],
      note: "Follow the auctions you join, payment requests and receipt step by step from one place. (Figures are illustrative for the pre-launch stage.)",
      points: [
        ["01", "Accurately classified material", "Every listing is reviewed and classified by type and purity grade, so you buy what actually arrives."],
        ["02", "View before you move", "Photos, 360° viewing at launch and weight reports save you wasted inspection trips."],
        ["03", "The right match", "Instant alerts when listings matching the materials and quantities you usually request are published."]
      ]
    }
  };
  var rolePoints = $("rolePoints");
  var tabSeller = $("tabSeller"), tabBuyer = $("tabBuyer");
  function renderRole(key) {
    var r = roles[key];
    if (rolePoints) {
      rolePoints.innerHTML = r.points.map(function (p) {
        return '<div class="role-point"><span class="n">' + p[0] + "</span><div><h3>" +
          p[1] + "</h3><p>" + p[2] + "</p></div></div>";
      }).join("");
    }
    if ($("dashTitle")) $("dashTitle").textContent = r.title;
    if ($("dashA")) { $("dashA").textContent = r.cards[0][0]; $("dashALabel").textContent = r.cards[0][1]; }
    if ($("dashB")) { $("dashB").textContent = r.cards[1][0]; $("dashBLabel").textContent = r.cards[1][1]; }
    if ($("dashC")) { $("dashC").textContent = r.cards[2][0]; $("dashCLabel").textContent = r.cards[2][1]; }
    if ($("dashNote")) $("dashNote").textContent = r.note;
  }
  function setRole(key) {
    if (tabSeller) {
      tabSeller.classList.toggle("active", key === "seller");
      tabSeller.setAttribute("aria-selected", key === "seller" ? "true" : "false");
    }
    if (tabBuyer) {
      tabBuyer.classList.toggle("active", key === "buyer");
      tabBuyer.setAttribute("aria-selected", key === "buyer" ? "true" : "false");
    }
    renderRole(key);
  }
  if (tabSeller) tabSeller.addEventListener("click", function () { setRole("seller"); });
  if (tabBuyer) tabBuyer.addEventListener("click", function () { setRole("buyer"); });
  if (rolePoints) renderRole("seller");

  /* ---------- Illustrative demo lots (no batteries / hazardous) ---------- */
  var H = 3600, M = 60;
  var lots = [
    { id: 1, cat: "iron",      kind: "Iron & steel",     img: "../images/iron.webp",      alt: "Pile of iron and steel scrap",                 title: "Heavy iron scrap — structure and factory equipment offcuts", qty: "120 tonnes",  city: "Jubail", bid: 68400,  bids: 14, endsIn: 5 * H + 42 * M },
    { id: 2, cat: "copper",    kind: "Copper",           img: "../images/copper.webp",    alt: "Copper scrap wires",                           title: "Grade-one stripped copper wires — compressed bales",        qty: "8 tonnes",    city: "Riyadh", bid: 41200,  bids: 23, endsIn: 2 * H + 15 * M },
    { id: 3, cat: "equipment", kind: "Equipment",        img: "../images/equipment.webp", alt: "Used excavators and heavy equipment",          title: "Batch of used excavators and heavy equipment — 6 machines", qty: "6 machines",  city: "Jeddah", bid: 385000, bids: 9,  endsIn: 26 * H + 5 * M },
    { id: 4, cat: "iron",      kind: "Iron & steel",     img: "../images/iron.webp",      alt: "Pile of rebar and structure scrap",            title: "Rebar and structure scrap — construction site batch",       qty: "65 tonnes",   city: "Dammam", bid: 51200,  bids: 7,  endsIn: 8 * H + 51 * M },
    { id: 5, cat: "aluminum",  kind: "Aluminium",        img: "../images/aluminum.webp",  alt: "Aluminium profile scrap at a recycling facility", title: "Aluminium profiles and cast pieces — window factory scrap", qty: "22 tonnes", city: "Riyadh", bid: 96300,  bids: 17, endsIn: 13 * H + 28 * M },
    { id: 6, cat: "plastic",   kind: "Plastic",          img: "../images/plastic.webp",   alt: "Compressed plastic bales sorted by colour",    title: "Compressed plastic bales sorted by colour",                 qty: "40 tonnes",   city: "Yanbu",  bid: 18400,  bids: 6,  endsIn: 31 * H + 44 * M },
    { id: 7, cat: "cables",    kind: "Cables",           img: "../images/cables.webp",    alt: "Coloured electrical cable scrap",              title: "Dismantled project power cables — original insulation",     qty: "11 tonnes",   city: "Dammam", bid: 54750,  bids: 19, endsIn: 4 * H + 7 * M },
    { id: 8, cat: "surplus",   kind: "Warehouse surplus", img: "../images/surplus.webp",  alt: "Goods and spare parts inside a warehouse",     title: "Warehouse surplus of spare parts and fittings — full batch sale", qty: "Full batch", city: "Jeddah", bid: 73000, bids: 8, endsIn: 19 * H + 33 * M }
  ];
  var now0 = Date.now();
  lots.forEach(function (l) { l.endsAt = now0 + l.endsIn * 1000; l.mine = false; });
  function lotById(id) {
    return lots.filter(function (l) { return String(l.id) === String(id); })[0] || null;
  }

  var grid = $("lotsGrid");
  var pinSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>';
  var scaleSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M5 7l7-4 7 4M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zM19 7l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z"/></svg>';

  function renderLots() {
    if (!grid) return;
    grid.innerHTML = lots.map(function (l) {
      return '<article class="lot' + (l.mine ? " winning" : "") + '" data-cat="' + l.cat + '" data-id="' + l.id + '">'
        + '<div class="ph"><img src="' + l.img + '" alt="' + l.alt + '" width="800" height="533" loading="lazy" />'
        + '<span class="kind">' + l.kind + "</span>"
        + '<span class="timer">Ends in <b data-countdown="' + l.id + '">--:--:--</b></span></div>'
        + '<div class="lot-body"><h3>' + l.title + "</h3>"
        + '<div class="lot-meta"><span>' + scaleSvg + " " + l.qty + "</span><span>" + pinSvg + " " + l.city + "</span><span>" + l.bids + " bids</span></div>"
        + '<span class="demo-badge">Demo listing — illustrative simulation, pre-launch</span>'
        + '<span class="mine">You currently hold the highest bid</span>'
        + '<div class="lot-bid"><div><small>Highest bid (illustrative)</small><b>SAR ' + fmt(l.bid) + "</b></div>"
        + '<button class="btn btn-green btn-sm" data-bid="' + l.id + '" type="button">Bid now</button></div>'
        + '<button class="lot-detail-btn" data-detail="' + l.id + '" type="button" aria-label="View details: ' + l.title + '">View details</button>'
        + "</div></article>";
    }).join("");
  }

  /* ---------- Search + filter together, with empty-state message ---------- */
  var currentFilter = "all";
  var currentQuery = "";
  function applyFilter(f) {
    if (typeof f === "string") currentFilter = f;
    if (!grid) return;
    var visible = 0;
    var q = currentQuery.toLowerCase();
    grid.querySelectorAll(".lot").forEach(function (card) {
      var lot = lotById(card.getAttribute("data-id"));
      var hay = lot
        ? (lot.kind + " " + lot.title + " " + lot.qty + " " + lot.city).toLowerCase()
        : card.textContent.toLowerCase();
      var show = (currentFilter === "all" || card.getAttribute("data-cat") === currentFilter)
        && (!q || hay.indexOf(q) !== -1);
      card.classList.toggle("hidden-lot", !show);
      if (show) visible += 1;
    });
    document.querySelectorAll("#lotFilters button").forEach(function (b) {
      var on = b.getAttribute("data-filter") === currentFilter;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var empty = $("lotsEmpty");
    if (empty) empty.hidden = visible !== 0;
  }
  window.__rakidlySearch = function (q) {
    currentQuery = String(q || "").trim();
    applyFilter();
  };
  var lotFilters = $("lotFilters");
  if (lotFilters) {
    lotFilters.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-filter]");
      if (b) applyFilter(b.getAttribute("data-filter"));
    });
  }
  document.querySelectorAll(".cat[data-filter]").forEach(function (c) {
    c.addEventListener("click", function () {
      applyFilter(c.getAttribute("data-filter"));
      var a = $("auctions");
      if (a) { try { a.scrollIntoView({ behavior: "smooth" }); } catch (err) { a.scrollIntoView(); } }
    });
  });
  var heroForm = $("heroSearch"), heroInput = $("heroSearchInput");
  if (heroForm && heroInput) {
    heroForm.addEventListener("submit", function (e) {
      e.preventDefault();
      window.__rakidlySearch(heroInput.value);
      var a = $("auctions");
      if (a) { try { a.scrollIntoView({ behavior: "smooth" }); } catch (err) { a.scrollIntoView(); } }
    });
    heroInput.addEventListener("input", function () {
      window.__rakidlySearch(heroInput.value);
    });
  }

  /* ---------- Live countdowns (cards + open detail) ---------- */
  function countdownText(lot) {
    var s = Math.max(0, Math.floor((lot.endsAt - Date.now()) / 1000));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return p(h) + ":" + p(m) + ":" + p(ss);
  }
  var detail = $("lotDetail");
  var currentDetailId = null;
  function tick() {
    if (grid) {
      lots.forEach(function (l) {
        var el = grid.querySelector('[data-countdown="' + l.id + '"]');
        if (el) el.textContent = countdownText(l);
      });
    }
    if (detail && detail.classList.contains("show") && currentDetailId) {
      var lot = lotById(currentDetailId);
      if (lot && $("ldMeta")) {
        $("ldMeta").textContent = lot.bids + " bids · Ends in " + countdownText(lot);
      }
      if (lot && $("ldBid")) $("ldBid").textContent = "SAR " + fmt(lot.bid);
    }
  }

  /* ---------- Lot detail ---------- */
  function fillDetail(lot) {
    if (!lot || !detail) return;
    currentDetailId = lot.id;
    if ($("ldImg")) { $("ldImg").src = lot.img; $("ldImg").alt = lot.alt; }
    if ($("ldTitle")) $("ldTitle").textContent = lot.title;
    if ($("ldKind")) $("ldKind").textContent = lot.kind;
    if ($("ldQty")) $("ldQty").textContent = lot.qty + " (settled on certified weighbridge weight)";
    if ($("ldCity")) $("ldCity").textContent = lot.city;
    if ($("ldBid")) $("ldBid").textContent = "SAR " + fmt(lot.bid);
    if ($("ldMeta")) $("ldMeta").textContent = lot.bids + " bids · Ends in " + countdownText(lot);
  }
  function openDetail(id) {
    var lot = lotById(id);
    if (!lot || !detail) return;
    fillDetail(lot);
    detail.classList.add("show");
    try { detail.scrollIntoView({ behavior: "smooth" }); } catch (e) { detail.scrollIntoView(); }
  }
  function closeDetail(refocus) {
    if (!detail) return;
    detail.classList.remove("show");
    if (refocus && grid && currentDetailId) {
      var back = grid.querySelector('[data-detail="' + currentDetailId + '"]');
      if (back) back.focus();
    }
  }
  if ($("ldClose")) $("ldClose").addEventListener("click", function () { closeDetail(true); });

  /* ---------- Payment methods ---------- */
  var payMethods = {
    wallet:   { label: "Deal escrow", title: "Deal escrow — through a licensed partner",
                text: "Pay the deal value by any method; it is held with a SAMA-licensed payment partner — Rakidly never holds client funds — and released to the seller only after you confirm receipt and weight.",
                step1: "Held in the licensed partner escrow as soon as payment completes — Rakidly never holds client funds." },
    mada:     { label: "mada", title: "mada — Saudi bank card",
                text: "Pay directly with a mada card from any Saudi bank — the fastest and most used method inside the Kingdom.",
                step1: "Your bank confirms the transaction, then the value is held in the licensed partner escrow at once." },
    applepay: { label: "Apple Pay", title: "Apple Pay — one-tap payment",
                text: "Pay from iPhone or Mac with fingerprint or Face ID — no card details to enter every time.",
                step1: "Confirm with fingerprint or Face ID, and the value is held in the licensed partner escrow at once." },
    cards:    { label: "Visa / Mastercard", title: "Visa / Mastercard — international cards",
                text: "International credit and debit cards — suitable for companies and traders inside and outside the Kingdom.",
                step1: "The card issuer authorises the transaction, then the value is held in the licensed partner escrow." },
    stcpay:   { label: "STC Pay", title: "STC Pay — digital wallet",
                text: "Pay from your STC Pay digital wallet with your mobile number — confirmed straight from the wallet app.",
                step1: "A confirmation request arrives in the STC Pay app; once accepted, the value is held in escrow." },
    bank:     { label: "Bank transfer IBAN", title: "Bank transfer — for large deals",
                text: "Transfer the deal value to the escrow account with the licensed payment partner by IBAN — best for large deals and industrial assets.",
                step1: "You receive the escrow IBAN and deal reference on your mobile — transfer with the reference stated, and the transfer is matched within one business day." }
  };
  var currentPay = "wallet";
  function setPay(key) {
    if (!payMethods[key]) return;
    currentPay = key;
    var m = payMethods[key];
    document.querySelectorAll("#payGrid .pay-card").forEach(function (c) {
      var on = c.getAttribute("data-pay") === key;
      c.classList.toggle("selected", on);
      c.setAttribute("aria-checked", on ? "true" : "false");
    });
    if ($("payDetailTitle")) $("payDetailTitle").textContent = m.title;
    if ($("payDetailText")) $("payDetailText").textContent = m.text;
    if ($("payStep1")) $("payStep1").textContent = m.step1;
    if ($("coMethodLabel")) $("coMethodLabel").textContent = m.label;
    if ($("coMethod")) $("coMethod").value = key;
  }
  var payGrid = $("payGrid");
  if (payGrid) {
    payGrid.addEventListener("click", function (e) {
      var c = e.target.closest("[data-pay]");
      if (c) setPay(c.getAttribute("data-pay"));
    });
  }
  if ($("coMethod")) {
    $("coMethod").addEventListener("change", function () { setPay(this.value); });
  }

  /* ---------- Checkout: amount + summary stay in sync with bidding ---------- */
  var coLot = $("coLot");
  var lastPay = null; /* {ref, lotId, name, phone, method} once a request is prepared */
  function currentLot() {
    if (!coLot) return lots[0];
    return lotById(coLot.value) || lots[0];
  }
  function syncAmount() {
    var lot = currentLot();
    if ($("coAmount")) $("coAmount").textContent = fmt(lot.bid);
    if ($("coAmountInput")) $("coAmountInput").value = String(lot.bid);
  }
  function paySummaryText() {
    if (!lastPay) return "";
    var lot = lotById(lastPay.lotId) || lots[0];
    var m = payMethods[lastPay.method] || payMethods.wallet;
    return WA_SOURCE + "\nDeal-completion request — Rakidly\nReference: " + lastPay.ref
      + "\nDeal: " + lot.kind + " — " + lot.title
      + "\nQuantity: " + lot.qty + " · City: " + lot.city
      + "\nAmount to hold in escrow: SAR " + fmt(lot.bid)
      + "\nPreferred payment method at launch: " + m.label
      + "\nPaying company: " + lastPay.name
      + "\nMobile: " + lastPay.phone;
  }
  function refreshPaySummary() {
    if (!lastPay) return;
    var text = paySummaryText();
    if ($("paySummary")) {
      $("paySummary").textContent = text
        + "\n\nReady — press send on WhatsApp so your request reaches us. "
        + "Pre-launch stage: no amount has been charged. At official launch the value is held "
        + "with a SAMA-licensed payment partner — Rakidly never holds client funds — and is "
        + "released to the seller only after you confirm receipt and weight from your account.";
    }
    sendActions("paySend", text, "rakidly-deal-request.txt");
  }
  function syncCheckout() {
    if (coLot) {
      Array.prototype.forEach.call(coLot.options, function (opt) {
        var l = lotById(opt.value);
        if (l) opt.textContent = l.kind + " — " + l.title + " · Highest bid SAR " + fmt(l.bid);
      });
    }
    syncAmount();
    refreshPaySummary();
  }
  if (coLot) {
    lots.forEach(function (l) {
      var opt = document.createElement("option");
      opt.value = l.id;
      opt.textContent = l.kind + " — " + l.title + " · Highest bid SAR " + fmt(l.bid);
      coLot.appendChild(opt);
    });
    coLot.addEventListener("change", function () { syncAmount(); });
  }
  if ($("coAmountInput")) {
    $("coAmountInput").addEventListener("input", function () {
      var n = parseInt(String(this.value).replace(/[^\d]/g, ""), 10);
      if ($("coAmount")) $("coAmount").textContent = isNaN(n) ? "0" : fmt(n);
    });
  }

  /* ---------- Simulated bidding ---------- */
  function placeBid(id) {
    var lot = lotById(id);
    if (!lot) return;
    var step = lot.bid >= 100000 ? 5000 : (lot.bid >= 50000 ? 1000 : 500);
    lot.bid += step;
    lot.bids += 1;
    lot.mine = true;
    var extended = false;
    if (lot.endsAt - Date.now() < 30000) { lot.endsAt = Date.now() + 30000; extended = true; }
    renderLots();
    applyFilter();
    tick();
    if (detail && detail.classList.contains("show") && String(currentDetailId) === String(lot.id)) {
      fillDetail(lot);
    }
    syncCheckout();
    toast("Illustrative simulated bid: SAR " + fmt(lot.bid) + " — you are now highest on “" + lot.kind + "”"
      + (extended ? ". Anti-sniping: the auction was extended by 30 seconds." : "."));
  }
  if (grid) {
    grid.addEventListener("click", function (e) {
      var bidBtn = e.target.closest("[data-bid]");
      if (bidBtn) { placeBid(bidBtn.getAttribute("data-bid")); return; }
      var db = e.target.closest("[data-detail]");
      if (db) { openDetail(db.getAttribute("data-detail")); return; }
      var card = e.target.closest(".lot");
      if (card) openDetail(card.getAttribute("data-id"));
    });
  }
  if ($("ldBidBtn")) {
    $("ldBidBtn").addEventListener("click", function () {
      if (currentDetailId) placeBid(currentDetailId);
    });
  }

  renderLots();
  applyFilter();
  tick();
  setInterval(tick, 1000);
  syncAmount();
  var hashMatch = (location.hash || "").match(/^#lot-(\d+)$/);
  if (hashMatch && detail) {
    var hashLot = lotById(hashMatch[1]);
    if (hashLot) {
      fillDetail(hashLot);
      detail.classList.add("show");
      setTimeout(function () { detail.scrollIntoView(); }, 60);
    }
  }

  /* ---------- Deal-completion form ---------- */
  var checkoutForm = $("checkoutForm");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var lot = currentLot();
      var name = $("coName") ? $("coName").value.trim() : "";
      var amountRaw = $("coAmountInput") ? $("coAmountInput").value.trim() : "";
      var amount = parseInt(amountRaw.replace(/[^\d]/g, ""), 10);
      var phone = $("coPhone") ? $("coPhone").value.trim() : "";
      var bad = [];
      if (!coLot || !coLot.value) bad.push(["coLot", ERR.deal]);
      if (!name) bad.push(["coName", ERR.company]);
      if (!amountRaw || isNaN(amount) || amount <= 0 || /[^\d,\s]/.test(amountRaw)) {
        bad.push(["coAmountInput", ERR.amount]);
      }
      if (!phone) bad.push(["coPhone", ERR.required]);
      else if (!validMobile(phone)) bad.push(["coPhone", ERR.mobile]);
      ["coLot", "coName", "coAmountInput", "coPhone"].forEach(function (id) {
        var hit = bad.filter(function (b) { return b[0] === id; })[0];
        setFieldError(id, hit ? hit[1] : "");
      });
      if (bad.length) {
        toast(ERR.summary);
        var first = $(bad[0][0]);
        if (first) first.focus();
        return;
      }
      lastPay = {
        ref: "SCP-PAY-" + Math.floor(100000 + Math.random() * 900000),
        lotId: lot.id, name: name, phone: phone, method: currentPay
      };
      refreshPaySummary();
      var done = $("payDone");
      if (done) { done.classList.add("show"); scrollToEl(done); }
      toast("Ready — press send on WhatsApp so your request reaches us. Reference " +
        lastPay.ref + ", SAR " + fmt(lot.bid) + " — no amount is charged before launch.");
    });
  }
  if ($("copyPay")) {
    $("copyPay").addEventListener("click", function () {
      copyText(paySummaryText(), "Deal request summary copied.");
    });
  }

  /* ---------- Store buttons ---------- */
  document.querySelectorAll(".store-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      toast("The Rakidly app launches soon on " + b.getAttribute("data-store") +
        " — register your company and the download link will reach you at launch.");
    });
  });

  /* ---------- Registration form ---------- */
  var regButtons = [
    { el: $("regSeller"), value: "Seller" },
    { el: $("regBuyer"), value: "Buyer" },
    { el: $("regBoth"), value: "Both" }
  ];
  var accountType = "Seller";
  function setAccount(value) {
    accountType = value;
    regButtons.forEach(function (b) {
      if (!b.el) return;
      var on = b.value === value;
      b.el.classList.toggle("active", on);
      b.el.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  regButtons.forEach(function (b) {
    if (b.el) b.el.addEventListener("click", function () { setAccount(b.value); });
  });

  var lastRegSummary = "";
  var regForm = $("regForm");
  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var company = $("fCompany") ? $("fCompany").value.trim() : "";
      var cr = $("fCR") ? $("fCR").value.trim() : "";
      var city = $("fCity") ? $("fCity").value : "";
      var activity = $("fCat") ? $("fCat").value : "";
      var contact = $("fContact") ? $("fContact").value.trim() : "";
      var phone = $("fPhone") ? $("fPhone").value.trim() : "";
      var email = $("fEmail") ? $("fEmail").value.trim() : "";
      var qty = $("fQty") ? $("fQty").value.trim() : "";
      var materials = [];
      if ($("fMatIron") && $("fMatIron").checked) materials.push("Iron & steel");
      if ($("fMatAlu") && $("fMatAlu").checked) materials.push("Aluminium");

      var bad = [];
      if (!company) bad.push(["fCompany", ERR.company]);
      if (!cr || !/^\d{8,15}$/.test(cr.replace(/[\s-]/g, ""))) bad.push(["fCR", ERR.cr]);
      if (!city) bad.push(["fCity", ERR.required]);
      if (!activity) bad.push(["fCat", ERR.required]);
      if (!contact) bad.push(["fContact", ERR.required]);
      if (!phone) bad.push(["fPhone", ERR.required]);
      else if (!validMobile(phone)) bad.push(["fPhone", ERR.mobile]);
      if (email && !validEmail(email)) bad.push(["fEmail", ERR.email]);
      ["fCompany", "fCR", "fCity", "fCat", "fContact", "fPhone", "fEmail"].forEach(function (id) {
        var hit = bad.filter(function (b) { return b[0] === id; })[0];
        setFieldError(id, hit ? hit[1] : "");
      });
      if (bad.length) {
        toast(ERR.summary);
        var first = $(bad[0][0]);
        if (first) first.focus();
        return;
      }
      var regRef = "SCR-REG-" + Math.floor(100000 + Math.random() * 900000);
      lastRegSummary = WA_SOURCE + "\nCompany registration for the Rakidly pilot"
        + "\nReference: " + regRef
        + "\nRegistering as: " + accountType
        + "\nCompany: " + company
        + "\nCommercial registration (CR): " + cr
        + "\nCity: " + city
        + "\nBusiness activity: " + activity
        + (materials.length ? "\nMaterials of interest: " + materials.join(", ") : "")
        + "\nContact person: " + contact
        + "\nMobile: " + phone
        + (email ? "\nEmail: " + email : "")
        + (qty ? "\nEstimated monthly quantity: " + qty : "");
      if ($("regSummary")) {
        $("regSummary").textContent = lastRegSummary
          + "\n\nReady — press send on WhatsApp so your registration reaches us. "
          + "Nothing has been sent to a Rakidly server yet; we will notify you when trading opens.";
      }
      var done = $("regDone");
      if (done) { done.classList.add("show"); scrollToEl(done); }
      toast("Ready — press send on WhatsApp so your registration reaches us. Your reference is " + regRef + ".");
      sendActions("regSend", lastRegSummary, "rakidly-registration.txt");
    });
  }
  if ($("copyReg")) {
    $("copyReg").addEventListener("click", function () {
      copyText(lastRegSummary, "Registration summary copied.");
    });
  }

  /* ---------- Cookie banner (English; GA4 only after consent) ---------- */
  var GA_ID = "G-QKCS24SZ2D";
  var CONSENT_KEY = "cookie-consent-analytics"; /* shared with the site consent script */
  function loadGA() {
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
  }
  function clearAnalyticsCookies() {
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (/^(_ga|_gid|_gat)/.test(name)) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=." + location.hostname;
      }
    });
  }
  function showCookieBanner() {
    var old = $("cookie-banner");
    if (old) old.remove();
    var d = document.createElement("div");
    d.id = "cookie-banner";
    d.setAttribute("role", "region");
    d.setAttribute("aria-label", "Cookie consent");
    var p = document.createElement("p");
    p.innerHTML = "We use analytics cookies (Google Analytics GA4) only with your consent, " +
      "to understand visits in aggregate and improve the site. No advertising cookies, " +
      "and we never sell your data. Read our " +
      '<a href="privacy.html">Privacy policy</a>.';
    var actions = document.createElement("div");
    actions.className = "cb-actions";
    var agree = document.createElement("button");
    agree.type = "button";
    agree.className = "cb-agree";
    agree.textContent = "Agree";
    var refuse = document.createElement("button");
    refuse.type = "button";
    refuse.className = "cb-refuse";
    refuse.textContent = "Refuse";
    agree.addEventListener("click", function () {
      try { localStorage.setItem(CONSENT_KEY, "granted"); } catch (e) {}
      d.remove();
      loadGA();
      toast("Thank you — analytics cookies are on. You can change this any time from Cookie settings.");
    });
    refuse.addEventListener("click", function () {
      try { localStorage.setItem(CONSENT_KEY, "denied"); } catch (e) {}
      clearAnalyticsCookies();
      d.remove();
      toast("Analytics cookies are off. The site keeps working in full.");
    });
    actions.appendChild(agree);
    actions.appendChild(refuse);
    d.appendChild(p);
    d.appendChild(actions);
    document.body.appendChild(d);
    return d;
  }
  if (!window.openCookieSettings) {
    window.openCookieSettings = function () { showCookieBanner(); return false; };
  }
  ["cookieSettings", "cookieSettingsMore"].forEach(function (id) {
    var link = $(id);
    if (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        showCookieBanner();
      });
    }
  });
  var savedConsent = null;
  try { savedConsent = localStorage.getItem(CONSENT_KEY); } catch (e) {}
  if (savedConsent === "granted") {
    loadGA();
  } else if (savedConsent !== "denied") {
    showCookieBanner();
  }

  /* ---------- Escape: detail, More panel, mobile menu ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (detail && detail.classList.contains("show")) { closeDetail(true); return; }
    var openMore = document.querySelector(".more-menu[open]");
    if (openMore) { openMore.removeAttribute("open"); return; }
    if (header && header.classList.contains("open")) {
      setMenu(false);
      if (menuBtn) menuBtn.focus();
    }
  });
})();
