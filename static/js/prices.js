/* KrishiSmart website - MARKET PRICES page */

Object.assign(I18N.en, {
  navPrices: "Market prices",
  pricesTitle: "Market prices",
  pricesLead: "Daily prices per kg. Compare markets before you sell.",
  allCrops: "All crops",
  allMarkets: "All markets",
  lowest: "Lowest price",
  highest: "Highest price",
  latestDay: "latest day",
  noPrices: "No prices found for this choice.",
  chooseCrop: "Choose crop",
  chooseMarket: "Choose market",
});
Object.assign(I18N.bn, {
  navPrices: "বাজারদর",
  pricesTitle: "বাজারদর",
  pricesLead: "প্রতি কেজির দৈনিক দাম। বিক্রির আগে বাজার তুলনা করুন।",
  allCrops: "সব ফসল",
  allMarkets: "সব বাজার",
  lowest: "সবচেয়ে কম দাম",
  highest: "সবচেয়ে বেশি দাম",
  latestDay: "সর্বশেষ দিন",
  noPrices: "এই বাছাইয়ের জন্য কোনো দাম পাওয়া যায়নি।",
  chooseCrop: "ফসল বাছুন",
  chooseMarket: "বাজার বাছুন",
});

async function renderPrices() {
  $("#app").innerHTML = `<div class="page"><h2>${t("pricesTitle")}</h2><p class="lead">${t("pricesLead")}</p><div id="pBody"></div></div>`;
  try {
    const [crops, markets] = await Promise.all([api("/api/crops"), api("/api/markets")]);
    $("#pBody").innerHTML = `
      <div class="filters">
        <div class="field"><label for="fc">${t("crop")}</label><select id="fc"><option value="">${t("allCrops")}</option>${crops.map((c) => `<option value="${c.id}">${esc(cName(c.name))}</option>`).join("")}</select></div>
        <div class="field"><label for="fm">${t("market")}</label><select id="fm"><option value="">${t("allMarkets")}</option>${markets.map((m) => `<option value="${m.id}">${esc(m.name)}${m.district ? " (" + esc(m.district) + ")" : ""}</option>`).join("")}</select></div>
      </div>
      <div id="hilo"></div><div id="ptable"></div>`;
    $("#fc").addEventListener("change", loadPrices);
    $("#fm").addEventListener("change", loadPrices);
    loadPrices();
  } catch (e) { $("#pBody").innerHTML = `<div class="err">${esc(e.message)}</div>`; }
}

async function loadPrices() {
  const crop = $("#fc").value, market = $("#fm").value;
  const qs = new URLSearchParams();
  if (crop) qs.set("crop_id", crop);
  if (market) qs.set("market_id", market);
  try {
    const rows = await api("/api/prices?" + qs.toString());
    if (!rows.length) { $("#hilo").innerHTML = ""; $("#ptable").innerHTML = `<div class="emptybox">${t("noPrices")}</div>`; return; }
    // lowest / highest on the latest day (only when one crop is chosen, so prices are comparable)
    let hilo = "";
    if (crop) {
      const latest = rows[0].price_date;
      const day = rows.filter((r) => r.price_date === latest);
      const lo = day.reduce((a, b) => (b.price_per_kg < a.price_per_kg ? b : a));
      const hi = day.reduce((a, b) => (b.price_per_kg > a.price_per_kg ? b : a));
      hilo = `<div class="hilo">
        <div class="low"><small>${t("lowest")} (${t("latestDay")}: ${esc(latest)})</small><b>৳ ${lo.price_per_kg.toFixed(1)}</b>${esc(lo.market)}</div>
        <div class="high"><small>${t("highest")} (${t("latestDay")}: ${esc(latest)})</small><b>৳ ${hi.price_per_kg.toFixed(1)}</b>${esc(hi.market)}</div></div>`;
    }
    $("#hilo").innerHTML = hilo;
    $("#ptable").innerHTML = `<div class="tablewrap"><table>
      <thead><tr><th>${t("crop")}</th><th>${t("market")}</th><th>${t("price")}</th><th>${t("date")}</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${esc(cName(r.crop))}</td><td>${esc(r.market)}${r.district ? ", " + esc(r.district) : ""}</td><td class="price">${r.price_per_kg.toFixed(1)}</td><td>${esc(r.price_date)}</td></tr>`).join("")}</tbody>
    </table></div>`;
  } catch (e) { $("#ptable").innerHTML = `<div class="err">${esc(e.message)}</div>`; }
}

registerPage({ id: "prices", navKey: "navPrices", order: 30, render: renderPrices });
