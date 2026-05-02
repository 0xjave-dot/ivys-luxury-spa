
/* ================================================================
   MASSAGE BY IVY — index.js (Static / InfinityFree version)
   With individual Flutterwave payment links per service
================================================================ */
"use strict";

/* ─── CONFIG — UPDATE THESE ────────────────────────────────── */
const ADMIN_PASSWORD = "Ivvy2026";        // Change this!
const WA_NUMBER      = "2349000000000";     // Replace with Ivy's WhatsApp number (no +)

/* ─── SERVICES DATA with individual payment links ──────────── */
// Add your Flutterwave payment links for each service
const SERVICES = [
  { id:1,  name:"Nuru Massage",                               description:"A deeply relaxing full-body massage using a special nuru gel.",                                                                      basePrice:250000,   promoPrice:130000, category:"massage",       durationMinutes:90, isHourly:false, paymentLink:"https://flutterwave.com/pay/tnmhohlk0rpg" },
  { id:2,  name:"Tantric Massage",                            description:"A sensual, mindful massage experience that awakens the senses.",                                                                     basePrice:250000,   promoPrice:130000, category:"massage",       durationMinutes:90, isHourly:false, paymentLink:"https://flutterwave.com/pay/pb8hs4iimejp" },
  { id:3,  name:"Erotic Massage",                             description:"A luxurious, intimate massage tailored to your desires.",                                                                            basePrice:250000,   promoPrice:130000, category:"massage",       durationMinutes:90, isHourly:false, paymentLink:"https://flutterwave.com/pay/sunphyhr8qom" },
  { id:4,  name:"Reflexology Massage",                        description:"Targeted pressure-point therapy for deep relaxation and balance.",                                                                   basePrice:150000,   promoPrice:130000, category:"massage",       durationMinutes:60, isHourly:false, paymentLink:"https://flutterwave.com/pay/9ycjegwau0mj" },
  { id:5,  name:"Hot Stone Massage",                          description:"Smooth, heated stones melt tension and soothe the body.",                                                                           basePrice:150000,   promoPrice:130000, category:"massage",       durationMinutes:75, isHourly:false, paymentLink:"https://flutterwave.com/pay/hfihonkdttrs" },
  { id:6,  name:"Soapy Massage",                              description:"An indulgent, lather-rich massage experience in warm suds.",                                                                        basePrice:300000,   promoPrice:130000, category:"massage",       durationMinutes:90, isHourly:false, paymentLink:"https://flutterwave.com/pay/spyaw32fvr9s" },
  { id:7,  name:"Massage with Happy Endings",                 description:"A premium massage experience completed with a blissful happy ending.",                                                               basePrice:500000,   category:"massage",       durationMinutes:90, isHourly:false, paymentLink:"https://flutterwave.com/pay/vwthzogn3fop" },
  { id:8,  name:"Massage and Head",                           description:"A sensual full-body massage paired with a spul-sucking round of oral sex.",                                                               basePrice:300000,   category:"massage",       durationMinutes:90, isHourly:false, paymentLink:"https://flutterwave.com/pay/mewlvubqqghf" },
  { id:9,  name:"Genital Care Service",                       description:"Intimate grooming and therapeutic care service.",                                                                                    basePrice:150000,   category:"specialty",     durationMinutes:60, isHourly:false, paymentLink:"https://flutterwave.com/pay/julfhmb7ktdf" },
  { id:10, name:"Prostate Massage",                           description:"Professional therapeutic prostate massage for wellness.",                                                                            basePrice:400000,   category:"specialty",     durationMinutes:60, isHourly:false, paymentLink:"https://flutterwave.com/pay/ce7967webjnt" },
  { id:11, name:"ASMR Service",                               description:"Whisper-soft sensory experiences to calm and delight.",                                                                             basePrice:100000,   category:"specialty",     durationMinutes:60, isHourly:true,  paymentLink:"https://flutterwave.com/pay/m9lvnpspht5e" },
  { id:12, name:"Erotic Pedicure",                            description:"A sensual foot and leg care ritual.",                                                                                               basePrice:200000,   category:"specialty",     durationMinutes:60, isHourly:false, paymentLink:"https://flutterwave.com/pay/ujsa5vxrmdqi" },
  { id:13, name:"Virtual/Physical Companionship",             description:"A bespoke companionship contract arrangement, virtual or in-person.",                                                               basePrice:750000,   category:"companionship", durationMinutes:60, isHourly:false, paymentLink:"https://flutterwave.com/pay/20vh1vyqhuoj" },
  { id:14, name:"Pegging",                                    description:"A specialty service offered with discretion and care.",                                                                             basePrice:750000,   category:"specialty",     durationMinutes:60, isHourly:false, paymentLink:"https://flutterwave.com/pay/swvcgjou0r15" },
  { id:15, name:"Erotic Humiliation",                         description:"A curated power-play experience in a safe, consensual setting.",                                                                    basePrice:900000,   category:"specialty",     durationMinutes:60, isHourly:false, paymentLink:"https://flutterwave.com/pay/kukiwflckewj" },
  { id:16, name:"Sex Video Call",                             description:"A private, one-on-one video experience.",                                                                                           basePrice:225000,   category:"digital",       durationMinutes:30, isHourly:false, paymentLink:"https://flutterwave.com/pay/z61uuy1kfiva" },
  { id:17, name:"Sex Text",                                   description:"Intimate text-based companionship and conversation.",                                                                                basePrice:150000,   category:"digital",       durationMinutes:30, isHourly:false, paymentLink:"https://flutterwave.com/pay/axtecv2zm6lp" },
  { id:18, name:"Anal Sex",                                   description:"A premium intimate service offered with full discretion.",                                                                           basePrice:1000000,  category:"specialty",     durationMinutes:60, isHourly:false, paymentLink:"https://flutterwave.com/pay/0untsek4urp0" },
  { id:19, name:"Access to Private Snapchat",                 description:"Exclusive access to Ivy's private Snapchat — behind-the-scenes content, personal stories, and direct messaging. Billed monthly.",  basePrice:100000,   category:"digital",       durationMinutes:30, isHourly:false, paymentLink:"https://flutterwave.com/pay/svcixih4dxlc" },
];

