/* KrishiSmart website - HISTORY page (your past photos and results) */

Object.assign(I18N.en, {
  navHistory: "My history",
  historyTitle: "My history",
  historyLead: "Your past photos and results.",
  noHistory: "You have not checked any plant yet. Go to Check plant and upload a photo.",
  unsureTag: "Not sure",
});
Object.assign(I18N.bn, {
  navHistory: "আমার ইতিহাস",
  historyTitle: "আমার ইতিহাস",
  historyLead: "আপনার আগের ছবি ও ফলাফল।",
  noHistory: "আপনি এখনো কোনো গাছ পরীক্ষা করেননি। গাছ পরীক্ষা পাতায় গিয়ে ছবি দিন।",
  unsureTag: "নিশ্চিত নয়",
});

async function renderHistory() {
  $("#app").innerHTML = `<div class="page"><h2>${t("historyTitle")}</h2><p class="lead">${t("historyLead")}</p><div id="hBody"></div></div>`;
  try {
    const rows = await api("/api/history");
    if (!rows.length) { $("#hBody").innerHTML = `<div class="emptybox">${t("noHistory")}</div>`; return; }
    $("#hBody").innerHTML = `<div class="grid">${rows.map((r) => {
      let tag, title;
      if (!r.disease) { tag = `<span class="tag unsure">${t("unsureTag")}</span>`; title = t("unsureTitle"); }
      else if (r.healthy) { tag = `<span class="tag ok">${t("healthy")}</span>`; title = dName(r.label, r.disease); }
      else { tag = `<span class="tag sick">${Math.round(r.confidence * 100)}%</span>`; title = dName(r.label, r.disease); }
      return `<div class="shot"><img src="${esc(r.image_url)}" alt="" loading="lazy"><div><b>${esc(title)}</b>${tag}<br><small>${esc(r.created_at)}</small></div></div>`;
    }).join("")}</div>`;
  } catch (e) { $("#hBody").innerHTML = `<div class="err">${esc(e.message)}</div>`; }
}

registerPage({ id: "history", navKey: "navHistory", order: 40, render: renderHistory });
