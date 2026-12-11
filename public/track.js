// Statistiche visite (gestionale clienti). File esterno perché la CSP blocca gli script inline.
(function () {
  try {
    if (/[?&]notrack/.test(location.search)) localStorage.notrack = "1";
    if (localStorage.notrack) return;
  } catch (e) {}
  if (
    /^(localhost|127\.|192\.168\.)/.test(location.hostname) ||
    navigator.webdriver
  )
    return;
  var u = "https://pkatuwrcghdnuqpkhlnn.supabase.co/rest/v1/rpc/track",
    k = "sb_publishable_z_bMFPMNuN2Ed7D1Lt9FEw_lxP4VUnl",
    s = "a26f6f9d-c884-4c72-b38f-1dab050b476c",
    l;
  function t(r) {
    var p = location.pathname;
    if (p === l) return;
    l = p;
    fetch(u, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json", apikey: k },
      body: JSON.stringify({
        p_site: s,
        p_path: p,
        p_referrer: r,
        p_source: new URLSearchParams(location.search).get("utm_source"),
      }),
    }).catch(function () {});
  }
  t(document.referrer || null);
  var h = history.pushState;
  history.pushState = function () {
    h.apply(this, arguments);
    t(null);
  };
  addEventListener("popstate", function () {
    t(null);
  });
})();