const SYMBOLS = { USD:"$", NGN:"₦", GHS:"₵" };
// Base currency is NGN
const FALLBACK_RATES = { USD: 1/1500, NGN: 1, GHS: 12/1500 };

/* ─── LAUNCH PROMO (May 1 – Jun 2 2026) ────────────────────── */
const PROMO_START = new Date("2026-05-01T00:00:00");
const PROMO_END   = new Date("2026-06-02T23:59:59");
function isPromoActive() { const n = new Date(); return n >= PROMO_START && n <= PROMO_END; }
function svcPrice(svc) { return (isPromoActive() && svc.promoPrice != null) ? svc.promoPrice : svc.basePrice; }

/* ─── HERO SLIDES ───────────────────────────────────────────── */
const HERO_SLIDES = [
  { image:"https://i.ibb.co/cSTPPKYc/IMG-20260430-100002-782.jpg", tag:"Welcome",               title:"Massage<br><em class='shimmer-text'>By Ivy</em>",            sub:"Premium private experiences in Nigeria & Ghana. Available 24/7, strictly by appointment.", cta:{label:"Book a Session",href:"#booking"}, cta2:{label:"View Services",href:"#services"} },
  { image:"https://i.ibb.co/FkMKLD5V/1280x720-c-jpg-v1525969447.jpg", tag:"Signature Experiences", title:"Touch That<br><em class='shimmer-text'>Transforms</em>",             sub:"Tantric, Nuru, Hot Stone, Reflexology — and more. Each session crafted entirely for you.", cta:{label:"Explore Services",href:"#services"}, cta2:null },
  { image:"https://i.ibb.co/WpHZKfGg/5899840173737364014-119.jpg", tag:"Discretion Guaranteed", title:"Strictly Private.<br><em class='shimmer-text'>Completely Yours.</em>", sub:"Every detail handled with care and absolute confidentiality.", cta:{label:"Book Now",href:"#booking"}, cta2:null },
  { image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4kzxc_RRVq33aHbxYonH6DvEw1r84BSfLmT8_3Ur-JG1YWE9dCC1PkDA&s=10", tag:"Nigeria & Ghana",        title:"Available<br><em class='shimmer-text'>Anytime</em>",                  sub:"Round-the-clock availability. Ivy comes to you — hotel, residence, or private suite.", cta:{label:"Reserve Your Time",href:"#booking"}, cta2:{label:"See Pricing",href:"#services"} },
];

const HOME_TEASER = [
  { name:"Nuru Massage",     desc:"Full-body skin-to-skin massage with warm nuru gel — deeply indulgent."        },
  { name:"Tantric Massage",  desc:"A mindful journey of sensory awakening and presence."            },
  { name:"Hot Stone Massage",desc:"Heated stones melt tension and restore deep calm."               },
  { name:"ASMR Service",     desc:"Whisper-soft experiences that soothe and delight."               },
  { name:"Reflexology",      desc:"Targeted pressure therapy for balance and release."              },
  { name:"Companionship",    desc:"Personalized virtual or in-person companionship arrangements."        },
];

/* ─── STATE ─────────────────────────────────────────────────── */
const state = {
  rates: { ...FALLBACK_RATES },
  currency: localStorage.getItem("ivy_currency") || "NGN",
  activeCategory: "all",
  heroIndex: 0,
  heroTimer: null,
  adminUnlocked: sessionStorage.getItem("ivy_admin") === "1",
  lastBooking: null,
};

/* ─── UTILS ─────────────────────────────────────────────────── */
function qs(id)   { return document.getElementById(id); }
function $$(sel)  { return [...document.querySelectorAll(sel)]; }
function show(el) { if (el) el.style.display = ""; }
function hide(el) { if (el) el.style.display = "none"; }
function showBlock(el) { if (el) el.style.display = "block"; }
function cls(el, c, on) { if (el) el.classList.toggle(c, on); }
function addClass(el, c) { if (el) el.classList.add(c); }
function removeClass(el, c) { if (el) el.classList.remove(c); }

function formatPrice(ngn, currency) {
  const cur = currency || state.currency;
  const rate = state.rates[cur] || 1;
  const v = ngn * rate;
  const sym = SYMBOLS[cur] || "₦";
  if (v >= 1_000_000) return `${sym}${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000)     return `${sym}${(v / 1_000).toFixed(0)}K`;
  return `${sym}${v.toFixed(2)}`;
}

function makeICS(b) {
  const s = new Date(b.appointmentDate);
  const e = new Date(s.getTime() + (b.durationHours || 1) * 3600000);
  const f = d => d.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  return ["BEGIN:VCALENDAR","VERSION:2.0","BEGIN:VEVENT",`DTSTART:${f(s)}`,`DTEND:${f(e)}`,
    `SUMMARY:${b.serviceName} with Ivy`,"DESCRIPTION:Massage By Ivy booking","END:VEVENT","END:VCALENDAR"].join("\n");
}

function downloadICS(b) {
  const blob = new Blob([makeICS(b)], { type:"text/calendar" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download:"massage-by-ivy.ics" });
  a.click();
}

function statusBadgeClass(s) {
  return { confirmed:"status-confirmed", pending_payment:"status-pending", completed:"status-completed", cancelled:"status-cancelled" }[s] || "status-pending";
}

function getBookings() { return JSON.parse(localStorage.getItem("ivy_bookings") || "[]"); }
function saveBookings(arr) { localStorage.setItem("ivy_bookings", JSON.stringify(arr)); }

/* ─── EXCHANGE RATES ───────────────────────────────────────── */
async function loadRates() {
  try {
    const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    if (!res.ok) throw new Error("rate fetch failed");
    const data = await res.json();
    if (data.rates) {
      const ngnPerUsd = data.rates.NGN;
      const ghsPerUsd = data.rates.GHS;
      state.rates = { USD: 1/ngnPerUsd, NGN: 1, GHS: ghsPerUsd/ngnPerUsd };
      window.dispatchEvent(new CustomEvent('ratesUpdated', { detail: state.rates }));
    }
  } catch (error) {
    console.error("Rate fetch failed:", error);
    state.rates = { ...FALLBACK_RATES };
  }
}
setInterval(loadRates, 5 * 60 * 1000);
loadRates();

/* ─── ROUTER ─────────────────────────────────────────────────── */
const PAGES = ["home","services","booking","my-bookings","admin","payment-confirmation"];

function getHash()   { const h = location.hash.replace("#","").split("?")[0]; return PAGES.includes(h) ? h : "home"; }
function getParams() { const q = location.hash.includes("?") ? location.hash.split("?")[1] : ""; return Object.fromEntries(new URLSearchParams(q)); }
function navigate(p, params) { location.hash = params ? `#${p}?${new URLSearchParams(params)}` : `#${p}`; }

function route() {
  const page = getHash();
  $$(".page").forEach(p => removeClass(p, "active"));
  const el = document.getElementById(`page-${page}`);
  if (el) addClass(el, "active");
  $$("[data-page]").forEach(a => cls(a, "active", a.dataset.page === page));
  
  if (page === "home")        initHomePage();
  if (page === "services")    initServicesPage();
  if (page === "booking")     initBookingPage();
  if (page === "my-bookings") initMyBookingsPage();
  if (page === "admin")       initAdminPage();
  if (page === "payment-confirmation") initPaymentConfirmation();
  
  window.scrollTo({ top:0, behavior:"smooth" });
  setTimeout(initScrollReveal, 120);
}

/* ─── NAVBAR ─────────────────────────────────────────────────── */
function initNavbar() {
  const nav = qs("navbar");
  window.addEventListener("scroll", () => cls(nav, "scrolled", window.scrollY > 40), { passive:true });

  const ham = qs("hamburger");
  const drawer = qs("mobile-drawer");
  ham.addEventListener("click", () => { ham.classList.toggle("open"); drawer.classList.toggle("open"); });
  $$("[data-page]").forEach(a => a.addEventListener("click", () => { removeClass(ham,"open"); removeClass(drawer,"open"); }));

  qs("footer-year").textContent = new Date().getFullYear();
}

/* ─── HERO ───────────────────────────────────────────────────── */
function initHero() {
  const slidesEl  = qs("hero-slides");
  const dotsEl    = qs("hero-dots");
  const counterEl = qs("hero-counter");
  const tagEl     = qs("hero-tag");
  const titleEl   = qs("hero-title");
  const subEl     = qs("hero-sub");
  const ctasEl    = qs("hero-ctas");
  if (!slidesEl) return;

  slidesEl.innerHTML = HERO_SLIDES.map((s, i) => `
    <div class="hero-slide${i===0?" active":""}" style="background-image:url('${s.image}')">
      <div class="hero-slide-overlay-side"></div>
      <div class="hero-slide-overlay-bottom"></div>
    </div>`).join("");

  dotsEl.innerHTML = HERO_SLIDES.map((_,i) =>
    `<button class="hero-dot${i===0?" active":""}" data-i="${i}" aria-label="Slide ${i+1}"></button>`).join("");
  $$(".hero-dot").forEach(b => b.addEventListener("click", () => goTo(parseInt(b.dataset.i))));

  function goTo(idx) {
    $$(".hero-slide")[state.heroIndex].classList.remove("active");
    $$(".hero-dot")[state.heroIndex].classList.remove("active");
    state.heroIndex = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
    $$(".hero-slide")[state.heroIndex].classList.add("active");
    $$(".hero-dot")[state.heroIndex].classList.add("active");
    updateContent();
    resetTimer();
  }

  function updateContent() {
    const s = HERO_SLIDES[state.heroIndex];
    counterEl.textContent = `${String(state.heroIndex+1).padStart(2,"0")} / ${String(HERO_SLIDES.length).padStart(2,"0")}`;
    [tagEl, titleEl, subEl, ctasEl].forEach(el => { el.style.animation="none"; el.offsetHeight; });
    tagEl.textContent = s.tag; tagEl.style.animation = "fadeIn .6s ease both";
    titleEl.innerHTML = s.title; titleEl.style.animation = "slideUp .65s ease both";
    subEl.textContent = s.sub; subEl.style.animation = "slideUp .65s .2s ease both";
    ctasEl.innerHTML = `<a href="${s.cta.href}" class="btn-red">${s.cta.label}</a>${s.cta2?`<a href="${s.cta2.href}" class="btn-outline-gold">${s.cta2.label}</a>`:""}`;
    ctasEl.style.animation = "slideUp .65s .35s ease both";
  }

  function resetTimer() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => goTo(state.heroIndex + 1), 6500);
  }

  updateContent();
  resetTimer();
}

