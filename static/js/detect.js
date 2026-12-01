/* KrishiSmart website - CHECK PLANT page (upload a leaf photo, show the AI result) */

Object.assign(I18N.en, {
  navDetect: "Check plant",
  detectTitle: "Check your plant",
  detectLead: "Upload a clear photo of one leaf. You will get the disease name and what to do.",
  dropTitle: "Tap to choose a leaf photo",
  dropSub: "or drop it here (JPG or PNG, up to 5 MB)",
  change: "Choose another photo",
  tips: "For best results: one leaf, good daylight, plain background, photo in focus.",
  check: "Check my plant",
  checking: "Checking your leaf...",
  resultEmpty: "Your result will appear here.",
  confidence: "Sureness",
  symptoms: "What you may see",
  remedy: "What to do",
  otherChances: "Other possibilities",
  demoNote: "DEMO MODE: the trained model file was not found, so this result is fake. Copy krishismart_model.keras and class_names.json into the models folder and restart.",
  advice: "This tool helps you decide. For medicine and doses, please ask an agriculture officer.",
});
Object.assign(I18N.bn, {
  navDetect: "গাছ পরীক্ষা",
  detectTitle: "আপনার গাছ পরীক্ষা করুন",
  detectLead: "একটি পাতার পরিষ্কার ছবি দিন। রোগের নাম ও করণীয় জানতে পারবেন।",
  dropTitle: "পাতার ছবি বেছে নিতে ট্যাপ করুন",
  dropSub: "অথবা এখানে ছেড়ে দিন (JPG বা PNG, সর্বোচ্চ ৫ MB)",
  change: "অন্য ছবি বেছে নিন",
  tips: "ভালো ফলের জন্য: একটি পাতা, দিনের আলো, সাদাসিধে পেছনের দিক, ছবি পরিষ্কার।",
  check: "আমার গাছ পরীক্ষা করুন",
  checking: "আপনার পাতা পরীক্ষা হচ্ছে...",
  resultEmpty: "আপনার ফলাফল এখানে দেখা যাবে।",
  confidence: "নিশ্চিততা",
  symptoms: "যা দেখতে পারেন",
  remedy: "করণীয়",
  otherChances: "অন্যান্য সম্ভাবনা",
  demoNote: "ডেমো মোড: প্রশিক্ষিত মডেল ফাইল পাওয়া যায়নি, তাই এই ফলাফল নকল। krishismart_model.keras ও class_names.json ফাইল models ফোল্ডারে রেখে সার্ভার আবার চালু করুন।",
  advice: "এই টুল সিদ্ধান্তে সাহায্য করে। ওষুধ ও মাত্রার জন্য কৃষি কর্মকর্তার পরামর্শ নিন।",
});

// data this page remembers while you use the site
state.picked = null;   // chosen photo
state.result = null;   // last result
state.busy = false;
LOGOUT_HOOKS.push(() => { state.picked = null; state.result = null; });

const UPLOAD_ICON = `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 6C48 20 54 36 32 58 10 36 16 20 32 6Z" fill="#dcebd9" stroke="#2f8a4f" stroke-width="3"/><path d="M32 22v22M24 30l8-8 8 8" stroke="#2f8a4f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function renderDetect() {
  $("#app").innerHTML = `
  <div class="page">
    <h2>${t("detectTitle")}</h2>
    <p class="lead">${t("detectLead")}</p>
    <div class="detect">
      <div>
        <div class="drop" id="drop" tabindex="0" role="button" aria-label="${t("dropTitle")}"></div>
        <input type="file" id="file" accept="image/jpeg,image/png" hidden>
        <p class="tips">${t("tips")}</p>
        <button class="btn big" id="checkBtn" disabled>${t("check")}</button>
      </div>
      <div id="resultBox"></div>
    </div>
  </div>`;
  paintDrop();
  paintResult();

  const drop = $("#drop"), file = $("#file");
  drop.addEventListener("click", () => file.click());
  drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); file.click(); } });
  ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", (e) => pickFile(e.dataTransfer.files[0]));
  file.addEventListener("change", () => pickFile(file.files[0]));
  $("#checkBtn").addEventListener("click", runCheck);
  $("#checkBtn").disabled = !state.picked || state.busy;
}

function pickFile(f) {
  if (!f) return;
  if (!["image/jpeg", "image/png"].includes(f.type)) { toast("JPG / PNG only", true); return; }
  if (f.size > 5 * 1024 * 1024) { toast("Max 5 MB", true); return; }
  state.picked = f;
  state.result = null;
  paintDrop();
  paintResult();
  $("#checkBtn").disabled = false;
}

function paintDrop() {
  const drop = $("#drop");
  if (!drop) return;
  if (state.picked) {
    const url = URL.createObjectURL(state.picked);
    drop.innerHTML = `<img src="${url}" alt=""><small>${t("change")}</small>`;
  } else {
    drop.innerHTML = `${UPLOAD_ICON}<b>${t("dropTitle")}</b><small>${t("dropSub")}</small>`;
  }
}

async function runCheck() {
  if (!state.picked || state.busy) return;
  state.busy = true;
  $("#checkBtn").disabled = true;
  $("#resultBox").innerHTML = `<div class="panel empty"><div><div class="spinner"></div>${t("checking")}</div></div>`;
  try {
    const form = new FormData();
    form.append("file", state.picked);
    state.result = await api("/api/diagnose", { method: "POST", body: form });
  } catch (e) {
    state.result = null;
    toast(e.message, true);
  }
  state.busy = false;
  if ($("#checkBtn")) { $("#checkBtn").disabled = false; paintResult(); }
}

function paintResult() {
  const box = $("#resultBox");
  if (!box) return;
  const r = state.result;
  if (!r) { box.innerHTML = `<div class="panel empty">${t("resultEmpty")}</div>`; return; }

  const pct = Math.round(r.confidence * 100);
  const demo = r.demo ? `<div class="note">${t("demoNote")}</div>` : "";
  const alts = `<div class="alts"><b>${t("otherChances")}</b>${r.top3.map((a) =>
    `<div class="bar"><span style="min-width:150px">${esc(dName(a.label, a.name))}</span><div><i style="width:${Math.round(a.probability * 100)}%"></i></div><span>${Math.round(a.probability * 100)}%</span></div>`).join("")}</div>`;

  if (r.status === "uncertain") {
    box.innerHTML = `${demo}<div class="panel status-sick">
      <div class="result-head"><div class="ring" style="--pct:${pct};--c:var(--marigold)"><span>${pct}%</span></div>
      <div><h2>${t("unsureTitle")}</h2></div></div>
      <p>${t("unsureText")}</p>${alts}</div>`;
    return;
  }
  const d = r.disease;
  const cls = r.healthy ? "status-ok" : "status-sick";
  const color = r.healthy ? "var(--leaf)" : "var(--blight)";
  box.innerHTML = `${demo}<div class="panel ${cls}">
    <div class="result-head">
      <div class="ring" style="--pct:${pct};--c:${color}"><span>${pct}%</span></div>
      <div><p class="crop-tag">${esc(cName(d.crop))} · ${t("confidence")}</p><h2>${esc(r.healthy ? t("healthy") : dName(d.label, d.name))}</h2></div>
    </div>
    <div class="block"><h3>${t("symptoms")}</h3><p>${esc(d.symptoms)}</p></div>
    <div class="block"><h3>${t("remedy")}</h3><p>${esc(d.remedy)}</p></div>
    ${alts}
    <div class="block"><small>${t("advice")}</small></div>
  </div>`;
}

registerPage({ id: "detect", navKey: "navDetect", order: 20, render: renderDetect });
