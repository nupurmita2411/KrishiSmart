/* KrishiSmart website - ADMIN dashboard (prices, remedies, users) */

Object.assign(I18N.en, {
  navAdmin: "Admin",
  adminTitle: "Admin dashboard",
  tabPrices: "Prices",
  tabDiseases: "Diseases and remedies",
  tabUsers: "Users",
  addPrice: "Add today's price",
  pricePerKg: "Price per kg (৳)",
  newMarket: "Add a new market",
  marketName: "Market name",
  district: "District",
  recent: "Recent prices",
  diseaseName: "Disease name",
  remedyText: "Remedy steps",
  symptomsText: "Symptoms",
});
Object.assign(I18N.bn, {
  navAdmin: "অ্যাডমিন",
  adminTitle: "অ্যাডমিন ড্যাশবোর্ড",
  tabPrices: "দাম",
  tabDiseases: "রোগ ও করণীয়",
  tabUsers: "ব্যবহারকারী",
  addPrice: "আজকের দাম যোগ করুন",
  pricePerKg: "প্রতি কেজির দাম (৳)",
  newMarket: "নতুন বাজার যোগ করুন",
  marketName: "বাজারের নাম",
  district: "জেলা",
  recent: "সাম্প্রতিক দাম",
  diseaseName: "রোগের নাম",
  remedyText: "করণীয় ধাপ",
  symptomsText: "লক্ষণ",
});

state.adminTab = "prices";

async function renderAdmin() {
  $("#app").innerHTML = `<div class="page"><h2>${t("adminTitle")}</h2>
    <div class="subtabs">
      ${[["prices", "tabPrices"], ["diseases", "tabDiseases"], ["users", "tabUsers"]].map(([k, l]) =>
        `<button data-at="${k}" class="${state.adminTab === k ? "active" : ""}">${t(l)}</button>`).join("")}
    </div><div id="aBody"></div></div>`;
  document.querySelectorAll("[data-at]").forEach((b) =>
    b.addEventListener("click", () => { state.adminTab = b.dataset.at; renderAdmin(); }));
  try {
    if (state.adminTab === "prices") await adminPrices();
    else if (state.adminTab === "diseases") await adminDiseases();
    else await adminUsers();
  } catch (e) { $("#aBody").innerHTML = `<div class="err">${esc(e.message)}</div>`; }
}

async function adminPrices() {
  const [crops, markets, rows] = await Promise.all([api("/api/crops"), api("/api/markets"), api("/api/prices")]);
  const today = new Date().toISOString().slice(0, 10);
  $("#aBody").innerHTML = `
    <h3>${t("addPrice")}</h3>
    <div class="formrow">
      <div class="field"><label for="ac">${t("crop")}</label><select id="ac">${crops.map((c) => `<option value="${c.id}">${esc(cName(c.name))}</option>`).join("")}</select></div>
      <div class="field"><label for="am">${t("market")}</label><select id="am">${markets.map((m) => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}</select></div>
      <div class="field"><label for="ap">${t("pricePerKg")}</label><input id="ap" type="number" step="0.1" min="0"></div>
      <div class="field"><label for="ad">${t("date")}</label><input id="ad" type="date" value="${today}"></div>
      <button class="btn" id="apBtn">${t("add")}</button>
    </div>
    <h3>${t("newMarket")}</h3>
    <div class="formrow">
      <div class="field"><label for="mn">${t("marketName")}</label><input id="mn" type="text"></div>
      <div class="field"><label for="md">${t("district")}</label><input id="md" type="text"></div>
      <button class="btn ghost" id="mBtn">${t("add")}</button>
    </div>
    <h3>${t("recent")}</h3>
    <div class="tablewrap"><table><thead><tr><th>${t("crop")}</th><th>${t("market")}</th><th>${t("price")}</th><th>${t("date")}</th><th></th></tr></thead>
    <tbody>${rows.slice(0, 40).map((r) => `<tr><td>${esc(cName(r.crop))}</td><td>${esc(r.market)}</td><td class="price">${r.price_per_kg.toFixed(1)}</td><td>${esc(r.price_date)}</td><td><button class="btn danger small" data-delp="${r.id}">${t("del")}</button></td></tr>`).join("")}</tbody></table></div>`;
  $("#apBtn").addEventListener("click", async () => {
    try {
      await api("/api/admin/prices", { method: "POST", json: {
        crop_id: +$("#ac").value, market_id: +$("#am").value,
        price_per_kg: parseFloat($("#ap").value), price_date: $("#ad").value || null } });
      toast(t("saved")); renderAdmin();
    } catch (e) { toast(e.message, true); }
  });
  $("#mBtn").addEventListener("click", async () => {
    try {
      await api("/api/admin/markets", { method: "POST", json: { name: $("#mn").value, district: $("#md").value } });
      toast(t("saved")); renderAdmin();
    } catch (e) { toast(e.message, true); }
  });
  document.querySelectorAll("[data-delp]").forEach((b) => b.addEventListener("click", async () => {
    if (!confirm(t("confirmDelete"))) return;
    try { await api("/api/admin/prices/" + b.dataset.delp, { method: "DELETE" }); toast(t("removed")); renderAdmin(); }
    catch (e) { toast(e.message, true); }
  }));
}

async function adminDiseases() {
  const rows = await api("/api/admin/diseases");
  $("#aBody").innerHTML = rows.map((d) => `
    <div class="dcard">
      <small>${esc(cName(d.crop))} · ${esc(d.label)}</small>
      <div class="field"><label>${t("diseaseName")}</label><input type="text" data-f="name" data-id="${d.id}" value="${esc(d.name)}"></div>
      <div class="field"><label>${t("symptomsText")}</label><textarea data-f="symptoms" data-id="${d.id}">${esc(d.symptoms)}</textarea></div>
      <div class="field"><label>${t("remedyText")}</label><textarea data-f="remedy" data-id="${d.id}">${esc(d.remedy)}</textarea></div>
      <button class="btn small" data-save="${d.id}">${t("save")}</button>
    </div>`).join("");
  document.querySelectorAll("[data-save]").forEach((b) => b.addEventListener("click", async () => {
    const id = b.dataset.save;
    const get = (f) => document.querySelector(`[data-f="${f}"][data-id="${id}"]`).value;
    try {
      await api("/api/admin/diseases/" + id, { method: "PUT", json: { name: get("name"), symptoms: get("symptoms"), remedy: get("remedy") } });
      toast(t("saved"));
    } catch (e) { toast(e.message, true); }
  }));
}

async function adminUsers() {
  const rows = await api("/api/admin/users");
  $("#aBody").innerHTML = `<div class="tablewrap"><table><thead><tr><th>${t("name")}</th><th>${t("phone")}</th><th>${t("role")}</th><th></th></tr></thead>
    <tbody>${rows.map((u) => `<tr><td>${esc(u.name)}</td><td>${esc(u.phone)}</td><td>${esc(u.role)}</td>
    <td>${u.id === state.user.id ? "" : `<button class="btn danger small" data-delu="${u.id}">${t("del")}</button>`}</td></tr>`).join("")}</tbody></table></div>`;
  document.querySelectorAll("[data-delu]").forEach((b) => b.addEventListener("click", async () => {
    if (!confirm(t("confirmDelete"))) return;
    try { await api("/api/admin/users/" + b.dataset.delu, { method: "DELETE" }); toast(t("removed")); renderAdmin(); }
    catch (e) { toast(e.message, true); }
  }));
}

registerPage({ id: "admin", navKey: "navAdmin", order: 100, adminOnly: true, render: renderAdmin });