/* ─── SCROLL REVEAL ─────────────────────────────────────────── */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold:0.1, rootMargin:"0px 0px -30px 0px" });
  $$(".reveal,.reveal-left,.reveal-right").forEach(el => { if (!el.classList.contains("visible")) obs.observe(el); });
}

/* ─── HOME ───────────────────────────────────────────────────── */
function initHomePage() {
  const grid = qs("home-teaser-grid");
  if (grid && !grid.dataset.built) {
    grid.dataset.built = "1";
    grid.innerHTML = HOME_TEASER.map(s => `
      <div class="teaser-card reveal">
        <div class="teaser-icon">✦</div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </div>`).join("");
  }
}

/* ─── SERVICES ───────────────────────────────────────────────── */
function initServicesPage() {
  renderServicesGrid();
  updateHappyNote();

  $$(".cat-btn").forEach(btn => btn.addEventListener("click", () => {
    state.activeCategory = btn.dataset.cat;
    $$(".cat-btn").forEach(b => removeClass(b,"active"));
    addClass(btn,"active");
    renderServicesGrid();
  }));

  $$(".cur-btn").forEach(btn => btn.addEventListener("click", () => {
    state.currency = btn.dataset.cur;
    localStorage.setItem("ivy_currency", state.currency);
    $$(".cur-btn").forEach(b => removeClass(b,"active"));
    addClass(btn,"active");
    renderServicesGrid();
    updateHappyNote();
  }));

  $$(".cur-btn").forEach(b => cls(b,"active", b.dataset.cur === state.currency));
}

