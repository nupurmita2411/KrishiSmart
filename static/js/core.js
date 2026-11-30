/* KrishiSmart website - CORE
   Shared by every page: texts (English/Bangla), helpers, server calls,
   top bar, login/register page and page switching. */

const I18N = { en: {}, bn: {} };
Object.assign(I18N.en, {
  heroPricesBtn: "Market prices",
  appName: "KrishiSmart",
  heroTitle: "Photograph the leaf. Know the disease. Know the price.",
  heroText: "Find out what is wrong with your rice or potato plant in seconds, then check today's market price before you sell.",
  login: "Log in",
  register: "Create account",
  logout: "Log out",
  name: "Your name",
  phone: "Mobile number",
  password: "Password",
  phoneHint: "11 digits, like 01712345678",
  passHint: "At least 6 characters",
  healthy: "Looks healthy",
  unsureTitle: "We are not sure",
  unsureText: "The photo is not clear enough for a confident answer. Take a new photo in good light, or ask your local agriculture officer.",
  crop: "Crop",
  market: "Market",
  price: "Price (৳/kg)",
  date: "Date",
  save: "Save",
  add: "Add",
  del: "Delete",
  saved: "Saved",
  removed: "Removed",
  role: "Role",
  confirmDelete: "Delete this? This cannot be undone.",
  sessionExpired: "Your session ended. Please log in again.",
  checkInput: "Please check the information you entered.",
  networkError: "Cannot reach the server. Is it running?",
  navHome: "Home",
  homeEyebrow: "Crop health and fair prices",
  homeHello: "Welcome,",
  homeSub: "Take a photo of a rice or potato leaf, find out what is wrong, and see today's market prices before you sell.",
  tileCheck: "Check my plant",
  howTitle: "How it works",
  how1t: "Take a photo",
  how1: "Photograph one leaf in good daylight.",
  how2t: "Get the answer",
  how2: "The AI names the disease and shows how sure it is.",
  how3t: "Act and compare",
  how3: "Follow the remedy steps and check market prices before you sell.",
  statClasses: "disease classes",
  statCrops: "crops",
  statAcc: "test accuracy",
  statLang: "languages",
  aboutCta: "Read more about KrishiSmart",
});
Object.assign(I18N.bn, {
  heroPricesBtn: "বাজারদর",
  appName: "কৃষিস্মার্ট",
  heroTitle: "পাতার ছবি তুলুন। রোগ জানুন। দাম জানুন।",
  heroText: "ধান বা আলু গাছের কী সমস্যা, কয়েক সেকেন্ডে জানুন। বিক্রির আগে আজকের বাজারদরও দেখে নিন।",
  login: "লগইন",
  register: "নতুন অ্যাকাউন্ট",
  logout: "বের হন",
  name: "আপনার নাম",
  phone: "মোবাইল নম্বর",
  password: "পাসওয়ার্ড",
  phoneHint: "১১ সংখ্যা, যেমন 01712345678",
  passHint: "কমপক্ষে ৬ অক্ষর",
  healthy: "গাছ সুস্থ মনে হচ্ছে",
  unsureTitle: "আমরা নিশ্চিত নই",
  unsureText: "নিশ্চিত উত্তরের জন্য ছবিটি যথেষ্ট পরিষ্কার নয়। ভালো আলোতে নতুন ছবি তুলুন, অথবা স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।",
  crop: "ফসল",
  market: "বাজার",
  price: "দাম (৳/কেজি)",
  date: "তারিখ",
  save: "সংরক্ষণ",
  add: "যোগ করুন",
  del: "মুছুন",
  saved: "সংরক্ষিত হয়েছে",
  removed: "মুছে ফেলা হয়েছে",
  role: "ভূমিকা",
  confirmDelete: "মুছে ফেলবেন? এটি আর ফেরানো যাবে না।",
  sessionExpired: "আপনার সেশন শেষ হয়েছে। আবার লগইন করুন।",
  checkInput: "দয়া করে তথ্য ঠিক আছে কিনা দেখুন।",
  networkError: "সার্ভারে যোগাযোগ করা যাচ্ছে না। সার্ভার চালু আছে তো?",
  navHome: "হোম",
  homeEyebrow: "ফসলের সুস্থতা ও ন্যায্য দাম",
  homeHello: "স্বাগতম,",
  homeSub: "ধান বা আলুর পাতার ছবি তুলুন, কী সমস্যা জানুন, আর বিক্রির আগে আজকের বাজারদর দেখুন।",
  tileCheck: "আমার গাছ পরীক্ষা করুন",
  howTitle: "কীভাবে কাজ করে",
  how1t: "ছবি তুলুন",
  how1: "ভালো দিনের আলোয় একটি পাতার ছবি তুলুন।",
  how2t: "উত্তর পান",
  how2: "এআই রোগের নাম বলে এবং কতটা নিশ্চিত তা দেখায়।",
  how3t: "ব্যবস্থা নিন ও তুলনা করুন",
  how3: "করণীয় ধাপ মেনে চলুন এবং বিক্রির আগে বাজারদর দেখুন।",
  statClasses: "রোগের ধরন",
  statCrops: "ফসল",
  statAcc: "পরীক্ষায় নির্ভুলতা",
  statLang: "ভাষা",
  aboutCta: "কৃষিস্মার্ট সম্পর্কে আরও জানুন",
});

