/* Stoneberized — language switch, menu, concerts list */
(function(){
  let lang = "en";
  try { const nav = (navigator.language||"").toLowerCase(); lang = localStorage.getItem("lang") || (nav.startsWith("fr") ? "fr" : nav.startsWith("nl") ? "nl" : nav.startsWith("de") ? "de" : "en"); } catch(e) {}
  if (!T[lang]) lang = "en";

  function renderShows(){
    const today = new Date(); today.setHours(0,0,0,0);
    const loc = { fr: "fr-BE", nl: "nl-BE", de: "de-BE" }[lang] || "en-GB";
    const fmt = d => d.toLocaleDateString(loc,{day:"2-digit",month:"short"}).replace(".","").toUpperCase();
    const tr = v => (v && typeof v === "object") ? (v[lang] || v.en || "") : (v || "");
    const row = s => {
      const d = new Date(s.date+"T00:00:00");
      const note = tr(s.note);
      const sub = [tr(s.city), note].filter(Boolean).join(" · ");
      return `<div class="show">
        <div class="date">${fmt(d)}<small>${d.getFullYear()}</small></div>
        <div><div class="venue">${tr(s.venue)}</div>${sub?`<div class="city">${sub}</div>`:""}</div>
        ${s.link?`<a class="tag" href="${s.link}" target="_blank" rel="noopener">${T[lang].info}</a>`:"<span></span>"}
      </div>`;
    };
    const up = SHOWS.filter(s=>new Date(s.date+"T00:00:00")>=today).sort((a,b)=>a.date.localeCompare(b.date));
    const past = SHOWS.filter(s=>new Date(s.date+"T00:00:00")<today).sort((a,b)=>b.date.localeCompare(a.date));
    if (!document.getElementById("upcoming")) return;
    document.getElementById("upcoming").innerHTML = up.length ? up.map(row).join("") : `<p class="empty">${T[lang].no_shows}</p>`;
    const LIMIT = 6, more = document.getElementById("past-more");
    document.getElementById("past").innerHTML = (pastAll ? past : past.slice(0, LIMIT)).map(row).join("");
    more.hidden = past.length <= LIMIT;
    more.textContent = pastAll ? T[lang].more_less : `${T[lang].more_all} (${past.length})`;
  }

  // shows: two tabs (upcoming / past) + "show all" for the past list
  let pastAll = false;
  function showTab(t){
    document.querySelectorAll(".stab").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === t));
    const u = document.getElementById("upcoming"), p = document.getElementById("past-wrap");
    if (u) u.hidden = t !== "up";
    if (p) p.hidden = t !== "past";
  }
  document.querySelectorAll(".stab").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
  const pm = document.getElementById("past-more");
  if (pm) pm.addEventListener("click", () => {
    pastAll = !pastAll; renderShows();
    if (!pastAll) document.getElementById("shows").scrollIntoView({behavior:"smooth"});
  });

  function renderGallery(){
    const g = document.getElementById("gallery");
    if (!g || typeof GALLERY === "undefined") return;
    g.innerHTML = GALLERY.map((p,i) => `<figure class="slide">
      <img src="img/gallery/${p.file}" alt="Stoneberized live ${i+1}" data-i="${i}" draggable="false">
      ${p.by ? `<figcaption><span data-i18n="photo_by">${T[lang].photo_by}</span> ${p.by}</figcaption>` : ""}
    </figure>`).join("");
    let cur = 0;
    const slides = () => [...g.querySelectorAll(".slide")];
    // place each photo: centre, previous on the left, next on the right, the others hidden — endless loop
    function layout(){
      const list = slides(), n = list.length;
      if (!n) { document.getElementById("photos").hidden = true; return; }
      cur = (cur % n + n) % n;
      const gap = Math.min(g.clientWidth * 0.4, 540);
      list.forEach((s, i) => {
        let d = i - cur;
        if (d > n/2) d -= n;
        if (d < -n/2) d += n;
        if (n === 2 && d === -1) d = 1;
        const a = Math.abs(d);
        s.dataset.pos = d === 0 ? "center" : a === 1 ? "side" : "hidden";
        const x = Math.max(-2, Math.min(2, d)) * gap;
        s.style.transform = `translate(calc(-50% + ${x}px), -50%) scale(${d === 0 ? 1 : 0.74})`;
        s.style.zIndex = 10 - Math.min(a, 9);
      });
    }
    const go = k => { cur += k; layout(); };
    g.querySelectorAll("img").forEach(img => img.addEventListener("error", () => { img.closest(".slide").remove(); layout(); }));
    g.addEventListener("click", e => {
      const s = e.target.closest(".slide"); if (!s) return;
      const list = slides(), i = list.indexOf(s), n = list.length;
      let d = i - cur; if (d > n/2) d -= n; if (d < -n/2) d += n;
      if (d === 0) openLb(i); else go(d > 0 ? 1 : -1);
    });
    document.querySelector(".gal-btn.prev").addEventListener("click", () => go(-1));
    document.querySelector(".gal-btn.next").addEventListener("click", () => go(1));
    // swipe on phones
    let sx = null;
    g.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, {passive:true});
    g.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); });
    addEventListener("resize", layout);
    layout();
    // lightbox (full screen)
    const lb = document.getElementById("lightbox"), lbImg = lb.querySelector("img");
    const imgs = () => [...g.querySelectorAll("img")];
    function openLb(i){ const list = imgs(); cur = (i + list.length) % list.length; lbImg.src = list[cur].src; lb.hidden = false; layout(); }
    lb.querySelector(".lb-close").addEventListener("click", () => lb.hidden = true);
    lb.querySelector(".lb-prev").addEventListener("click", e => { e.stopPropagation(); openLb(cur-1); });
    lb.querySelector(".lb-next").addEventListener("click", e => { e.stopPropagation(); openLb(cur+1); });
    lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
    addEventListener("keydown", e => {
      if (!lb.hidden) { if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowLeft") openLb(cur-1); if (e.key === "ArrowRight") openLb(cur+1); return; }
      const r = g.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0 && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }
    });
  }
  renderGallery();

  function apply(l){
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = T[l][el.dataset.i18n]; if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
    renderShows();
    try { localStorage.setItem("lang", l); } catch(e) {}
  }

  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => apply(b.dataset.lang)));
  apply(lang);

  // contact form → e-mail to stoneberized@outlook.com (via FormSubmit)
  const cf = document.getElementById("cform");
  if (cf) cf.addEventListener("submit", async e => {
    e.preventDefault();
    const st = cf.querySelector(".cform-status"), btn = cf.querySelector("button");
    if (cf._honey.value) return;
    const f = new FormData(cf);
    const data = {
      Nom: f.get("name"), email: f.get("email"), Titre: f.get("title"), Message: f.get("message"),
      _subject: "Site Stoneberized : " + f.get("title"), _replyto: f.get("email"), _template: "table", _captcha: "false"
    };
    btn.disabled = true; st.className = "cform-status"; st.textContent = T[lang].f_sending;
    try {
      const r = await fetch("https://formsubmit.co/ajax/stoneberized@outlook.com", {
        method: "POST", headers: {"Content-Type": "application/json", "Accept": "application/json"}, body: JSON.stringify(data)
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === false || j.success === "false") throw new Error(j.message || r.status);
      cf.reset(); st.classList.add("ok"); st.textContent = T[lang].f_ok;
    } catch(err) {
      st.classList.add("err"); st.textContent = T[lang].f_err;
    } finally { btn.disabled = false; }
  });

  // show day: yellow fireworks + message for ~4 s (preview: ?jourdeconcert)
  (function showDay(){
    if (typeof SHOWS === "undefined") return;
    const pad = n => String(n).padStart(2,"0"), now = new Date();
    const iso = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
    const preview = /[?&]jourdeconcert/.test(location.search);
    const show = preview ? SHOWS.filter(s=>s.date>=iso).sort((a,b)=>a.date.localeCompare(b.date))[0] : SHOWS.find(s=>s.date===iso);
    if (!show) return;
    if (!preview) { try { const k = "showday-"+iso; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k,"1"); } catch(e) {} }
    const tr = v => (v && typeof v === "object") ? (v[lang] || v.en || "") : (v || "");
    const line = tr(show.tonight) || `${T[lang].showday_at} ${tr(show.venue)}${lang==="fr"?" !":"!"}`;
    const ov = document.createElement("div");
    ov.className = "showday";
    ov.innerHTML = `<canvas></canvas><div class="showday-txt"><div class="showday-h">${T[lang].showday}</div><div class="showday-p">${line}</div></div>`;
    document.body.appendChild(ov);
    const cv = ov.querySelector("canvas"), cx = cv.getContext("2d");
    const dpr = Math.min(devicePixelRatio||1, 2);
    const size = () => { cv.width = innerWidth*dpr; cv.height = innerHeight*dpr; cx.setTransform(dpr,0,0,dpr,0,0); };
    size(); addEventListener("resize", size);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cols = ["#ffd400","#ffe14d","#ffc400","#fff3a6","#ffb800"];
    let parts = [], rockets = [], t0 = performance.now(), last = t0, launched = 0, done = false, raf;
    const W = () => innerWidth, H = () => innerHeight, rnd = (a,b) => a + Math.random()*(b-a);
    function launch(){
      rockets.push({ x: rnd(W()*.12, W()*.88), y: H()+10, vx: rnd(-40,40), vy: -rnd(H()*.95, H()*1.25), ty: rnd(H()*.12, H()*.45) });
    }
    function burst(x,y){
      const n = 70 + Math.random()*40|0, sp = rnd(160, 300);
      for (let i=0;i<n;i++){
        const a = Math.PI*2*i/n + rnd(-.05,.05), v = sp*rnd(.55,1);
        parts.push({ x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v, life: rnd(1, 1.6), age: 0, c: cols[Math.random()*cols.length|0] });
      }
    }
    function frame(t){
      const dt = Math.min((t-last)/1000, .05); last = t;
      const el = t - t0;
      if (!calm && el < 2600 && launched < Math.floor(el/220)+1) { launch(); launched++; }
      cx.globalCompositeOperation = "destination-out";
      cx.fillStyle = "rgba(0,0,0,.22)"; cx.fillRect(0,0,W(),H());
      cx.globalCompositeOperation = "lighter";
      rockets = rockets.filter(r => {
        r.x += r.vx*dt; r.y += r.vy*dt; r.vy += 260*dt;
        cx.fillStyle = "#fff3a6"; cx.beginPath(); cx.arc(r.x, r.y, 2.2, 0, 7); cx.fill();
        if (r.y <= r.ty || r.vy >= 0) { burst(r.x, r.y); return false; }
        return true;
      });
      parts = parts.filter(p => {
        p.age += dt; if (p.age > p.life) return false;
        p.vx *= .985; p.vy = p.vy*.985 + 90*dt; p.x += p.vx*dt; p.y += p.vy*dt;
        cx.globalAlpha = Math.max(0, 1 - p.age/p.life);
        cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2, 0, 7); cx.fill();
        return true;
      });
      cx.globalAlpha = 1;
      if (!done) raf = requestAnimationFrame(frame);
    }
    function close(){
      if (done) return; done = true;
      ov.classList.add("out");
      setTimeout(() => { cancelAnimationFrame(raf); ov.remove(); removeEventListener("resize", size); }, 600);
    }
    raf = requestAnimationFrame(frame);
    requestAnimationFrame(() => ov.classList.add("in"));
    setTimeout(close, 4000);
    ov.addEventListener("click", close);
    addEventListener("keydown", e => { if (e.key === "Escape") close(); }, { once: true });
  })();

  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  document.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));
  addEventListener("scroll",()=>nav.classList.toggle("solid",scrollY>40),{passive:true});
})();