function renderServicesGrid() {
  const grid = qs("services-grid");
  if (!grid) return;
  const list = state.activeCategory === "all" ? SERVICES : SERVICES.filter(s => s.category === state.activeCategory);
  if (!list.length) { grid.innerHTML = `<p style="color:var(--white-40);padding:3rem 0">No services found.</p>`; return; }

  const promo = isPromoActive();
  grid.innerHTML = list.map((s, i) => {
    const hasPromo = promo && s.promoPrice != null;
    const displayPrice = hasPromo ? s.promoPrice : s.basePrice;
    return `
    <div class="service-card${hasPromo ? " promo-card" : ""}" style="opacity:0;transform:translateY(20px);transition:opacity .45s ${i*0.06}s ease,transform .45s ${i*0.06}s ease">
      <div class="card-inner">
        <div class="card-top">
          <span class="card-cat">${s.category}</span>
          ${s.isHourly ? `<span class="card-hourly">per hour</span>` : ""}
          ${hasPromo ? `<span class="promo-badge">Launch Offer</span>` : ""}
        </div>
        <div class="card-name">${s.name}</div>
        <div class="card-desc">${s.description}</div>
        <div class="card-footer">
          <div class="card-price-row">
            <div>
              ${hasPromo ? `<div class="card-price-was">${formatPrice(s.basePrice)}</div>` : ""}
              <div class="card-price${hasPromo ? " card-price-promo" : ""}">${formatPrice(displayPrice)}</div>
            </div>
            <div class="card-dur">~${s.durationMinutes}min</div>
          </div>
          <button class="card-book-btn" data-id="${s.id}">Book Now</button>
        </div>
      </div>
    </div>`;
  }).join("");

  requestAnimationFrame(() => {
    document.querySelectorAll(".service-card").forEach(c => { c.style.opacity="1"; c.style.transform="translateY(0)"; });
  });

  document.querySelectorAll(".card-book-btn").forEach(btn => {
    btn.addEventListener("click", () => navigate("booking", { service: btn.dataset.id }));
  });
}

