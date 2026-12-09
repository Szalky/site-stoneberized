/* Stoneberized — press kit page (epk.html): live history table + press photos.
   Shows come from SHOWS in data.js. Press photos: edit PRESS below. */
(function(){
  const PRESS = [
    { file: "img/gallery/01.jpg", by: "Hugues Pagacz / Reflektor" },
    { file: "img/gallery/03.jpg", by: "Hugues Pagacz / Reflektor" },
    { file: "img/band.jpg", by: "" },
    { file: "img/wage-effect.jpg", by: "", cover: true },
  ];
  const lang = () => (["fr","nl","de"].includes(document.documentElement.lang) ? document.documentElement.lang : "en");
  const tr = v => (v && typeof v === "object") ? (v[lang()] || v.en || "") : (v || "");
  const fmt = iso => iso.split("-").reverse().join("/");

  function shows(){
    const up = document.getElementById("epk-up"), past = document.getElementById("epk-past");
    if (!up || typeof SHOWS === "undefined") return;
    const today = new Date(); today.setHours(0,0,0,0);
    const row = s => `<tr><td class="d">${fmt(s.date)}</td><td class="v">${tr(s.venue)}${s.note && new Date(s.date+"T00:00:00") >= today ? ` <small>${tr(s.note)}</small>` : ""}</td><td class="c">${tr(s.city).replace(/, BE$/, "")}</td></tr>`;
    const isUp = s => new Date(s.date+"T00:00:00") >= today;
    up.innerHTML = SHOWS.filter(isUp).sort((a,b)=>a.date.localeCompare(b.date)).map(row).join("");
    past.innerHTML = SHOWS.filter(s=>!isUp(s)).sort((a,b)=>b.date.localeCompare(a.date)).map(row).join("");
  }

  function photos(){
    const g = document.getElementById("epk-photos"); if (!g) return;
    const L = { en: { dl: "Download", by: "Photo:", cover: "EP cover" }, fr: { dl: "Télécharger", by: "Photo :", cover: "Pochette de l’EP" }, nl: { dl: "Download", by: "Foto:", cover: "EP-cover" }, de: { dl: "Herunterladen", by: "Foto:", cover: "EP-Cover" } }[lang()];
    g.innerHTML = PRESS.map(p => `<figure>
      <a href="${p.file}" target="_blank" rel="noopener"><img src="${p.file}" alt="Stoneberized" loading="lazy"></a>
      <figcaption><span>${p.cover ? L.cover : (p.by ? `${L.by} ${p.by}` : "")}</span><a class="tag" href="${p.file}" download>${L.dl}</a></figcaption>
    </figure>`).join("");
  }

  // "EPK" button: opens a small menu to pick the language of the PDF.
  // To add a language: upload the PDF to img/ and add its name below.
  const PDFS = { fr: "img/Stoneberized_EPK_2027_FR.pdf", en: "img/Stoneberized_EPK_2027_EN.pdf", nl: "img/Stoneberized_EPK_2027_NL.pdf", de: "img/Stoneberized_EPK_2027_DE.pdf" };
  const NAMES = { fr: "Français", en: "English", nl: "Nederlands", de: "Deutsch" };
  const dlBtn = document.getElementById("epk-dl-btn"), dlMenu = document.getElementById("epk-dl-menu");
  function dlList(){
    const box = document.getElementById("epk-dl-list"); if (!box) return;
    const soon = (T[lang()] || T.en).epk_soon;
    box.innerHTML = ["fr","en","nl","de"].map(k => PDFS[k]
      ? `<a href="${PDFS[k]}" download><b>${k.toUpperCase()}</b> ${NAMES[k]}</a>`
      : `<span class="off"><b>${k.toUpperCase()}</b> ${NAMES[k]} <i>${soon}</i></span>`).join("");
  }
  if (dlBtn && dlMenu) {
    const show = v => { dlMenu.hidden = !v; dlBtn.setAttribute("aria-expanded", v); };
    dlBtn.addEventListener("click", e => { e.stopPropagation(); show(dlMenu.hidden); });
    dlMenu.addEventListener("click", e => { if (e.target.closest("a")) setTimeout(() => show(false), 100); });
    document.addEventListener("click", e => { if (!e.target.closest(".epk-dl")) show(false); });
    addEventListener("keydown", e => { if (e.key === "Escape") show(false); });
  }

  // "Booking contact" buttons open the contact form (same form + sending as on the home page, see site.js)
  const modal = document.getElementById("cmodal");
  if (modal) {
    const open = () => { modal.hidden = false; document.body.style.overflow = "hidden"; setTimeout(() => modal.querySelector("input[name=name]").focus(), 50); };
    const close = () => { modal.hidden = true; document.body.style.overflow = ""; };
    document.querySelectorAll(".open-form").forEach(b => b.addEventListener("click", open));
    modal.querySelector(".cmodal-close").addEventListener("click", close);
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) close(); });
  }

  function render(){ shows(); photos(); dlList(); }
  render();
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setTimeout(render)));
})();
