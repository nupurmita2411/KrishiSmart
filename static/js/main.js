/* KrishiSmart website - START (runs last, after every page file has loaded) */
(async function init() {
  document.documentElement.lang = state.lang === "bn" ? "bn" : "en";
  if (state.token) {
    try { state.user = await api("/api/me"); } catch (e) { state.token = null; localStorage.removeItem("ks_token"); }
  }
  render();
})();