function updateHappyNote() {
  const note = qs("happy-note");
  if (!note) return;
  if (isPromoActive()) {
    note.innerHTML = `<strong>🎉 Launch Offer — until 2 June 2026:</strong> Massages (asides prostate and happy endings) are all <strong style="color:var(--gold)">₦100,000</strong> for a limited time. Book now before prices return to normal.`;
    note.style.borderColor = "rgba(212,175,55,.35)";
    note.style.background  = "rgba(212,175,55,.07)";
    show(note);
  } else {
    hide(note);
  }
}

/* ─── BOOKING ─────────────────────────────────────────────────── */
function initBookingPage() {
  show(qs("booking-wrap"));
  hide(qs("booking-success"));

  const params = getParams();
  populateServiceSelect(params.service);
  setMinDate();

  const svcEl = qs("b-service");
  const durWrap = qs("b-duration-wrap");

  function selSvc() { return SERVICES.find(s => String(s.id) === svcEl.value); }

  function onSvcChange() {
    const svc = selSvc();
    cls(durWrap, "hidden", !svc?.isHourly);
    updateSummary();
  }

  function updateSummary() {
    const svc = selSvc();
    if (!svc) { hide(qs("b-price-summary")); return; }
    const dur = parseInt((qs("b-duration") || {}).value || "1");
    const effectivePrice = svcPrice(svc);
    let totalNgn = effectivePrice * (svc.isHourly ? dur : 1);
    
    qs("ps-service-price").textContent = formatPrice(totalNgn, "NGN");
    qs("ps-total").textContent = formatPrice(totalNgn, "NGN");
    show(qs("b-price-summary"));
  }

  const form = qs("booking-form");
  form.onchange = updateSummary;
  svcEl.onchange = onSvcChange;
  onSvcChange();

  form.onsubmit = (e) => {
    e.preventDefault();
    hide(qs("b-error"));

    const svc = selSvc();
    if (!svc) { showErr("Please select a service."); return; }
    if (!svc.paymentLink) { showErr("Payment link not available for this service. Please contact Ivy directly."); return; }
    
    const name  = qs("b-name").value.trim();
    const email = qs("b-email").value.trim();
    const phone = qs("b-phone").value.trim();
    const date  = qs("b-date").value;
    const notes = qs("b-notes").value;
    
    if (!name)  { showErr("Please enter your full name."); return; }
    if (!email) { showErr("Please enter your email address."); return; }
    if (!phone) { showErr("Please enter your phone number."); return; }
    if (!date)  { showErr("Please select an appointment date and time."); return; }

    const dur = parseInt((qs("b-duration") || {}).value || "1");
    const effectivePrice = svcPrice(svc);
    let totalNgn = effectivePrice * (svc.isHourly ? dur : 1);

    // Create booking ID
    const bookingId = "IVY-" + Date.now() + "-" + Math.random().toString(36).substr(2, 6);
    
    // Save booking to localStorage with pending_payment status
    const booking = {
      id: bookingId,
      serviceName: svc.name,
      serviceId: svc.id,
      clientName: name,
      clientEmail: email,
      clientPhone: phone,
      appointmentDate: new Date(date).toISOString(),
      durationHours: dur,
      totalAmount: totalNgn,
      currency: "NGN",
      notes: notes,
      status: "pending_payment",
      createdAt: new Date().toISOString(),
    };
    
    const all = getBookings();
    all.push(booking);
    saveBookings(all);
    
    // Store pending booking info in sessionStorage
    sessionStorage.setItem("pending_booking_id", bookingId);
    sessionStorage.setItem("pending_booking", JSON.stringify({
      name, email, phone, date, notes, serviceName: svc.name, duration: dur, total: totalNgn, serviceId: svc.id
    }));
    
    // Open payment link with customer info prefilled (if supported)
    let paymentUrl = svc.paymentLink;
    const connector = paymentUrl.includes('?') ? '&' : '?';
    paymentUrl += `${connector}customer_name=${encodeURIComponent(name)}&customer_email=${encodeURIComponent(email)}&customer_phone=${encodeURIComponent(phone)}&booking_id=${bookingId}`;
    
    // Open in new tab
    window.open(paymentUrl, "_blank");
    
    // Show payment instruction message
    showPaymentInstruction(name, svc.name, date, totalNgn, bookingId);
  };
}