// ===== EDIT THESE (your own facts) =====
const SITE = {
  accuracy: "95%",   // test accuracy of your trained model (change if you retrain)
  team: [            // [name, student ID] shown on the About page
    ["Avijit Roy", "2611974"],
    ["Fariha Mirza", "2231538"],
    ["Mitanur Khandokar Nupur", "2231236"],
    ["Md Sabbir Hosen", "2221327"],
  ],
};
const CLASS_LIST = [  // [crop, English name, model label]
  ["Rice", "Bacterial leaf blight", "rice___Bacterialblight"], ["Rice", "Blast", "rice___Blast"],
  ["Rice", "Brown spot", "rice___Brownspot"], ["Rice", "Tungro", "rice___Tungro"],
  ["Potato", "Early blight", "potato___Early_Blight"], ["Potato", "Late blight", "potato___Late_Blight"],
  ["Potato", "Healthy", "potato___Healthy"],
];


// Bangla names shown when the language is Bangla (keyed by model label)
const DISEASE_BN = {
  "potato___Healthy": "সুস্থ পাতা",
  "potato___Early_Blight": "আলুর আর্লি ব্লাইট (আগাম ধসা)",
  "potato___Late_Blight": "আলুর লেট ব্লাইট (নাবি ধসা)",
  "rice___Bacterialblight": "ধানের ব্যাকটেরিয়াজনিত পাতা ঝলসানো",
  "rice___Blast": "ধানের ব্লাস্ট রোগ",
  "rice___Brownspot": "ধানের বাদামি দাগ রোগ",
  "rice___Tungro": "ধানের টুংরো ভাইরাস",
};
const CROP_BN = { Rice: "ধান", Potato: "আলু" };

const state = {
  token: localStorage.getItem("ks_token"),
  user: null,
  lang: localStorage.getItem("ks_lang") || "en",
  view: "home",
  authTab: "login",
};

const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dName = (label, fallback) => (state.lang === "bn" && DISEASE_BN[label]) || fallback || label;
const cName = (c) => (state.lang === "bn" && CROP_BN[c]) || c;

function toast(msg, bad) {
  const el = $("#toast");
  el.textContent = msg;
  el.className = "show" + (bad ? " bad" : "");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (el.className = ""), 3200);
}

