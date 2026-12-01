/* MATTE. — le site : la canette qu'on compose, la carte du bar, le rituel (bol animé au défilement), la boutique, les ateliers, les cartes
   cadeaux, le panier et la commande à emporter. Les envois partent vers Growth Gusto (gg-link.js) ; la carte suit la démo (w/gg-site-kit.js). */
(function () {
  "use strict";
  const P = window.MT, C = P.C, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const r2 = (v) => Math.round(v * 100) / 100;
  const eur = (v) => r2(v).toLocaleString("fr-FR", { minimumFractionDigits: Number.isInteger(r2(v)) ? 0 : 2, maximumFractionDigits: 2 }).replace(/[  ]/g, " ") + " €";
  const ico = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const GG = (s) => `<svg width="${s}" height="${s}" aria-hidden="true"><use href="#gg"/></svg>`;
  const OK = `<span class="ok">${ico("check")}</span>`;
  const pad = (n) => String(n).padStart(2, "0");
  const dkey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const mins = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const hm = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  const hmFr = (m) => `${Math.floor(m / 60)}h${m % 60 ? pad(m % 60) : ""}`;
  const DAYS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vis = (L) => L.filter((x) => !x.off);
  let ALL = new Map();
  const index = () => { ALL = new Map(); [...P.carte.flatMap((c) => c.items), ...P.shop].forEach((x) => ALL.set(x.id, x)); };
  index();
  const isShop = (id) => P.shop.some((x) => x.id === id) || /^mt-s-/.test(id);

  let tt; const toast = (m) => { const t = $("#toast"); $("span", t).textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600); };

  /* ───── les récipients, dessinés d'après les calques de chaque boisson ───── */
  let uid = 0;
  const col = (k) => C[k] || k;
  function grad(id, layers) {
    /* du haut vers le bas, avec un fondu doux entre deux couches : le « marbré » d'un iced latte */
    const L = layers.slice().reverse(); let y = 0; const st = [];
    L.forEach(([k, f], i) => {
      const a = y, b = y + f, c = col(k), soft = i === L.length - 1 ? 0 : Math.min(.07, f * .3);
      st.push(`<stop offset="${(i ? a + .02 : a).toFixed(3)}" stop-color="${c}"/>`, `<stop offset="${Math.max(a, b - soft).toFixed(3)}" stop-color="${c}"/>`);
      y = b;
    });
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.join("")}</linearGradient>`;
  }
  function vessel(x) {
    const id = "v" + (++uid), L = x.l || [["matcha", 1]];
    if (x.v === "can") {
      const top = 46, h = 148;
      return `<svg viewBox="0 0 100 210" aria-hidden="true"><defs>${grad(id, L)}<clipPath id="${id}c"><rect x="17" y="24" width="66" height="176" rx="8"/></clipPath><linearGradient id="${id}m" x1="0" x2="1"><stop offset="0" stop-color="#b9b6ae"/><stop offset=".5" stop-color="#eeece7"/><stop offset="1" stop-color="#a9a59c"/></linearGradient></defs>
        <rect x="13" y="20" width="74" height="184" rx="11" fill="rgba(255,255,255,.45)" stroke="rgba(53,63,31,.16)"/>
        <g clip-path="url(#${id}c)"><rect x="10" y="${top}" width="80" height="${h + 20}" fill="url(#${id})"/>
          <rect x="24" y="${top + 6}" width="15" height="13" rx="3" fill="#fff" opacity=".32" transform="rotate(-12 31 ${top + 12})"/><rect x="52" y="${top + 2}" width="16" height="14" rx="3" fill="#fff" opacity=".28" transform="rotate(14 60 ${top + 9})"/><rect x="38" y="${top + 20}" width="13" height="12" rx="3" fill="#fff" opacity=".22"/></g>
        <rect x="12" y="10" width="76" height="14" rx="5" fill="url(#${id}m)"/><rect x="21" y="30" width="5" height="164" rx="2.5" fill="#fff" opacity=".42"/>
        <image href="assets/img/m-bordeaux.png" x="35" y="118" width="30" height="24" opacity=".92"/></svg>`;
    }
    if (x.v === "cup") {
      const c = col(L[L.length - 1][0]);
      return `<svg viewBox="0 0 100 210" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#e6dfcf"/><stop offset=".55" stop-color="#f7f3ea"/><stop offset="1" stop-color="#d9d0bd"/></linearGradient></defs>
        <path d="M78 140c13 0 16 8 16 14s-5 15-18 15" fill="none" stroke="#dcd3c1" stroke-width="6"/>
        <path d="M10 124h80l-6 56a14 14 0 0 1-14 12H30a14 14 0 0 1-14-12z" fill="url(#${id})"/>
        <ellipse cx="50" cy="124" rx="40" ry="11" fill="#cfc6b2"/><ellipse cx="50" cy="125" rx="36" ry="9" fill="${c}"/>
        <path d="M50 118c-7 3-9 8-1 11 7-2 8-8 1-11zm0 2v10" fill="none" stroke="#f6f2ea" stroke-width="1.6" opacity=".85"/></svg>`;
    }
    if (x.v === "shot") {
      return `<svg viewBox="0 0 100 210" aria-hidden="true"><defs>${grad(id, L)}</defs>
        <path d="M30 140h40l-4 58H34z" fill="rgba(255,255,255,.5)" stroke="rgba(53,63,31,.18)"/><path d="M32 156h36l-3 40H35z" fill="url(#${id})"/><ellipse cx="50" cy="156" rx="18" ry="2.6" fill="${/matcha/.test(L[0][0]) ? "#c7dd8a" : "#c8935a"}" opacity=".6"/><rect x="34" y="146" width="3" height="48" rx="1.5" fill="#fff" opacity=".5"/></svg>`;
    }
    if (x.v === "bottle") {
      const c = col(L[0][0]);
      return `<svg viewBox="0 0 100 210" aria-hidden="true"><path d="M40 30h20v26c0 6 14 12 14 28v104a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10V84c0-16 14-22 14-28z" fill="${c}" opacity=".86"/><rect x="39" y="20" width="22" height="12" rx="3" fill="#353f1f"/>
        <rect x="26" y="112" width="48" height="48" fill="#fffdf8" opacity=".9"/><rect x="26" y="112" width="48" height="6" fill="#621609" opacity=".8"/><rect x="32" y="90" width="4" height="98" rx="2" fill="#fff" opacity=".35"/></svg>`;
    }
    if (x.v === "cookie") {
      const ch = [[42, 150], [60, 160], [50, 172], [36, 168], [64, 144], [52, 140], [70, 170]];
      return `<svg viewBox="0 0 100 210" aria-hidden="true"><ellipse cx="50" cy="190" rx="38" ry="6" fill="rgba(53,63,31,.12)"/><path d="M14 158c0-21 16-36 36-36s36 15 36 36-16 32-36 32-36-11-36-32z" fill="${x.c || "#B98A52"}"/><path d="M20 150c6-14 18-22 30-22" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none" stroke-linecap="round"/>
        ${ch.map(([a, b], i) => `<rect x="${a}" y="${b}" width="${7 + (i % 3)}" height="${6 + (i % 2)}" rx="2" fill="${x.ch || "#3A2215"}" transform="rotate(${i * 23} ${a} ${b})"/>`).join("")}</svg>`;
    }
    /* cake : une tranche de marbré */
    return `<svg viewBox="0 0 100 210" aria-hidden="true"><ellipse cx="50" cy="192" rx="40" ry="6" fill="rgba(53,63,31,.12)"/><path d="M12 128h76v58H12z" fill="#e7c47f"/><path d="M12 128h76v8H12z" fill="#8a5426"/>
      <path d="M12 150c14-10 22 10 38 0s24-12 38-2v14c-14-8-22 6-38 12s-26-10-38-4z" fill="#5a3218"/><path d="M12 176c10-6 20 4 30 0s20-8 46-2v12H12z" fill="#5a3218" opacity=".7"/></svg>`;
  }

  /* ───── la canette qu'on compose (en haut) ───── */
  const FLAV = [
    { k: "nature", t: "Nature", id: "mt-m-iced", dot: C.matcha, L: [["milk", .3], ["milk", .3], ["matcha", .4]] },
    { k: "fraise", t: "Fraise", id: "mt-m-signature", dot: C.fraise, L: [["fraise", .22], ["milk", .42], ["matcha", .36]] },
    { k: "mangue", t: "Mangue", id: "mt-m-mangue", dot: C.mangue, L: [["mangue", .22], ["milk", .42], ["matcha", .36]] },
    { k: "myrtille", t: "Myrtille", id: "mt-m-myrtille", dot: C.myrtille, L: [["myrtille", .22], ["milk", .42], ["matcha", .36]] },
    { k: "passion", t: "Passion", id: "mt-m-passion", dot: C.passion, L: [["passion", .22], ["milk", .42], ["matcha", .36]] },
    { k: "coco", t: "Coco cloud", id: "mt-m-coco", dot: C.coco, L: [["coco", .3], ["coco", .25], ["cloud", .45]] },
  ];
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgb = (a) => `rgb(${a.join(",")})`;
  const H = { cur: null, level: 0, el: null };
  function heroBuild() {
    const s = $("#heroCan"); if (!s) return;
    s.innerHTML = `<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"></linearGradient><clipPath id="hc"><rect x="30" y="52" width="140" height="344" rx="14"/></clipPath>
      <linearGradient id="hm" x1="0" x2="1"><stop offset="0" stop-color="#aeaaa1"/><stop offset=".45" stop-color="#f1efea"/><stop offset=".7" stop-color="#cfcbc3"/><stop offset="1" stop-color="#9d998f"/></linearGradient>
      <linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.matcha}" stop-opacity="0"/><stop offset=".25" stop-color="${C.matcha}"/><stop offset="1" stop-color="${C.matchaD}"/></linearGradient></defs>
      <rect class="stream" id="hStream" x="95" y="-60" width="10" height="0" rx="5" fill="url(#hs)"/>
      <rect x="24" y="44" width="152" height="358" rx="20" fill="rgba(255,255,255,.42)" stroke="rgba(53,63,31,.16)" stroke-width="1.5"/>
      <g clip-path="url(#hc)">
        <rect id="hLiq" x="20" y="396" width="160" height="0" fill="url(#hg)"/>
        <g id="hTop" transform="translate(0 396)"><path class="wave" fill="${C.matcha}" d="M0 0q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0v14H0z"/><path class="wave w2" fill="#fff" d="M0 2q10-5 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0v4H0z"/></g>
        <g id="hIce" opacity="0"><rect class="ice" x="44" y="118" width="38" height="34" rx="8" fill="#fff" fill-opacity=".34" stroke="#fff" stroke-opacity=".5"/><rect class="ice" x="98" y="104" width="40" height="36" rx="8" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-opacity=".5"/><rect class="ice" x="74" y="150" width="34" height="30" rx="7" fill="#fff" fill-opacity=".24" stroke="#fff" stroke-opacity=".45"/><rect class="ice" x="120" y="152" width="30" height="28" rx="7" fill="#fff" fill-opacity=".22"/></g>
      </g>
      <rect x="20" y="26" width="160" height="22" rx="8" fill="url(#hm)"/><rect x="20" y="44" width="160" height="4" fill="rgba(0,0,0,.08)"/>
      <rect x="40" y="62" width="11" height="322" rx="5.5" fill="#fff" opacity=".4"/><rect x="155" y="70" width="4" height="300" rx="2" fill="#fff" opacity=".25"/>
      <image href="assets/img/m-bordeaux.png" x="66" y="232" width="68" height="54"/>`;
    H.el = s;
  }
  function heroPaint(L, level) {
    const g = $("#hg"), liq = $("#hLiq"), top = $("#hTop"); if (!g) return;
    level = Math.max(0, level); const bottom = 396, full = 330, y = bottom - full * level;
    liq.setAttribute("y", y.toFixed(1)); liq.setAttribute("height", (bottom - y + 4).toFixed(1));
    top.setAttribute("transform", `translate(0 ${(y - 2).toFixed(1)})`);
    const T = L.slice().reverse(); let a = 0; const st = [];
    T.forEach((l, i) => { const b = a + l.f, soft = i === T.length - 1 ? 0 : Math.min(.08, l.f * .32); st.push(`<stop offset="${(i ? a + .03 : a).toFixed(3)}" stop-color="${rgb(l.c)}"/><stop offset="${Math.max(a, b - soft).toFixed(3)}" stop-color="${rgb(l.c)}"/>`); a = b; });
    g.innerHTML = st.join("");
    $("path.wave", top).setAttribute("fill", rgb(T[0].c));
    $("#hIce").setAttribute("opacity", Math.max(0, Math.min(1, (level - .55) * 3)).toFixed(2));
  }
  const toL = (f) => f.L.map(([k, fr]) => ({ c: hex(col(k)), f: fr }));
  let heroAnim = 0;
  function heroGo(f, first) {
    const to = toL(f), from = H.cur || to.map((l) => ({ ...l })), t0 = performance.now(), dur = RM ? 1 : first ? 2200 : 900;
    const stream = $("#hStream");
    cancelAnimationFrame(heroAnim);
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
      const L = from.map((l, i) => ({ c: mix(l.c, to[i].c, e), f: l.f + (to[i].f - l.f) * e }));
      const level = first ? Math.min(1, e * 1.02) : 1;
      heroPaint(L, level);
      if (stream && !RM) { const on = t < .8; stream.setAttribute("y", "-10"); stream.setAttribute("height", on ? String(Math.max(0, 396 - 330 * level + 10)) : "0"); stream.style.opacity = on ? String(Math.min(1, t * 8, (.8 - t) * 6)).slice(0, 5) : "0"; }
      if (t < 1) heroAnim = requestAnimationFrame(step); else { H.cur = to; }
    };
    heroAnim = requestAnimationFrame(step);
  }
  function heroPick(k, first) {
    const f = FLAV.find((x) => x.k === k) || FLAV[0], x = ALL.get(f.id);
    $$("#flavors .chip").forEach((c) => c.setAttribute("aria-checked", String(c.dataset.k === f.k)));
    $("#heroT").textContent = x ? x.t.replace(/^Matcha iced latte coulis /, "Iced latte ") : f.t;
    $("#heroP").textContent = x ? (x.out ? "Épuisé aujourd'hui" : `${eur(x.p)} · ${x.ml} ml`) : "";
    const b = $("#heroAdd"); b.disabled = !x || !!x.out || !!x.off; b.dataset.id = f.id;
    heroGo(f, first);
  }
  heroBuild();
  $("#flavors").innerHTML = FLAV.map((f) => `<button type="button" class="chip" role="radio" aria-checked="false" data-k="${f.k}"><i style="background:${f.dot}"></i>${f.t}</button>`).join("");
  $("#flavors").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) { heroPick(c.dataset.k); heroAuto = false; } });
  $("#heroAdd").addEventListener("click", (e) => { const x = ALL.get(e.currentTarget.dataset.id); if (x) pickDrink(x); });
  heroPick("fraise", true);
  /* tant que personne n'a choisi, la canette change de parfum toute seule */
  let heroAuto = !RM, hk = 1;
  setInterval(() => { if (!heroAuto || document.hidden) return; const r = $("#stage").getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; hk = (hk + 1) % FLAV.length; heroPick(FLAV[hk].k); }, 4200);

  /* ───── poudre de matcha qui flotte ───── */
  (function dust() {
    const cv = $("#dust"); if (!cv || RM) return; const cx = cv.getContext("2d"); let W = 0, Hh = 0, on = true; const dpr = Math.min(2, devicePixelRatio || 1);
    const N = innerWidth < 720 ? 26 : 54, parts = [];
    const size = () => { W = cv.clientWidth; Hh = cv.clientHeight; cv.width = W * dpr; cv.height = Hh * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);
    for (let i = 0; i < N; i++) parts.push({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 2.2, s: .02 + Math.random() * .05, ph: Math.random() * 6.28, a: .18 + Math.random() * .4 });
    new IntersectionObserver((es) => { on = es[0].isIntersecting; if (on) requestAnimationFrame(tick); }).observe(cv);
    function tick(t) {
      if (!on) return; cx.clearRect(0, 0, W, Hh);
      parts.forEach((p) => { p.y -= p.s / 100; if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); } const x = (p.x + Math.sin(t / 2400 + p.ph) * .012) * W, y = p.y * Hh; cx.beginPath(); cx.arc(x, y, p.r, 0, 6.283); cx.fillStyle = `rgba(111,154,46,${p.a})`; cx.fill(); });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* ───── ruban ───── */
  (function () {
    const w = ["Le rituel, pas la tendance", "抹茶", "Matcha cérémoniel", "Hōjicha torréfié", "Fouetté minute", "Bio · Kyoto", "3 rue de Sèze"];
    const one = w.map((t) => /[぀-鿿]/.test(t) ? `<i lang="ja">${t}</i>` : `${esc(t)}<img src="assets/img/m-lime.png" alt="" width="30" height="24">`).join("");
    $("#ribbon").innerHTML = `<span>${one}</span><span>${one}</span>`;
  })();

  /* ───── horaires ───── */
  const services = (d) => (P.hours[d.getDay()] || []).map(([a, b]) => [mins(a), mins(b)]);
  function openState(now = new Date()) {
    const m = now.getHours() * 60 + now.getMinutes(), sv = services(now);
    const cur = sv.find(([a, b]) => m >= a && m < b);
    if (cur) return { on: true, txt: `Ouvert · jusqu'à ${hmFr(cur[1])}` };
    const next = sv.find(([a]) => m < a);
    if (next) return { on: false, txt: `Ouvre à ${hmFr(next[0])}` };
    for (let i = 1; i < 8; i++) { const d = new Date(now); d.setDate(d.getDate() + i); const s = services(d); if (s.length) return { on: false, txt: `Fermé · ouvre ${i === 1 ? "demain" : DAYS[d.getDay()].toLowerCase()} à ${hmFr(s[0][0])}` }; }
    return { on: false, txt: "Fermé" };
  }
  function drawHours() {
    const s = openState(), el = $("#openNow");
    $(".dot", el).classList.toggle("on", s.on); $("span", el).textContent = s.txt;
    const order = [1, 2, 3, 4, 5, 6, 0], today = new Date().getDay();
    $("#hrs").innerHTML = order.map((d) => { const sv = P.hours[d] || []; return `<tr class="${d === today ? "today" : ""} ${sv.length ? "" : "closed"}"><td>${DAYS[d]}</td><td>${sv.length ? sv.map(([a, b]) => `${hmFr(mins(a))} – ${hmFr(mins(b))}`).join("<br>") : "Fermé"}</td></tr>`; }).join("");
  }
  drawHours(); $("#yr").textContent = new Date().getFullYear();
  const dayLabel = (d) => { const t = new Date(); t.setHours(12, 0, 0, 0); const x = new Date(d); x.setHours(12, 0, 0, 0); const n = Math.round((x - t) / 864e5); return n === 0 ? "Aujourd'hui" : n === 1 ? "Demain" : `${DAYS[x.getDay()]} ${x.getDate()} ${MONTHS[x.getMonth()]}`; };

  /* ───── la carte ───── */
  const CART = (() => { try { return JSON.parse(localStorage.getItem("mt-cart") || "{}"); } catch (e) { return {}; } })();
  const saveCart = () => { try { localStorage.setItem("mt-cart", JSON.stringify(CART)); } catch (e) {} };
  const unit = (l) => { const x = ALL.get(l.id); return (x ? x.p : 0) + (l.v ? P.vegetal : 0); };
  const lines = () => Object.entries(CART).filter(([, l]) => ALL.get(l.id));
  const count = () => lines().reduce((a, [, l]) => a + l.q, 0);
  const total = () => lines().reduce((a, [, l]) => a + unit(l) * l.q, 0);
  function add(id, v, q = 1) { const k = id + (v ? "|v" : ""); CART[k] = CART[k] || { id, v: !!v, q: 0 }; CART[k].q = Math.min(30, CART[k].q + q); saveCart(); badge(true); }
  function badge(bump) {
    const n = count(), b = $("#bagN"); b.textContent = n; if (bump) { b.classList.add("bump"); setTimeout(() => b.classList.remove("bump"), 300); }
    $("#mTot").textContent = n ? `${n} · ${eur(total())}` : ""; $("#mbar").classList.toggle("on", n > 0);
    $$("[data-q]").forEach((el) => { const q = lines().filter(([, l]) => l.id === el.dataset.q).reduce((a, [, l]) => a + l.q, 0); el.textContent = q; el.classList.toggle("on", q > 0); });
  }
  function drawMenu() {
    const CATS = P.carte.filter((c) => vis(c.items).length);
    $("#tabs").innerHTML = CATS.map((c, i) => `<a href="#c-${c.k}" class="${i ? "" : "on"}">${esc(c.t)}</a>`).join("");
    $("#menu").innerHTML = CATS.map((c) => `<section class="cat" id="c-${c.k}"><div class="cat-h rv"><h3>${esc(c.t)}</h3><p>${esc(c.s)}</p></div>
      <div class="drinks">${c.k === "douceurs" ? `<figure class="dk-ph rv"><img src="assets/img/douceurs.webp" width="1000" height="1250" alt="Cookies et cake marbré de la Maison Dorner Frères" loading="lazy"><figcaption>Maison Dorner Frères · Lyon</figcaption></figure>` : ""}${vis(c.items).map((x) => `<button class="dk rv${x.out ? " is-out" : ""}${c.k === "douceurs" ? " sm" : ""}" data-pick="${x.id}"${x.out ? " disabled" : ""} aria-label="${esc(x.t)}, ${eur(x.p)}">
        ${x.out ? `<span class="tg out">Épuisé</span>` : x.tag ? `<span class="tg">${esc(x.tag)}</span>` : ""}
        <span class="vis"><span class="sh"></span>${vessel(x)}</span>
        <span class="bd"><span class="nm">${esc(x.t)}</span><span class="ds">${esc(x.d)}</span><span class="fr"><span class="pr">${eur(x.p)}${x.ml ? `<span class="ml">${x.ml} ml</span>` : ""}</span><span class="add">${ico("plus")}<b data-q="${x.id}"></b></span></span></span></button>`).join("")}</div></section>`).join("");
  }
  drawMenu();
  function drawShop() {
    $("#shop").innerHTML = vis(P.shop).map((x) => `<article class="pd rv">${x.out ? `<span class="tg out">Épuisé</span>` : x.tag ? `<span class="tg">${esc(x.tag)}</span>` : ""}<div class="ph"><img src="assets/img/${esc(x.img || "boites")}.webp" alt="${esc(x.t)}" loading="lazy"></div>
      <div class="bd"><h3>${esc(x.t)}</h3><span class="s">${esc(x.s || "")}</span><p>${esc(x.d)}</p><div class="fr"><span class="pr">${eur(x.p)}</span>${x.out ? "" : `<button class="add" data-pick="${x.id}" aria-label="Ajouter ${esc(x.t)}" style="border:0;cursor:pointer">${ico("plus")}<b data-q="${x.id}"></b></button>`}</div></div></article>`).join("");
  }
  drawShop();
  $("#kitAdd").addEventListener("click", () => { add("mt-s-shizuoka"); add("mt-s-chasen"); toast("Shizuoka et Chasen ajoutés à votre commande"); });

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    const x = ALL.get(b.dataset.pick); if (!x || x.off || x.out) return;
    if (isShop(x.id)) { add(x.id); return toast(`${x.t} ajouté à votre commande`); }
    pickDrink(x);
  });
  function pickDrink(x) {
    if (!x.opt) { add(x.id); return toast(`${x.t} ajouté à votre commande`); }
    let q = 1, v = false;
    openModal(`<div class="m-vis">${vessel(x)}</div><div class="tag-row"><span class="kick">${esc(x.tag || (x.ml ? x.ml + " ml" : "MATTE."))}</span>${ggTag("commande")}</div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p>
      <label class="ck"><input type="checkbox" id="mVeg"><span class="bx">${ico("check")}</span><span class="t">Lait végétal</span><span class="p">+ ${eur(P.vegetal)}</span></label>
      <div class="m-ft"><div class="stepper"><button type="button" data-mq="-1" aria-label="Moins">−</button><output id="mQ">1</output><button type="button" data-mq="1" aria-label="Plus">+</button></div><button class="btn dark" id="mAdd"></button></div>`);
    const box = $("#mbox"), out = $("#mQ", box), btn = $("#mAdd", box);
    const upd = () => { out.textContent = q; btn.innerHTML = `Ajouter · ${eur((x.p + (v ? P.vegetal : 0)) * q)}`; };
    $("#mVeg", box).addEventListener("change", (e) => { v = e.target.checked; upd(); });
    $$("[data-mq]", box).forEach((b) => b.addEventListener("click", () => { q = Math.max(1, Math.min(20, q + +b.dataset.mq)); upd(); }));
    btn.addEventListener("click", () => { add(x.id, v, q); closeModal(); toast(`${q > 1 ? q + " × " : ""}${x.t} ajouté${v ? ", lait végétal" : ""}`); });
    upd();
  }
  const ggTag = (m) => `<a class="gg-tag" href="https://growthgusto.fr/?utm_source=matte&amp;utm_medium=${m}&amp;utm_campaign=propulse-par" target="_blank" rel="noopener" title="Propulsé par Growth Gusto"><span class="mk">${GG(14)}</span><b>Growth<i>Gusto</i></b></a>`;
  const live = (t) => `<div class="live"><span class="mk">${GG(13)}</span>${t}</div>`;

  /* ───── le tiroir : 1 panier, 2 retrait, 3 coordonnées ───── */
  const dr = $("#drawer"), scrim = $("#scrim");
  const DR = { open: false, step: 1, mode: "emporter", day: null, slot: null };
  function openDr() { DR.open = true; if (DR.step > 3) DR.step = 1; draw(); dr.classList.add("on"); dr.setAttribute("aria-hidden", "false"); scrim.classList.add("on"); document.body.classList.add("lock"); }
  function closeDr() { DR.open = false; dr.classList.remove("on"); dr.setAttribute("aria-hidden", "true"); if (!$("#modal").classList.contains("on")) scrim.classList.remove("on"); document.body.classList.remove("lock"); if (DR.step > 3) DR.step = 1; }
  $$("[data-open-cart]").forEach((b) => b.addEventListener("click", openDr));
  $("[data-close]", dr).addEventListener("click", closeDr);
  scrim.addEventListener("click", () => { closeModal(); closeDr(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeModal(); closeDr(); } });
  const onlyShop = () => lines().length > 0 && lines().every(([, l]) => isShop(l.id));
  const draw = () => (DR.step === 1 ? drawCart() : DR.step === 2 ? drawWhen() : drawWho());
  const thumb = (x) => (isShop(x.id) ? `<img src="assets/img/${esc(x.img || "boites")}.webp" alt="">` : vessel(x));

  function drawCart() {
    $("#drT").textContent = "Ma commande";
    const L = lines();
    if (!L.length) {
      $("#drB").innerHTML = `<div class="empty">${vessel({ v: "can", l: [["milk", .55], ["matcha", .45]] })}<b>Votre canette vous attend</b><br>Choisissez un matcha dans la carte, on le fouette à votre arrivée.</div>`;
      $("#drF").innerHTML = `<a class="btn dark block" href="#carte" data-go>Voir la carte</a>`;
      $("[data-go]", dr).addEventListener("click", closeDr); return;
    }
    if (!onlyShop()) DR.mode = "emporter";
    $("#drB").innerHTML = L.map(([k, l]) => { const x = ALL.get(l.id); return `<div class="line"><span class="ic">${thumb(x)}</span><span><b>${esc(x.t)}</b><small>${l.v ? "Lait végétal · " : ""}${eur(unit(l) * l.q)}</small></span><span class="qty"><button data-dq="${esc(k)}" data-d="-1" aria-label="Retirer un">−</button><span>${l.q}</span><button data-dq="${esc(k)}" data-d="1" aria-label="Ajouter un">+</button></span></div>`; }).join("") +
      (onlyShop() ? `<span class="lbl">Comment la recevoir ?</span><div class="seg"><button type="button" data-mode="emporter" aria-pressed="${DR.mode === "emporter"}">Retrait en boutique</button><button type="button" data-mode="livraison" aria-pressed="${DR.mode === "livraison"}">Livraison en France</button></div>
        <p class="note">${DR.mode === "livraison" ? "Expédiée sous 48 h ouvrées. Les frais d'envoi vous sont confirmés par e-mail avant l'expédition." : "Prête au comptoir, 3 rue de Sèze."}</p>`
        : `<p class="note">À retirer au comptoir, 3 rue de Sèze. Paiement sur place.</p>`);
    $("#drF").innerHTML = `<div class="tot"><span>Total · ${count()} article${count() > 1 ? "s" : ""}</span><b>${eur(total())}</b></div><button class="btn dark block" data-next>${DR.mode === "livraison" ? "Mes coordonnées" : "Choisir l'heure de retrait"} ${ico("arrow")}</button>`;
    $$("[data-dq]", dr).forEach((b) => b.addEventListener("click", () => { const l = CART[b.dataset.dq]; if (!l) return; l.q += +b.dataset.d; if (l.q <= 0) delete CART[b.dataset.dq]; saveCart(); badge(); drawCart(); }));
    $$("[data-mode]", dr).forEach((b) => b.addEventListener("click", () => { DR.mode = b.dataset.mode; drawCart(); }));
    $("[data-next]", dr).addEventListener("click", () => { DR.step = DR.mode === "livraison" ? 3 : 2; draw(); });
  }
  function openDays(n, from = new Date()) { const out = []; for (let i = 0; out.length < n && i < 30; i++) { const d = new Date(from); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); if (services(d).length) out.push(d); } return out; }
  function slotsFor(d) {
    const now = new Date(), today = dkey(d) === dkey(now), m = now.getHours() * 60 + now.getMinutes(), out = [];
    services(d).forEach(([a, b]) => { for (let t = a + 15; t <= b - 15; t += 15) if (!today || t >= m + 10) out.push(t); });
    return out;
  }
  function drawWhen() {
    $("#drT").textContent = "Retrait";
    const days = openDays(5).filter((d) => slotsFor(d).length).slice(0, 3);
    if (!DR.day || !days.some((d) => dkey(d) === DR.day)) { DR.day = days.length ? dkey(days[0]) : null; DR.slot = null; }
    const d = days.find((x) => dkey(x) === DR.day), sv = d ? slotsFor(d) : [];
    if (DR.slot != null && !sv.includes(DR.slot)) DR.slot = null;
    $("#drB").innerHTML = `<span class="lbl" style="margin-top:0">Quel jour ?</span><div class="seg" style="grid-template-columns:repeat(${Math.max(1, days.length)},1fr)">${days.map((x) => `<button type="button" data-day="${dkey(x)}" aria-pressed="${dkey(x) === DR.day}">${esc(dayLabel(x).replace(/ (\d+) .*/, " $1"))}</button>`).join("")}</div>
      <span class="lbl">À quelle heure ?</span><div class="slots">${sv.map((t) => `<button type="button" class="slot" data-slot="${t}" aria-pressed="${DR.slot === t}">${hmFr(t)}</button>`).join("")}</div>
      <p class="note">Votre matcha est fouetté à l'heure choisie, pour qu'il ne vous attende pas.</p>`;
    $("#drF").innerHTML = `<div class="tot"><span>À régler au retrait</span><b>${eur(total())}</b></div><div class="row2"><button class="btn ghost" data-back>Retour</button><button class="btn dark" data-next ${DR.slot == null ? "disabled" : ""}>Continuer</button></div>`;
    $$("[data-day]", dr).forEach((b) => b.addEventListener("click", () => { DR.day = b.dataset.day; DR.slot = null; drawWhen(); }));
    $$("[data-slot]", dr).forEach((b) => b.addEventListener("click", () => { DR.slot = +b.dataset.slot; drawWhen(); }));
    $("[data-back]", dr).addEventListener("click", () => { DR.step = 1; draw(); });
    $("[data-next]", dr).addEventListener("click", () => { DR.step = 3; draw(); });
  }
  const WHO = (() => { try { return JSON.parse(localStorage.getItem("mt-who") || "{}"); } catch (e) { return {}; } })();
  const saveWho = (o) => { Object.assign(WHO, o); try { localStorage.setItem("mt-who", JSON.stringify(WHO)); } catch (e) {} };
  function drawWho() {
    $("#drT").textContent = "Vos coordonnées";
    const liv = DR.mode === "livraison", d = DR.day ? new Date(DR.day + "T12:00:00") : null;
    $("#drB").innerHTML = `<p class="note" style="margin:0 0 6px"><b style="color:var(--ink)">${liv ? "Livraison en France" : `Retrait ${esc(dayLabel(d).toLowerCase())} à ${hmFr(DR.slot)}`}</b><br>${liv ? "Envoi suivi, à l'adresse de votre choix." : "Au comptoir de MATTE., 3 rue de Sèze."}</p>
      <div class="fld"><label for="oName">Nom et prénom</label><input class="inp" id="oName" autocomplete="name" value="${esc(WHO.name || "")}"></div>
      <div class="fld"><label for="oTel">Téléphone</label><input class="inp" id="oTel" type="tel" autocomplete="tel" value="${esc(WHO.tel || "")}"></div>
      ${liv ? `<div class="fld"><label for="oMail">E-mail</label><input class="inp" id="oMail" type="email" autocomplete="email" value="${esc(WHO.mail || "")}"></div><div class="fld"><label for="oAddr">Adresse de livraison</label><textarea class="inp" id="oAddr" autocomplete="street-address" placeholder="Numéro, rue, code postal, ville"></textarea></div>`
        : `<div class="fld"><label for="oNote">Une précision ?</label><textarea class="inp" id="oNote" placeholder="Peu de glaçons, sans sucre, allergie…"></textarea></div>`}`;
    $("#drF").innerHTML = `<div class="tot"><span>${liv ? "Total des articles" : "À régler au retrait"}</span><b>${eur(total())}</b></div><div class="row2"><button class="btn ghost" data-back>Retour</button><button class="btn dark" data-send>Envoyer</button></div>${live("Transmise en direct au comptoir")}`;
    $("[data-back]", dr).addEventListener("click", () => { DR.step = liv ? 1 : 2; draw(); });
    $("[data-send]", dr).addEventListener("click", sendOrder);
  }
  async function sendOrder(e) {
    const liv = DR.mode === "livraison", name = $("#oName").value.trim(), tel = $("#oTel").value.trim();
    if (name.length < 2) { $("#oName").focus(); return toast("Votre nom, pour vous appeler au comptoir"); }
    if (tel.replace(/\D/g, "").length < 9) { $("#oTel").focus(); return toast("Un numéro de téléphone, en cas de besoin"); }
    let mail = "", addr = "";
    if (liv) { mail = $("#oMail").value.trim(); addr = $("#oAddr").value.trim(); if (!/^\S+@\S+\.\S+$/.test(mail)) { $("#oMail").focus(); return toast("Un e-mail pour le suivi du colis"); } if (addr.length < 10) { $("#oAddr").focus(); return toast("L'adresse complète, avec le code postal"); } }
    saveWho({ name, tel, ...(mail ? { mail } : {}) });
    const btn = e.currentTarget; btn.disabled = true; btn.textContent = "Envoi…";
    const items = lines().map(([, l]) => { const x = ALL.get(l.id); return { id: l.id, name: x.t + (l.v ? " · lait végétal" : ""), base: x.t, opts: l.v ? ["Lait végétal"] : [], price: r2(unit(l)), q: l.q }; });
    const now = new Date();
    const r = await GGLink.send("commande", { mode: liv ? "livraison" : "emporter", day: liv ? dkey(now) : DR.day, slot: liv ? "" : hm(DR.slot), name, phone: tel, email: mail, addr, note: liv ? "Boutique · envoi en France" : ($("#oNote").value || "").trim(), items, fee: 0, total: r2(total()) });
    if (!r.ok) { btn.disabled = false; btn.textContent = "Réessayer"; return toast(r.err || `Le réseau ne répond pas. Réessayez, ou écrivez-nous : ${P.mail}`); }
    const slot = DR.slot, d = DR.day ? new Date(DR.day + "T12:00:00") : null;
    Object.keys(CART).forEach((k) => delete CART[k]); saveCart(); DR.step = 4; badge();
    $("#drT").textContent = "Merci !";
    $("#drB").innerHTML = `<div class="done">${OK}<h3>${liv ? "C'est noté !" : "On s'occupe de tout"}</h3><p>${liv ? "Votre commande est arrivée en boutique. Vous recevez le suivi du colis par e-mail dès l'envoi." : `Votre commande est arrivée au comptoir. Elle sera prête <b>${esc(dayLabel(d).toLowerCase())} à ${hmFr(slot)}</b>.`}</p><span class="ref">COMMANDE ${r.ref}</span><p class="note">Une question ? ${esc(P.mail)}</p></div>`;
    $("#drF").innerHTML = `<button class="btn dark block" data-close2>Retour au site</button>${live("Commande reçue par MATTE. avec Growth Gusto")}`;
    $("[data-close2]", dr).addEventListener("click", closeDr);
  }
  badge();

  /* ───── ateliers de cérémonie du thé ───── */
  const AT = { s: null, pax: 1, cap: 6 };
  function sessions() {
    const out = [], d = new Date(); d.setHours(12, 0, 0, 0);
    for (let i = 1; out.length < 4 && i < 40; i++) { const x = new Date(d); x.setDate(d.getDate() + i); const w = x.getDay();
      if (w === 6) out.push({ d: dkey(x), t: "08:15", lab: "avant l'ouverture" }); else if (w === 3) out.push({ d: dkey(x), t: "18:30", lab: "après la fermeture" }); }
    return out.map((s) => { const n = [...s.d].reduce((a, c) => a + c.charCodeAt(0), 0); return { ...s, left: 1 + (n % 5) }; });
  }
  const SESS = sessions();
  function drawSess() {
    if (!AT.s) AT.s = SESS[0].d;
    $("#aSess").innerHTML = SESS.map((s) => { const d = new Date(s.d + "T12:00:00"); return `<button type="button" class="ses" data-s="${s.d}" aria-pressed="${AT.s === s.d}"><span><b>${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} · ${hmFr(mins(s.t))}</b><span>Cérémonie du thé, 1 h, ${s.lab}</span></span><span class="left ${s.left < 3 ? "low" : ""}">${s.left} place${s.left > 1 ? "s" : ""}</span></button>`; }).join("");
    $$("#aSess .ses").forEach((b) => b.addEventListener("click", () => { AT.s = b.dataset.s; const s = SESS.find((x) => x.d === AT.s); if (AT.pax > s.left) AT.pax = s.left; paxTx(); drawSess(); }));
  }
  const paxTx = () => { $("#aPax").textContent = `${AT.pax} place${AT.pax > 1 ? "s" : ""}`; };
  $$("[data-pax]").forEach((b) => b.addEventListener("click", () => { const s = SESS.find((x) => x.d === AT.s) || SESS[0]; const n = AT.pax + +b.dataset.pax; if (n > s.left) return toast(`Il reste ${s.left} place${s.left > 1 ? "s" : ""} sur cette séance`); AT.pax = Math.max(1, n); paxTx(); }));
  drawSess(); paxTx();
  $("#aName").value = WHO.name || ""; $("#aTel").value = WHO.tel || ""; $("#aMail").value = WHO.mail || "";
  $("#aSend").addEventListener("click", async (e) => {
    const name = $("#aName").value.trim(), tel = $("#aTel").value.trim(), mail = $("#aMail").value.trim();
    if (name.length < 2) { $("#aName").focus(); return toast("À quel nom réserver ?"); }
    if (tel.replace(/\D/g, "").length < 9) { $("#aTel").focus(); return toast("Un numéro de téléphone, en cas de besoin"); }
    if (mail && !/^\S+@\S+\.\S+$/.test(mail)) { $("#aMail").focus(); return toast("Cet e-mail ne semble pas complet"); }
    saveWho({ name, tel, ...(mail ? { mail } : {}) });
    const s = SESS.find((x) => x.d === AT.s), btn = e.currentTarget; btn.disabled = true;
    const r = await GGLink.send("resa", { date: s.d, time: s.t, covers: AT.pax, name, phone: tel, email: mail, notes: `Atelier cérémonie du thé (${AT.pax} place${AT.pax > 1 ? "s" : ""})` });
    btn.disabled = false;
    if (!r.ok) return toast(`Le réseau ne répond pas. Réessayez, ou écrivez-nous : ${P.mail}`);
    const d = new Date(s.d + "T12:00:00");
    openModal(`<div class="done">${OK}<h3>À très vite !</h3><p><b>${AT.pax} place${AT.pax > 1 ? "s" : ""}</b> pour l'atelier du ${DAYS[d.getDay()].toLowerCase()} ${d.getDate()} ${MONTHS[d.getMonth()]} à <b>${hmFr(mins(s.t))}</b>. L'équipe vous confirme par e-mail.</p><span class="ref">ATELIER ${r.ref}</span>${live("Reçue par MATTE. avec Growth Gusto")}</div>`);
    s.left = Math.max(0, s.left - AT.pax); AT.pax = 1; paxTx(); drawSess();
  });

  /* ───── cartes cadeaux ───── */
  const GF = { v: P.gift[1] };
  function drawAmts() {
    $("#gAmts").innerHTML = P.gift.map((v) => `<button type="button" class="amt" data-v="${v}" aria-pressed="${GF.v === v && !GF.free}">${v} €</button>`).join("") + `<label class="amt" aria-pressed="${!!GF.free}"><input id="gFree" type="number" min="10" max="500" inputmode="numeric" placeholder="Autre" aria-label="Autre montant" value="${GF.free ? GF.v : ""}"></label>`;
    $$("#gAmts [data-v]").forEach((b) => b.addEventListener("click", () => { GF.v = +b.dataset.v; GF.free = false; drawAmts(); gUpd(); }));
    $("#gFree").addEventListener("input", (e) => { const v = Math.round(+e.target.value || 0); GF.free = true; GF.v = v; $$("#gAmts .amt").forEach((x) => x.setAttribute("aria-pressed", String(x.tagName === "LABEL"))); gUpd(); });
  }
  function gUpd() { $("#gcV").textContent = GF.v ? `${GF.v} €` : "— €"; $("#gBtn").textContent = GF.v ? `Offrir ${GF.v} €` : "Choisissez un montant"; const to = $("#gTo").value.trim(); $("#gcTo").textContent = to ? `Pour ${to}` : "Pour quelqu'un qui aime le vert"; }
  drawAmts(); gUpd();
  $("#gTo").addEventListener("input", gUpd);
  $("#gFrom").value = WHO.name || ""; $("#gMail").value = WHO.mail || "";
  (function tilt() {
    const st = $("#gStage"), c = $("#gCard"); if (!st || RM) return;
    st.addEventListener("pointermove", (e) => { const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `rotateX(${(-y * 16).toFixed(1)}deg) rotateY(${(x * 22).toFixed(1)}deg)`; c.style.setProperty("--sh", `${(x * 140).toFixed(0)}%`); });
    st.addEventListener("pointerleave", () => { c.style.transform = ""; c.style.removeProperty("--sh"); });
  })();
  $("#gSend").addEventListener("click", async (e) => {
    if (!GF.v || GF.v < 10 || GF.v > 500) return toast("Un montant entre 10 et 500 €");
    const de = $("#gFrom").value.trim(), pour = $("#gTo").value.trim(), mail = $("#gMail").value.trim();
    if (de.length < 2) { $("#gFrom").focus(); return toast("De la part de qui ?"); }
    if (!/^\S+@\S+\.\S+$/.test(mail)) { $("#gMail").focus(); return toast("Votre e-mail, pour recevoir la carte"); }
    saveWho({ name: de, mail });
    const btn = e.currentTarget; btn.disabled = true;
    const r = await GGLink.send("cadeau", { montant: GF.v, de, pour, message: $("#gMsg").value.trim(), email: mail });
    btn.disabled = false;
    if (!r.ok) return toast(`Le réseau ne répond pas. Réessayez, ou écrivez-nous : ${P.mail}`);
    openModal(`<div class="done">${OK}<h3>C'est offert !</h3><p>Une carte cadeau de <b>${GF.v} €</b>${pour ? ` pour <b>${esc(pour)}</b>` : ""}. Elle arrive dans votre boîte mail, prête à être transférée.</p><span class="ref">CARTE ${r.ref}</span>${live("Émise par MATTE. avec Growth Gusto")}</div>`);
    $("#gMsg").value = "";
  });

  /* ───── le rituel : un bol de matcha qui se prépare au défilement ───── */
  (function ritual() {
    const svg = $("#bowl"), list = $("#steps"); if (!svg || !list) return;
    const rnd = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
    const powder = Array.from({ length: 70 }, (_, i) => { const a = rnd(i) * 6.283, r = Math.sqrt(rnd(i + 99)) * 46; return `<circle cx="${(200 + Math.cos(a) * r).toFixed(1)}" cy="${(200 + Math.sin(a) * r).toFixed(1)}" r="${(1.6 + rnd(i + 7) * 3.2).toFixed(1)}"/>`; }).join("");
    const foam = Array.from({ length: 140 }, (_, i) => { const a = rnd(i + 300) * 6.283, r = Math.sqrt(rnd(i + 500)) * 140; return `<circle cx="${(200 + Math.cos(a) * r).toFixed(1)}" cy="${(200 + Math.sin(a) * r).toFixed(1)}" r="${(1 + rnd(i + 700) * 2.6).toFixed(1)}"/>`; }).join("");
    const tines = Array.from({ length: 32 }, (_, i) => { const a = i / 32 * 6.283; return `<line x1="${(Math.cos(a) * 8).toFixed(1)}" y1="${(Math.sin(a) * 8).toFixed(1)}" x2="${(Math.cos(a) * 30).toFixed(1)}" y2="${(Math.sin(a) * 30).toFixed(1)}"/>`; }).join("");
    svg.innerHTML = `<defs><radialGradient id="bw" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#f6f1e6"/><stop offset=".7" stop-color="#e3dac8"/><stop offset="1" stop-color="#c9bea7"/></radialGradient>
      <radialGradient id="bi" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fbf8f1"/><stop offset="1" stop-color="#e8e0cf"/></radialGradient>
      <radialGradient id="bl" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#8fb33e"/><stop offset="1" stop-color="#4f6c1a"/></radialGradient>
      <radialGradient id="bf" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#d6ea93"/><stop offset=".75" stop-color="#a9c95a"/><stop offset="1" stop-color="#7c9d33"/></radialGradient>
      <clipPath id="bc"><circle cx="200" cy="200" r="150"/></clipPath></defs>
      <circle cx="206" cy="212" r="186" fill="rgba(0,0,0,.28)" style="filter:blur(12px)"/>
      <circle cx="200" cy="200" r="182" fill="url(#bw)"/><circle cx="200" cy="200" r="182" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
      <circle cx="200" cy="200" r="150" fill="url(#bi)"/>
      <g clip-path="url(#bc)">
        <circle id="bLiq" cx="200" cy="200" r="150" fill="url(#bl)" opacity="0"/>
        <g id="bPow" fill="#6f9a2e" opacity="0">${powder}</g>
        <circle id="bFoamL" cx="200" cy="200" r="150" fill="url(#bf)" opacity="0"/>
        <g id="bFoam" fill="#eef6cf" opacity="0">${foam}</g>
        <ellipse cx="160" cy="150" rx="60" ry="30" fill="#fff" opacity=".12" transform="rotate(-30 160 150)"/>
      </g>
      <g id="bSieve" opacity="0"><circle cx="200" cy="200" r="70" fill="none" stroke="#353f1f" stroke-width="6"/><circle cx="200" cy="200" r="66" fill="rgba(53,63,31,.08)" stroke="#353f1f" stroke-opacity=".3" stroke-dasharray="1 4" stroke-width="40"/><rect x="266" y="194" width="110" height="12" rx="6" fill="#353f1f"/></g>
      <g id="bPour" opacity="0"><path d="M330 20c-30 40-70 90-110 150" stroke="#cfe6f0" stroke-width="10" stroke-linecap="round" fill="none" opacity=".8"/></g>
      <g id="bWhisk" opacity="0"><circle r="34" fill="#e4cf9c"/><g stroke="#b48a46" stroke-width="2">${tines}</g><circle r="10" fill="#9c7438"/></g>`;
    const $b = (id) => svg.getElementById ? svg.getElementById(id) : $("#" + id, svg);
    const L = $b("bLiq"), Pw = $b("bPow"), Sv = $b("bSieve"), Po = $b("bPour"), Wk = $b("bWhisk"), F = $b("bFoam"), FL = $b("bFoamL"), N = $("#rStepN"), items = $$("li", list);
    let p = 0, raf = 0, visible = false;
    const cl = (v) => Math.max(0, Math.min(1, v));
    function prog() { const r = list.getBoundingClientRect(), mid = innerHeight * .55; return cl((mid - r.top) / Math.max(1, r.height - innerHeight * .2)); }
    function paint(t) {
      const s = Math.min(3, Math.floor(p * 4)), k = (q) => cl(p * 4 - q);
      items.forEach((li, i) => li.classList.toggle("on", i === s)); if (N) N.textContent = "0" + (s + 1);
      Sv.setAttribute("opacity", (k(0) > 0 && p < .25 ? Math.min(1, k(0) * 3, (1 - k(0)) * 3 + .3) : 0).toFixed(2));
      Pw.setAttribute("opacity", (Math.min(1, k(0) * 1.6) * (1 - cl(k(1) * 1.2))).toFixed(2));
      Po.setAttribute("opacity", (k(1) > 0 && p < .5 ? Math.min(1, k(1) * 4, (1 - k(1)) * 4) : 0).toFixed(2));
      L.setAttribute("opacity", Math.min(1, k(1) * 1.4).toFixed(2));
      const w = k(2);
      FL.setAttribute("opacity", Math.min(1, w * 1.1).toFixed(2)); F.setAttribute("opacity", (Math.min(1, w * 1.3) * (p >= .75 ? .7 : 1)).toFixed(2));
      const whisk = p >= .5 && p < .76;
      Wk.setAttribute("opacity", whisk ? "1" : "0");
      if (whisk) { const xs = [120, 160, 200, 240, 280], ys = [140, 260, 170, 260, 140], ph = t / 180, a = Math.floor(ph % 4), u = ph % 1; Wk.setAttribute("transform", `translate(${(xs[a] + (xs[a + 1] - xs[a]) * u).toFixed(1)} ${(ys[a] + (ys[a + 1] - ys[a]) * u).toFixed(1)})`); }
    }
    function loop(t) { p = prog(); paint(t || 0); if (visible && !RM) raf = requestAnimationFrame(loop); }
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(loop); }, { rootMargin: "100px 0px" }).observe($("#rituel"));
    if (RM) { addEventListener("scroll", () => { p = prog(); paint(0); }, { passive: true }); }
    p = 0; paint(0);
  })();

  /* ───── fenêtre ───── */
  function openModal(h) { $("#mbox").innerHTML = `<button class="x" data-mx aria-label="Fermer">${ico("x")}</button>` + h; $("#modal").classList.add("on"); scrim.classList.add("on"); document.body.classList.add("lock"); $("[data-mx]").addEventListener("click", closeModal); }
  function closeModal() { const m = $("#modal"); if (!m.classList.contains("on")) return; m.classList.remove("on"); if (!DR.open) { scrim.classList.remove("on"); document.body.classList.remove("lock"); } }

  /* ───── Growth Gusto : la carte, la boutique, les horaires et l'annonce suivent l'app (w/gg-site-kit.js) ─────
     Démo (<meta name="gg-demo">) : ce que la démo de MATTE. montre, en direct pendant le rendez-vous. En direct (<meta name="gg-r">) :
     ce que MATTE. règle dans Growth Gusto. */
  const GGCAT = { "Boissons": "matcha", "Desserts": "douceurs", "Douceurs": "douceurs", "Boutique": "shop" };
  function ggSync(d) {
    const r = GGKit.match([...P.carte.map((c) => c.items), P.shop], d);
    if (r.ok) {
      P.carte.forEach((c) => { c.items = c.items.filter((x) => !x.gx); }); P.shop = P.shop.filter((x) => !x.gx);
      r.extra.forEach((g) => {
        const k = GGCAT[g.cat] || "matcha";
        if (k === "shop") { P.shop.push({ ...g, gx: 1, s: "Nouveau", tag: "Nouveau" }); return; }
        const c = P.carte.find((x) => x.k === k) || P.carte[0];
        c.items.push({ ...g, gx: 1, v: k === "douceurs" ? "cookie" : "can", l: [["milk", .55], ["matcha", .45]], tag: "Nouveau" });
      });
      index();
      Object.keys(CART).forEach((k) => { const x = ALL.get(CART[k].id); if (!x || x.off || x.out) delete CART[k]; }); saveCart();
      drawMenu(); drawShop(); $$("#menu .rv, #shop .rv").forEach((el) => el.classList.add("in")); badge();
      const on = $("#flavors .chip[aria-checked=true]"); if (on) { const f = FLAV.find((x) => x.k === on.dataset.k), x = ALL.get(f.id); $("#heroP").textContent = x ? (x.out ? "Épuisé aujourd'hui" : `${eur(x.p)} · ${x.ml || 360} ml`) : ""; $("#heroAdd").disabled = !x || !!x.out; }
    }
    if (!d.guess && d.hours && Object.values(d.hours).some((L) => L.length)) { P.hours = d.hours; drawHours(); if (DR.open && DR.step === 2) drawWhen(); }
  }
  document.addEventListener("gg:data", (e) => { try { ggSync(e.detail); } catch (x) { console.warn("Growth Gusto", x); } });
  if (window.GGKit && GGKit.data && GGKit.data()) ggSync(GGKit.data());

  /* ───── en-tête, menu, onglets, apparitions ───── */
  const hd = $("#hd"); addEventListener("scroll", () => hd.classList.toggle("sc", scrollY > 10), { passive: true });
  const nav = $("#nav"), burger = $("#burger");
  burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  $$("a", nav).forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .06 });
    const watch = () => $$(".rv:not(.in)").forEach((el) => io.observe(el)); watch();
    new MutationObserver(watch).observe($("#menu"), { childList: true });
    let tabs = $$("#tabs a"), cats = $$(".cat");
    const spy = () => {
      if (!cats[0] || !cats[0].isConnected) { cats = $$(".cat"); tabs = $$("#tabs a"); } if (!cats[0]) return;
      const y = scrollY + 200; let cur = cats[0]; cats.forEach((c) => { if (c.offsetTop <= y) cur = c; });
      tabs.forEach((a) => { const on = a.getAttribute("href") === "#" + cur.id; if (on && !a.classList.contains("on")) { const T = a.parentNode; T.scrollTo({ left: a.offsetLeft - T.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" }); } a.classList.toggle("on", on); });
    };
    addEventListener("scroll", spy, { passive: true });
  } else $$(".rv").forEach((el) => el.classList.add("in"));
  window.MTsite = { add, CART, heroPick, openDr };
})();