function populateServiceSelect(preId) {
  const sel = qs("b-service");
  if (!sel) return;
  sel.innerHTML = `<option value="">-- Choose a service --</option>` +
    SERVICES.map(s => {
      const p = svcPrice(s);
      const tag = (isPromoActive() && s.promoPrice != null) ? " ★ LAUNCH OFFER" : "";
      return `<option value="${s.id}"${String(s.id)===String(preId)?" selected":""}>${s.name}${tag} — ${formatPrice(p, "NGN")}</option>`;
    }).join("");
  if (preId) sel.dispatchEvent(new Event("change"));
}

function setMinDate() {
  const inp = qs("b-date");
  if (!inp) return;
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  inp.min = now.toISOString().slice(0,16);
}

function showErr(msg) {
  const el = qs("b-error");
  if (el) { el.textContent = msg; show(el); }
}

function showPaymentInstruction(name, serviceName, date, totalNgn, bookingId) {
  hide(qs("booking-wrap"));
  const el = qs("booking-success");
  show(el);
  qs("success-msg").innerHTML = `
    <div style="text-align:center">
      <div style="font-size:3rem;margin-bottom:1rem">💳</div>
      <h3>Payment Link Opened!</h3>
      <p>Thank you, <strong>${name}</strong>!<br>
      Your booking for <strong>${serviceName}</strong> on ${new Date(date).toLocaleString()} has been initiated.</p>
      <p><strong>Amount to pay:</strong> ${formatPrice(totalNgn, "NGN")}</p>
      <div class="payment-instructions" style="background:rgba(212,175,55,0.1);padding:1rem;border-radius:12px;margin:1rem 0">
        <p>📌 <strong>Next Steps:</strong></p>
        <ol style="text-align:left;margin-left:1.5rem">
          <li>Complete payment in the newly opened Flutterwave tab</li>
          <li>After successful payment, you'll receive a confirmation email from Flutterwave</li>
          <li>Ivy will contact you via WhatsApp within 10 minutes to confirm your appointment</li>
          <li>Your booking ID: <strong>${bookingId}</strong></li>
        </ol>
      </div>
      <div style="background:rgba(255,70,70,0.1);padding:1rem;border-radius:12px;margin:1rem 0">
        <p>⚠️ <strong>Important:</strong> Your booking is <strong style="color:#ff6b6b">pending payment</strong>. 
        The appointment will only be confirmed after we receive payment confirmation.</p>
      </div>
      <p style="font-size:0.85rem;opacity:0.7">💡 If you didn't see the payment tab, please allow pop-ups for this site or <a href="#" id="reopen-payment" style="color:var(--gold)">click here to reopen</a>.</p>
      <button onclick="location.href='#my-bookings'" class="btn-red" style="margin-top:1rem">View My Bookings</button>
    </div>
  `;
  
  const reopenBtn = document.getElementById("reopen-payment");
  if (reopenBtn) {
    reopenBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const pending = sessionStorage.getItem("pending_booking");
      if (pending) {
        const data = JSON.parse(pending);
        const svc = SERVICES.find(s => s.id === data.serviceId);
        if (svc?.paymentLink) {
          let url = svc.paymentLink;
          const connector = url.includes('?') ? '&' : '?';
          url += `${connector}customer_name=${encodeURIComponent(data.name)}&customer_email=${encodeURIComponent(data.email)}&customer_phone=${encodeURIComponent(data.phone)}`;
          window.open(url, "_blank");
        }
      }
    });
  }
}