async function api(path, opts = {}) {
  const headers = Object.assign({}, opts.headers);
  if (state.token) headers.Authorization = "Bearer " + state.token;
  if (opts.json !== undefined) {
    headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(opts.json);
  }
  let res;
  try {
    res = await fetch(path, { method: opts.method || "GET", headers, body: opts.body });
  } catch (e) {
    throw new Error(t("networkError"));
  }
  let data = null;
  try { data = await res.json(); } catch (e) { /* no body */ }
  if (res.status === 401 && state.token) {
    logout(true);
    throw new Error(t("sessionExpired"));
  }
  if (!res.ok) {
    const d = data && data.detail;
    throw new Error(typeof d === "string" ? d : t("checkInput"));
  }
  return data;
}

/* ---------------- pages register themselves here ----------------
   Each page file calls registerPage({ id, navKey, order, icon, render, adminOnly }).
   The top bar and the page switcher use this list, so a page file can be added
   or removed without touching this file. */
const PAGES = [];
const LOGOUT_HOOKS = [];   // pages can add a function here to clear their own data
function registerPage(p) {
  PAGES.push(p);
  PAGES.sort((a, b) => a.order - b.order);
}
const hasPage = (id) => PAGES.some((p) => p.id === id);
function goTo(view) { state.view = view; render(); window.scrollTo(0, 0); }

function logout(silent) {
  state.token = null; state.user = null;
  LOGOUT_HOOKS.forEach((fn) => fn());
  localStorage.removeItem("ks_token");
  if (!silent) state.authTab = "login";
  render();
}

function setLang(l) {
  state.lang = l;
  localStorage.setItem("ks_lang", l);
  document.documentElement.lang = l === "bn" ? "bn" : "en";
  render();
}

/* ---------------- top bar ---------------- */
const LEAF_ICON = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2C18 7 20 13 12 22 4 13 6 7 12 2Z" fill="#7fd08f"/><path d="M12 6v14" stroke="#123524" stroke-width="1.5" stroke-linecap="round"/></svg>`;

function renderTopbar() {
  const bar = $("#topbar");
  if (!state.user) { bar.hidden = true; bar.innerHTML = ""; return; }
  bar.hidden = false;
  const items = PAGES.filter((p) => p.navKey && (!p.adminOnly || state.user.role === "admin"));
  bar.innerHTML = `
    <div class="brand" id="brandHome" title="Home">${LEAF_ICON}<span>${t("appName")}</span></div>
    <nav class="nav">
      ${items.map((p) => `<button data-view="${p.id}" class="${state.view === p.id ? "active" : ""}">${t(p.navKey)}</button>`).join("")}
    </nav>
    <div class="who">
      <span>${esc(state.user.name)}</span>
      <button class="pill" id="langBtn">${state.lang === "en" ? "বাংলা" : "English"}</button>
      <button class="pill" id="logoutBtn">${t("logout")}</button>
    </div>`;
  bar.querySelectorAll("[data-view]").forEach((b) =>
    b.addEventListener("click", () => goTo(b.dataset.view)));
  $("#brandHome").addEventListener("click", () => goTo("home"));
  $("#langBtn").addEventListener("click", () => setLang(state.lang === "en" ? "bn" : "en"));
  $("#logoutBtn").addEventListener("click", () => logout());
}

