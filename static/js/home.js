/* KrishiSmart website - HOME page (welcome banner, numbers, how it works) */

function renderHome() {
  const first = esc((state.user.name || "").split(" ")[0]);
  $("#app").innerHTML = `
  <section class="hero">
    <div class="hero-in">
      <div class="hero-text">
        <p class="eyebrow">${t("homeEyebrow")}</p>
        <h1>${t("homeHello")} ${first}</h1>
        <p class="hero-sub">${t("homeSub")}</p>
        <div class="hero-actions">
          ${hasPage("detect") ? `<button class="btn gold" data-go="detect">${t("tileCheck")}</button>` : ""}
          ${hasPage("prices") ? `<button class="btn outline-light" data-go="prices">${t("heroPricesBtn")}</button>` : ""}
        </div>
      </div>
      ${HERO_LEAF}
    </div>
  </section>
  <div class="page rise">
    <div class="stats">
      <div class="stat"><b>${CLASS_LIST.length}</b><span>${t("statClasses")}</span></div>
      <div class="stat"><b>2</b><span>${t("statCrops")}</span></div>
      <div class="stat"><b>${esc(SITE.accuracy)}</b><span>${t("statAcc")}</span></div>
      <div class="stat"><b>2</b><span>${t("statLang")}</span></div>
    </div>
    <h2>${t("howTitle")}</h2>
    <div class="steps">
      ${[1, 2, 3].map((n) => `<div class="step"><i>${n}</i><h3>${t("how" + n + "t")}</h3><p>${t("how" + n)}</p></div>`).join("")}
    </div>
    ${hasPage("about") ? `<p style="margin-top:1.6rem"><button class="btn ghost" data-go="about">${t("aboutCta")}</button></p>` : ""}
  </div>`;
  document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => goTo(b.dataset.go)));
}

registerPage({ id: "home", navKey: "navHome", order: 10, render: renderHome });