/* ─── PAYMENT CONFIRMATION (manual confirmation) ────────────── */
function initPaymentConfirmation() {
  const params = getParams();
  
  // Check if we have a pending booking to confirm
  const pendingId = sessionStorage.getItem("pending_booking_id");
  const pendingData = sessionStorage.getItem("pending_booking");
  
  if (pendingId && pendingData) {
    show(qs("payment-confirm-panel"));
    hide(qs("booking-wrap"));
    
    const data = JSON.parse(pendingData);
    qs("confirm-booking-details").innerHTML = `
      <div style="background:rgba(212,175,55,0.1);padding:1.5rem;border-radius:12px">
        <h4>Pending Booking Details</h4>
        <p><strong>Service:</strong> ${data.serviceName}</p>
        <p><strong>Client:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Date:</strong> ${new Date(data.date).toLocaleString()}</p>
        <p><strong>Amount:</strong> ${formatPrice(data.total, "NGN")}</p>
        <p><strong>Booking ID:</strong> ${pendingId}</p>
      </div>
    `;
    
    qs("confirm-payment-btn").onclick = () => {
      const txRef = qs("transaction-ref").value.trim();
      if (!txRef) {
        alert("Please enter your Flutterwave transaction reference or payment confirmation");
        return;
      }
      
      // Update booking status
      const bookings = getBookings();
      const bookingIndex = bookings.findIndex(b => b.id === pendingId);
      if (bookingIndex !== -1) {
        bookings[bookingIndex].status = "confirmed";
        bookings[bookingIndex].paymentDate = new Date().toISOString();
        bookings[bookingIndex].transactionRef = txRef;
        saveBookings(bookings);
        
        // Send WhatsApp notification to Ivy
        notifyWhatsApp(bookings[bookingIndex]);
        
        // Clear pending data
        sessionStorage.removeItem("pending_booking_id");
        sessionStorage.removeItem("pending_booking");
        
        // Show success
        qs("payment-confirm-panel").innerHTML = `
          <div style="text-align:center;padding:2rem">
            <div style="font-size:4rem">✅</div>
            <h3>Payment Processing!</h3>
            <p>Thank you. Ivy will contact you shortly on WhatsApp to finalize your appointment.</p>
            <button onclick="location.href='#my-bookings'" class="btn-red" style="margin-top:1rem">View My Bookings</button>
          </div>
        `;
        
        // Refresh admin if open
        if (state.adminUnlocked && document.getElementById("page-admin").classList.contains("active")) {
          renderAdminTable();
        }
      }
    };
  } else {
    hide(qs("payment-confirm-panel"));
    qs("payment-confirm-panel").innerHTML = `<p style="text-align:center;padding:2rem">No pending payment to confirm.</p>`;
    show(qs("payment-confirm-panel"));
  }
}

/* ─── MY BOOKINGS ────────────────────────────────────────────── */
function initMyBookingsPage() {
  const form = qs("lookup-form");
  const results = qs("lookup-results");
  if (!form) return;

  form.onsubmit = (e) => {
    e.preventDefault();
    const email = qs("lookup-email").value.trim().toLowerCase();
    if (!email) return;
    const bookings = getBookings().filter(b => b.clientEmail.toLowerCase() === email);
    if (!bookings.length) {
      results.innerHTML = `<div class="no-bookings"><p>No bookings found for <strong>${email}</strong>.<br><small style="opacity:.6">Bookings are stored in this browser only.</small></p></div>`;
      return;
    }
    results.innerHTML = bookings.reverse().map(b => `
      <div class="booking-result-card">
        <div class="result-header">
          <div class="result-service">${b.serviceName}</div>
          <span class="status-badge ${statusBadgeClass(b.status)}">${b.status === "pending_payment" ? "Pending Payment" : b.status}</span>
        </div>
        <div class="result-meta">
          <div>Client: <span>${b.clientName}</span></div>
          <div>Date: <span>${new Date(b.appointmentDate).toLocaleString()}</span></div>
          <div>Duration: <span>${b.durationHours}h</span></div>
          <div>Total: <span>${formatPrice(b.totalAmount, b.currency || "NGN")}</span></div>
          ${b.transactionRef ? `<div>Transaction: <span style="font-size:0.75rem">${b.transactionRef}</span></div>` : ""}
          ${b.status === "pending_payment" ? `<div style="margin-top:0.5rem"><button class="btn-outline-gold confirm-payment-btn" data-id="${b.id}" style="padding:0.3rem 0.8rem;font-size:0.8rem">Confirm Payment</button></div>` : ""}
        </div>
      </div>`).join("");
    
    // Add payment confirmation buttons
    document.querySelectorAll(".confirm-payment-btn").forEach(btn => {
      btn.onclick = () => {
        const booking = bookings.find(b => b.id === btn.dataset.id);
        if (booking) {
          sessionStorage.setItem("pending_booking_id", booking.id);
          sessionStorage.setItem("pending_booking", JSON.stringify({
            name: booking.clientName,
            email: booking.clientEmail,
            phone: booking.clientPhone,
            date: booking.appointmentDate,
            serviceName: booking.serviceName,
            total: booking.totalAmount,
            serviceId: booking.serviceId
          }));
          navigate("payment-confirmation");
        }
      };
    });
  };
}

/* ─── ADMIN ─────────────────────────────────────────────────────*/
function initAdminPage() {
  if (state.adminUnlocked) { hide(qs("admin-gate")); showBlock(qs("admin-dashboard")); renderAdminTable(); }
  else { show(qs("admin-gate")); hide(qs("admin-dashboard")); }

  qs("admin-gate-form").onsubmit = (e) => {
    e.preventDefault();
    if (qs("admin-pw").value === ADMIN_PASSWORD) {
      state.adminUnlocked = true;
      sessionStorage.setItem("ivy_admin","1");
      hide(qs("admin-gate")); showBlock(qs("admin-dashboard")); renderAdminTable();
    } else { show(qs("gate-error")); }
  };

  qs("admin-logout").addEventListener("click", () => {
    state.adminUnlocked = false;
    sessionStorage.removeItem("ivy_admin");
    show(qs("admin-gate")); hide(qs("admin-dashboard"));
    qs("admin-pw").value = "";
  });

  qs("export-csv").addEventListener("click", exportCSV);
}

