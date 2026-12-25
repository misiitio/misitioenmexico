/* Indicadores IMCO en vivo: lee imco.json (archivo de datos actualizable)
   sin recargar la página. Para actualizar el índice basta editar imco.json. */
(function () {
  "use strict";
  var boxes = document.querySelectorAll("[data-imco-state]");
  if (!boxes.length) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function changeText(change) {
    if (change > 0) return "▲ subió " + change + (change === 1 ? " lugar" : " lugares");
    if (change < 0) return "▼ bajó " + Math.abs(change) + (change === -1 ? " lugar" : " lugares");
    return "→ sin cambio";
  }

  function render(data) {
    boxes.forEach(function (box) {
      var slug = box.getAttribute("data-imco-state");
      var st = data && data.states && data.states[slug];
      if (!st) {
        box.innerHTML = '<p class="mx-imco-error">Indicadores IMCO no disponibles por ahora.</p>';
        return;
      }
      var bars = "";
      (data.subindices || []).forEach(function (label, i) {
        var pos = st.positions && st.positions[i];
        var width = pos ? Math.round(((33 - pos) / 32) * 100) : 0;
        bars +=
          '<div class="mx-imco-row">' +
          '<span class="mx-imco-label">' + esc(label) + "</span>" +
          '<span class="mx-imco-track"><span class="mx-imco-bar" style="width:' + width + '%"></span></span>' +
          '<span class="mx-imco-pos">' + (pos ? "#" + esc(pos) : "—") + "</span>" +
          "</div>";
      });
      box.innerHTML =
        '<h2 class="mx-imco-title">¿Cómo va ' + esc(st.name) + "?</h2>" +
        '<p class="mx-imco-rank">Lugar <strong>' + esc(st.rank) + " de 32</strong>" +
        " · Competitividad <strong>" + esc(st.level) + "</strong>" +
        ' · <span class="mx-imco-change">' + esc(changeText(st.change)) + "</span></p>" +
        bars +
        '<p class="mx-imco-source">Fuente: <a href="' + esc(data.sourceUrl) +
        '" target="_blank" rel="noopener">IMCO, Índice de Competitividad Estatal ' +
        esc(data.edition) + "</a> (publicado el " + esc(data.published) +
        "). Posición de cada subíndice entre las 32 entidades; barra más larga, mejor lugar.</p>";
    });
  }

  function load() {
    fetch("./imco.json?v=" + Date.now(), { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("imco.json " + r.status);
        return r.json();
      })
      .then(render)
      .catch(function () {
        boxes.forEach(function (box) {
          if (!box.querySelector(".mx-imco-rank")) {
            box.innerHTML = '<p class="mx-imco-error">Indicadores IMCO no disponibles por ahora.</p>';
          }
        });
      });
  }

  load();
  /* En vivo sin recargar: revisa el archivo de datos cada 6 horas y al volver a la página. */
  setInterval(load, 6 * 60 * 60 * 1000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) load();
  });
  window.addEventListener("pageshow", load);
  window.addEventListener("online", load);
})();