/* ---------------- login / register ---------------- */
const HERO_LEAF = `
<svg class="leafscan" viewBox="0 0 300 360" aria-hidden="true">
  <defs>
    <linearGradient id="beamg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#f0b429" stop-opacity="0"/>
      <stop offset="1" stop-color="#f0b429" stop-opacity=".55"/>
    </linearGradient>
    <clipPath id="leafclip"><path d="M150 20C250 90 285 220 150 340 15 220 50 90 150 20Z"/></clipPath>
  </defs>
  <path d="M150 20C250 90 285 220 150 340 15 220 50 90 150 20Z" fill="#2f8a4f"/>
  <g stroke="#123524" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75">
    <path d="M150 28V335"/>
    <path d="M150 90L98 125M150 90L202 125M150 140L84 182M150 140L216 182M150 195L98 235M150 195L202 235M150 250L116 280M150 250L184 280"/>
  </g>
  <g fill="#7a3b1d" opacity=".9">
    <circle cx="112" cy="168" r="9"/><circle cx="196" cy="214" r="12"/><circle cx="130" cy="246" r="6"/><circle cx="178" cy="136" r="7"/>
  </g>
  <g clip-path="url(#leafclip)">
    <g class="beam"><rect x="0" y="0" width="300" height="46" fill="url(#beamg)"/><rect x="0" y="44" width="300" height="3" fill="#f0b429"/></g>
  </g>
  <g stroke="#f0b429" stroke-width="4" fill="none" stroke-linecap="round">
    <path d="M40 40V10H70M260 40V10H230M40 320v30h30M260 320v30h-30"/>
  </g>
</svg>`;

function renderAuth() {
  const reg = state.authTab === "register";
  $("#app").innerHTML = `
  <div class="auth">
    <section class="auth-hero">
      <div class="brand">${LEAF_ICON}<span>${t("appName")}</span></div>
      ${HERO_LEAF}
      <div><h1>${t("heroTitle")}</h1><p>${t("heroText")}</p></div>
    </section>
    <section class="auth-form"><div class="auth-box">
      <div class="langrow"><button class="pill" id="langBtn">${state.lang === "en" ? "বাংলা" : "English"}</button></div>
      <div class="tabs">
        <button data-tab="login" class="${!reg ? "active" : ""}">${t("login")}</button>
        <button data-tab="register" class="${reg ? "active" : ""}">${t("register")}</button>
      </div>
      <div id="authErr"></div>
      <div class="field" ${reg ? "" : "hidden"}><label for="fName">${t("name")}</label><input id="fName" type="text" autocomplete="name"></div>
      <div class="field"><label for="fPhone">${t("phone")}</label><input id="fPhone" type="tel" inputmode="numeric" maxlength="11" placeholder="${t("phoneHint")}" autocomplete="tel"></div>
      <div class="field"><label for="fPass">${t("password")}</label><input id="fPass" type="password" ${reg ? `placeholder="${t("passHint")}"` : ""} autocomplete="${reg ? "new-password" : "current-password"}"></div>
      <button class="btn big" id="authGo">${reg ? t("register") : t("login")}</button>
    </div></section>
  </div>`;
  $("#langBtn").addEventListener("click", () => setLang(state.lang === "en" ? "bn" : "en"));
  document.querySelectorAll(".tabs [data-tab]").forEach((b) =>
    b.addEventListener("click", () => { state.authTab = b.dataset.tab; render(); }));
  const go = async () => {
    const btn = $("#authGo");
    btn.disabled = true;
    $("#authErr").innerHTML = "";
    try {
      const body = { phone: $("#fPhone").value.trim(), password: $("#fPass").value };
      if (reg) body.name = $("#fName").value;
      const data = await api(reg ? "/api/register" : "/api/login", { method: "POST", json: body });
      state.token = data.token; state.user = data.user; state.view = "home";
      localStorage.setItem("ks_token", data.token);
      render();
    } catch (e) {
      $("#authErr").innerHTML = `<div class="err">${esc(e.message)}</div>`;
      btn.disabled = false;
    }
  };
  $("#authGo").addEventListener("click", go);
  ["fPhone", "fPass", "fName"].forEach((id) => $("#" + id).addEventListener("keydown", (e) => { if (e.key === "Enter") go(); }));
}

/* ---------------- page switching ---------------- */
function render() {
  renderTopbar();
  if (!state.user) { renderAuth(); return; }
  let page = PAGES.find((p) => p.id === state.view);
  if (!page || (page.adminOnly && state.user.role !== "admin")) {
    state.view = "home";
    page = PAGES.find((p) => p.id === "home");
  }
  page.render();
}