function renderAdminTable() {
  const bookings = getBookings();
  qs("stat-total").textContent     = bookings.length;
  qs("stat-pending").textContent   = bookings.filter(b => b.status === "pending_payment").length;
  qs("stat-confirmed").textContent = bookings.filter(b => b.status === "confirmed").length;
  const rev = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  qs("stat-revenue").textContent   = `₦${rev.toLocaleString()}`;

  const tbody = qs("admin-tbody");
  if (!bookings.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--white-40);padding:2rem;">No bookings yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = [...bookings].reverse().map((b, i) => `
    <tr>
      <td style="color:var(--white-40);font-size:.75rem">${b.id || i+1}</td>
      <td class="td-name">${b.clientName}</td>
      <td class="td-service">${b.serviceName}</td>
      <td>${new Date(b.appointmentDate).toLocaleDateString()}</td>
      <td style="color:var(--gold)">₦${(b.totalAmount||0).toLocaleString()}</td>
      <td><span class="status-badge ${statusBadgeClass(b.status)}">${b.status === "pending_payment" ? "Pending Payment" : b.status}</span></td>
      <td>
        <select class="status-select" data-id="${b.id}">
          <option${b.status==="pending_payment"?" selected":""}>pending_payment</option>
          <option${b.status==="confirmed"?" selected":""}>confirmed</option>
          <option${b.status==="completed"?" selected":""}>completed</option>
          <option${b.status==="cancelled"?" selected":""}>cancelled</option>
        </select>
      </td>
      <td><button class="btn-notify" data-id="${b.id}" style="background:transparent;border:1px solid var(--gold);color:var(--gold);padding:0.2rem 0.5rem;border-radius:4px;cursor:pointer">📱 WA</button></td>
    </tr>`).join("");

  document.querySelectorAll(".status-select").forEach(sel => {
    sel.onchange = () => {
      const id = sel.dataset.id;
      const all = getBookings().map(b => b.id === id ? { ...b, status: sel.value } : b);
      saveBookings(all);
      renderAdminTable();
    };
  });
  
  document.querySelectorAll(".btn-notify").forEach(btn => {
    btn.onclick = () => {
      const booking = getBookings().find(b => b.id === btn.dataset.id);
      if (booking) notifyWhatsApp(booking);
    };
  });
}

function exportCSV() {
  const bookings = getBookings();
  if (!bookings.length) { alert("No bookings to export."); return; }
  const headers = ["ID","Client","Email","Phone","Service","Date","Duration (h)","Total NGN","Status","Transaction Ref","Notes","Created"];
  const rows = bookings.map(b => [
    b.id, b.clientName, b.clientEmail, b.clientPhone || "",
    b.serviceName, new Date(b.appointmentDate).toLocaleString(),
    b.durationHours, b.totalAmount,
    b.status, b.transactionRef || "", `"${(b.notes||"").replace(/"/g,'""')}"`,
    new Date(b.createdAt).toLocaleString(),
  ]);
  const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const blob = new Blob([csv], { type:"text/csv" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download:"ivy-bookings.csv" });
  a.click();
}

function notifyWhatsApp(booking) {
  const dt = new Date(booking.appointmentDate).toLocaleString();
  const statusEmoji = booking.status === "confirmed" ? "✅" : booking.status === "pending_payment" ? "⏳" : "📋";
  const msg = encodeURIComponent(
    `${statusEmoji} *Booking ${booking.status === "pending_payment" ? "Awaiting Payment" : "Confirmed"} - Massage By Ivy*\n\n` +
    `Service: ${booking.serviceName}\n` +
    `Client: ${booking.clientName}\n` +
    `Email: ${booking.clientEmail}\n` +
    `Phone: ${booking.clientPhone || "—"}\n` +
    `Date: ${dt}\n` +
    `Duration: ${booking.durationHours}h\n` +
    `Total: ₦${booking.totalAmount.toLocaleString()}\n` +
    `Booking ID: ${booking.id}\n` +
    `${booking.transactionRef ? `Payment Ref: ${booking.transactionRef}\n` : ""}` +
    `Status: ${booking.status}\n` +
    `Notes: ${booking.notes || "—"}`
  );
  const a = Object.assign(document.createElement("a"), {
    href: `https://wa.me/${WA_NUMBER}?text=${msg}`,
    target: "_blank",
    rel: "noopener",
  });
  a.click();
}

/* ─── INIT ───────────────────────────────────────────────────── */
function init() {
  initNavbar();
  initHero();
  loadRates();
  window.addEventListener("hashchange", route);
  route();
  window.addEventListener("scroll", initScrollReveal, { passive:true });
  setTimeout(initScrollReveal, 300);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
