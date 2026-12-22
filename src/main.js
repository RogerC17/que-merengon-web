import "./tokens.css";
import "./style.css";
import { runPreloader } from "./preloader.js";
import { FLAVORS, MENU, HELADOS, HELADO_PRICE, CAPAS, WHATSAPP_NUMBER } from "./data.js";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = (n) => "$" + new Intl.NumberFormat("es-CO").format(n);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const imgSrc = (id) => `./images/${id}.webp`;
const byId = Object.fromEntries(FLAVORS.map((f) => [f.id, f]));
const PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

/* ---------- SVG de ingredientes (ligeros, sin imágenes) ---------- */
const SVG = {
  fresa: '<svg viewBox="0 0 64 64"><path d="M32 58C18 50 10 38 12 27c2-9 10-12 20-8 10-4 18-1 20 8 2 11-6 23-20 31z" fill="#E2394B"/><path d="M32 58C18 50 10 38 12 27c1-4 3-7 6-8-3 12 3 26 14 39z" fill="#C42A3B"/><g fill="#FCDDA6"><circle cx="24" cy="30" r="1.4"/><circle cx="32" cy="27" r="1.4"/><circle cx="40" cy="30" r="1.4"/><circle cx="28" cy="38" r="1.4"/><circle cx="37" cy="38" r="1.4"/><circle cx="32" cy="46" r="1.4"/></g><path d="M32 20c-6-8-14-6-16-4 6 0 10 3 12 6-6-1-10 1-11 3 5-1 10 0 15 0 5 0 10-1 15 0-1-2-5-4-11-3 2-3 6-6 12-6-2-2-10-4-16 4z" fill="#3F8A4F"/></svg>',
  arandano: '<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="22" fill="#3C3F7C"/><circle cx="25" cy="27" r="7" fill="#5D62A8" opacity=".55"/><path d="M26 16l6 6 6-6-2 8h-8z" fill="#262850"/></svg>',
  cereza: '<svg viewBox="0 0 64 64"><path d="M34 8c4 10 2 20-4 28" stroke="#3F8A4F" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="28" cy="44" r="16" fill="#D7263D"/><circle cx="22" cy="38" r="5" fill="#fff" opacity=".35"/></svg>',
  chip: '<svg viewBox="0 0 64 64"><path d="M32 8c4 10 18 22 18 34 0 9-8 14-18 14S14 51 14 42c0-12 14-24 18-34z" fill="#4A2516"/><path d="M26 30c-4 5-6 9-6 13" stroke="#7A4A33" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  crema: '<svg viewBox="0 0 64 64"><path d="M6 40c4-10 10-14 16-10 2-10 16-12 20-2 8-4 16 2 16 12 0 6-6 10-14 10H18C10 50 4 46 6 40z" fill="#FFFBF2"/><path d="M14 44c8 2 28 2 36 0" stroke="#F3E7CF" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  suspiro: '<svg viewBox="0 0 64 64"><path d="M32 6c3 6 10 8 10 15 6 1 10 6 10 12 4 3 6 8 4 13-2 6-10 10-24 10S10 52 8 46c-2-5 0-10 4-13 0-6 4-11 10-12 0-7 7-9 10-15z" fill="#F7E6C4"/><path d="M20 34c6 3 18 3 24 0M16 44c10 4 22 4 32 0M26 24c4 2 8 2 12 0" stroke="#E2C48F" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
  arequipe: '<svg viewBox="0 0 64 64"><path d="M8 10h48v10c0 6-4 6-6 12-2 6-2 16-6 16s-4-8-6-12-4-4-6 0-2 20-8 20-5-14-6-20-10-6-10-14z" fill="#CE7436"/><path d="M14 14h16" stroke="#E79A5F" stroke-width="3" stroke-linecap="round"/></svg>',
  banano: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#FBE7A8"/><circle cx="32" cy="32" r="20" fill="#FFF4CF"/><g fill="#C9A85A"><circle cx="32" cy="24" r="2"/><circle cx="25" cy="36" r="2"/><circle cx="39" cy="36" r="2"/></g></svg>',
  hoja: '<svg viewBox="0 0 64 64"><path d="M10 54C10 26 28 10 56 8c0 28-16 46-46 46z" fill="#7BB8A2"/><path d="M12 52C24 38 36 26 50 14" stroke="#163329" stroke-width="2.5" fill="none" opacity=".4"/></svg>',
};

/* ---------- Carrito ---------- */
const cart = { items: [] };
try { cart.items = JSON.parse(localStorage.getItem("qm-cart") || "[]"); } catch { cart.items = []; }
const saveCart = () => localStorage.setItem("qm-cart", JSON.stringify(cart.items));
const cartBtn = $("#cartBtn"), drawer = $("#drawer"), scrim = $("#scrim");

function waUrl(lines, total) {
  const text = ["¡Hola, Qué Merengón! Quiero hacer este pedido:", "", ...lines, "", "Total: " + fmt(total), "", "¿Me confirman disponibilidad y el valor del domicilio? ¡Gracias!"].join("\n");
  return "https://wa.me/" + (WHATSAPP_NUMBER || "") + "?text=" + encodeURIComponent(text);
}
const lineOf = (i) => "• " + i.qty + " × " + i.name + (i.detail ? " (" + i.detail + ")" : "") + " — " + fmt(i.price * i.qty);

function addToCart(item, sourceEl, flyImg) {
  const key = item.name + "|" + (item.detail || "");
  const found = cart.items.find((i) => i.key === key);
  if (found) found.qty++;
  else cart.items.push({ key, name: item.name, detail: item.detail || "", price: item.price, qty: 1, img: item.img || null, color: item.color || null });
  saveCart(); renderCart();
  toast("¡Agregado! " + item.name + " · " + fmt(item.price));
  if (sourceEl) fly(sourceEl, flyImg, item.color);
  else bumpCart();
}
function bumpCart() { cartBtn.classList.remove("bump"); void cartBtn.offsetWidth; cartBtn.classList.add("bump"); }

function fly(sourceEl, src, color) {
  if (reduceMotion) return bumpCart();
  const a = sourceEl.getBoundingClientRect(), b = cartBtn.getBoundingClientRect();
  const size = Math.min(140, Math.max(56, a.width * 0.6));
  const el = document.createElement(src ? "img" : "div");
  el.className = "flyer";
  if (src) { el.src = src; el.alt = ""; } else { el.style.background = color || "var(--qm-arequipe)"; }
  Object.assign(el.style, { width: size + "px", height: size + "px", left: a.left + a.width / 2 - size / 2 + "px", top: a.top + a.height / 2 - size / 2 + "px" });
  document.body.appendChild(el);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  el.animate([
    { transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 },
    { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) scale(.7) rotate(-20deg)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${dx}px,${dy}px) scale(.15) rotate(-40deg)`, opacity: 0.4 },
  ], { duration: 850, easing: "cubic-bezier(.5,0,.3,1)" }).finished.then(() => { el.remove(); bumpCart(); });
}

function renderCart() {
  const count = cart.items.reduce((s, i) => s + i.qty, 0);
  const total = cart.items.reduce((s, i) => s + i.qty * i.price, 0);
  $("#cartCount").textContent = count;
  cartBtn.setAttribute("aria-label", "Tu pedido, " + count + " productos");
  $("#cartTotal").textContent = fmt(total);
  drawer.classList.toggle("empty", count === 0);
  $("#cartEmpty").hidden = count > 0;
  $("#cartList").innerHTML = cart.items.map((i, idx) => `
    <li class="cart-item">
      <div class="cart-thumb" style="--c:${i.color || "var(--qm-suspiro)"}">${i.img ? `<img src="${i.img}" alt="" />` : `<span>${i.name.trim()[0]}</span>`}</div>
      <div><h4>${i.name}</h4>${i.detail ? `<small>${i.detail}</small>` : ""}
        <div class="qty"><button data-q="-1" data-i="${idx}" aria-label="Quitar uno">−</button><b>${i.qty}</b><button data-q="1" data-i="${idx}" aria-label="Agregar uno">+</button></div></div>
      <span class="price">${fmt(i.price * i.qty)}</span>
    </li>`).join("");
  $("#cartWa").href = count ? waUrl(cart.items.map(lineOf), total) : "#";
}
$("#cartList").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-q]"); if (!b) return;
  const it = cart.items[+b.dataset.i]; it.qty += +b.dataset.q;
  if (it.qty <= 0) cart.items.splice(+b.dataset.i, 1);
  saveCart(); renderCart();
});
$("#cartClear").addEventListener("click", () => { cart.items = []; saveCart(); renderCart(); });
let lastFocus = null;
function openDrawer() { lastFocus = document.activeElement; drawer.classList.add("open"); scrim.classList.add("on"); drawer.setAttribute("aria-hidden", "false"); setTimeout(() => $("#drawerClose").focus(), 60); }
function closeDrawer() { drawer.classList.remove("open"); scrim.classList.remove("on"); drawer.setAttribute("aria-hidden", "true"); lastFocus?.focus?.(); }
cartBtn.addEventListener("click", openDrawer);
$("#drawerClose").addEventListener("click", closeDrawer);
scrim.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer(); });

let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2200); }

/* ---------- Nav ---------- */
const nav = $("#nav"), menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => { const o = !nav.classList.contains("menu-open"); nav.classList.toggle("menu-open", o); menuBtn.setAttribute("aria-expanded", o); });
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", "false"); }));
const secObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) $$("#navLinks a").forEach((a) => a.classList.toggle("is-current", a.dataset.sec === en.target.id)); });
}, { rootMargin: "-45% 0px -50% 0px" });
["sabores", "capas", "carta", "combo"].forEach((id) => secObs.observe(document.getElementById(id)));

/* =========================================================
   1 · HERO CARRUSEL EN ARCO
   ========================================================= */
const hero = $("#sabores"), heroBg = $("#heroBg"), arc = $("#arc"), track = $("#arcTrack");
let active = 0;
const N = FLAVORS.length;
$("#cTotal").textContent = String(N).padStart(2, "0");

FLAVORS.forEach((f, i) => {
  const b = document.createElement("button");
  b.className = "arc-item"; b.dataset.i = i;
  b.setAttribute("aria-label", "Ver sabor " + f.name);
  b.innerHTML = `<span class="arc-float"><img src="${imgSrc(f.id)}" alt="Merengón ${f.name}" width="900" height="900" draggable="false" /></span><span class="arc-shadow"></span>`;
  b.addEventListener("click", (e) => { if (e.detail === 0) activateItem(i); });
  track.appendChild(b);
  const d = document.createElement("button");
  d.className = "dot"; d.setAttribute("role", "tab"); d.setAttribute("aria-label", f.name);
  d.addEventListener("click", () => { go(i); restartAuto(); });
  $("#dots").appendChild(d);
});

/* ---------- Arco: posición continua (pos) renderizada solo con transform + opacity ---------- */
const mod = (n) => ((n % N) + N) % N;
const KEY_A = [0, 1, 2, N / 2];
const items = $$(".arc-item", track);
let geo = null, pos = 0, vel = 0, target = 0, dragLocked = false;
function measureArc() {
  const mobile = innerWidth < 960;
  geo = {
    k: Math.min(1.2, arc.clientWidth / 760),
    X: mobile ? [0, 300, 480, 560] : [0, 250, 385, 450],
    Y: mobile ? [0, 70, 175, 230] : [0, 78, 210, 270],
    S: mobile ? [1, 0.5, 0.34, 0.24] : [1, 0.46, 0.3, 0.22],
    R: [0, 14, 26, 34],
    O: [1, 1, 0.55, 0],
  };
}
function lerpKey(arr, a) {
  for (let i = 0; i < 3; i++) if (a <= KEY_A[i + 1]) return arr[i] + ((arr[i + 1] - arr[i]) * (a - KEY_A[i])) / (KEY_A[i + 1] - KEY_A[i]);
  return arr[3];
}
function renderArc(p) {
  items.forEach((el, i) => {
    let o = i - p; o -= N * Math.round(o / N);          // distancia circular con signo
    const a = Math.abs(o), s = Math.sign(o);
    const op = lerpKey(geo.O, a);                         // 0 en el borde exterior: el wrap 0↔4 nunca cruza la pantalla
    el.style.transform = "translate(-50%,-50%) translate3d(" + lerpKey(geo.X, a) * geo.k * s + "px," + lerpKey(geo.Y, a) * geo.k + "px,0) rotate(" + lerpKey(geo.R, a) * s + "deg) scale(" + lerpKey(geo.S, a) + ")";
    el.style.opacity = op;
    el.style.zIndex = Math.round(100 - a * 10);
    el.style.pointerEvents = op < 0.2 ? "none" : "";
  });
}
function markActive() {
  items.forEach((el, i) => { el.classList.toggle("is-active", i === active); el.setAttribute("aria-current", i === active ? "true" : "false"); });
  $$(".dot").forEach((d, i) => d.setAttribute("aria-selected", i === active ? "true" : "false"));
}
function layoutArc() { measureArc(); renderArc(pos); markActive(); }

/* Resorte críticamente amortiguado (~420 ms) que parte de la posición Y la velocidad actuales → interrumpible */
const OMEGA = 15;
let raf = 0, lastT = 0;
function springStep(t) {
  const dt = Math.min(0.032, Math.max(0.001, (t - lastT) / 1000)); lastT = t;
  const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
  for (let k = 0; k < n; k++) { vel += (-OMEGA * OMEGA * (pos - target) - 2 * OMEGA * vel) * h; pos += vel * h; }
  if (Math.abs(pos - target) < 0.0008 && Math.abs(vel) < 0.01) {
    const shift = N * Math.floor(target / N); target -= shift; pos = target; vel = 0; raf = 0; renderArc(pos); return;
  }
  renderArc(pos); raf = requestAnimationFrame(springStep);
}
function animateArc() {
  if (raf || dragLocked) return;
  if (reduceMotion) { pos = target; vel = 0; renderArc(pos); return; }
  lastT = performance.now(); raf = requestAnimationFrame(springStep);
}
function activateItem(i) {
  if (i !== active) { go(i); restartAuto(); }
  else addToCart(heroItem(), $(".arc-item.is-active img"), imgSrc(FLAVORS[i].id));
}

/* Reserva la altura del bloque de texto más alto → el carrusel no se mueve al cambiar de sabor (móvil/tablet, flujo vertical) */
const heroCopy = $(".hero-copy");
function reserveCopyHeight() {
  heroCopy.style.minHeight = "";
  if (innerWidth >= 960) return;
  const keep = active; let max = 0;
  FLAVORS.forEach((_, i) => { active = i; renderCopy(); max = Math.max(max, heroCopy.offsetHeight); });
  active = keep; renderCopy();
  heroCopy.style.minHeight = max + "px";
}
function heroItem() { const f = FLAVORS[active]; return { name: "Merengón " + f.name, price: f.price, img: imgSrc(f.id), color: f.bg }; }

function splitTitle(t) {
  let i = 0;
  return t.split(" ").map((w) => '<span class="w">' + [...w].map((ch) => `<span class="ch" style="--i:${i++}">${ch}</span>`).join("") + "</span>").join(" ");
}
function renderCopy() {
  const f = FLAVORS[active];
  hero.style.setProperty("--fg", f.fg);
  hero.style.setProperty("--bg", f.bg);
  hero.style.setProperty("--pill", f.light ? "rgba(43,18,30,.26)" : "rgba(255,255,255,.32)");
  $("#cNow").textContent = f.num;
  $("#heroTitle").innerHTML = splitTitle(f.name);
  $("#heroTitle").setAttribute("aria-label", f.name);
  const desc = $("#heroDesc"); desc.textContent = f.desc; desc.style.animation = "none"; void desc.offsetWidth; desc.style.animation = "";
  $("#heroPills").innerHTML = f.ingredients.map((x, i) => `<li style="--i:${i}">${x}</li>`).join("");
  $("#heroPrice").textContent = fmt(f.price);
  $("#heroGhost").innerHTML = "<span>" + f.short + "</span>";
  document.querySelector('meta[name="theme-color"]').setAttribute("content", f.bg);
}

function reveal(color) {
  if (reduceMotion) { heroBg.style.backgroundColor = color; return; }
  const r = hero.getBoundingClientRect(), ar = arc.getBoundingClientRect();
  const cx = ar.left + ar.width / 2 - r.left, cy = ar.top + ar.height * 0.44 - r.top;
  const far = Math.hypot(Math.max(cx, r.width - cx), Math.max(cy, r.height - cy));
  const d = far * 2.6;
  const c = document.createElement("div");
  c.className = "reveal";
  Object.assign(c.style, { width: d + "px", height: d + "px", left: cx - d / 2 + "px", top: cy - d / 2 + "px", background: `radial-gradient(circle closest-side, ${color} 0 72%, transparent 100%)` });
  heroBg.appendChild(c);
  c.animate([{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 1150, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" })
    .finished.then(() => { heroBg.style.backgroundColor = color; c.remove(); });
}

function setTarget(t, immediate) {
  if (t === target && !immediate) return;
  const prev = active;
  target = t; active = mod(t);
  if (active !== prev) {
    if (immediate) heroBg.style.backgroundColor = FLAVORS[active].bg; else reveal(FLAVORS[active].bg);
    renderCopy(); markActive(); syncCapas(); syncFicha();
  }
  if (immediate) { pos = target; vel = 0; renderArc(pos); } else animateArc();
}
function go(i, immediate) {
  if (dragLocked) return;
  let d = mod(i - active); if (d > N / 2) d -= N;
  setTarget(target + d, immediate);
}
$("#prevBtn").addEventListener("click", () => { go(active - 1); restartAuto(); });
$("#nextBtn").addEventListener("click", () => { go(active + 1); restartAuto(); });
$("#heroAdd").addEventListener("click", (e) => { const img = $(".arc-item.is-active img"); addToCart(heroItem(), img || e.currentTarget, imgSrc(FLAVORS[active].id)); });

/* Arrastre 1:1 (mouse/touch) con bloqueo de eje, velocidad y resorte */
let down = null, samples = [], dragX = 0, dragRaf = 0;
const spanPx = () => geo.X[1] * geo.k;                 // distancia entre el centro y el vecino = 1 sabor
arc.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  down = { id: e.pointerId, x: e.clientX, y: e.clientY, el: e.target, state: "pending", lockX: 0, pos0: 0 };
  samples = [{ t: e.timeStamp, x: e.clientX }];
});
window.addEventListener("pointermove", (e) => {
  if (!down || e.pointerId !== down.id) return;
  const dx = e.clientX - down.x, dy = e.clientY - down.y;
  if (down.state === "pending") {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
    if (Math.abs(dy) > Math.abs(dx)) { down.state = "scroll"; return; }   // intención vertical: se cede al scroll
    down.state = "drag"; dragLocked = true;
    cancelAnimationFrame(raf); raf = 0; vel = 0;                           // "agarra" el arco aunque esté en vuelo
    down.pos0 = pos; down.lockX = e.clientX; dragX = e.clientX;
    try { arc.setPointerCapture(e.pointerId); } catch {}
    arc.classList.add("dragging"); tickAuto();                             // pausa el autoplay mientras se arrastra
  }
  if (down.state !== "drag") return;
  dragX = e.clientX;
  samples.push({ t: e.timeStamp, x: e.clientX });
  while (samples.length > 2 && e.timeStamp - samples[0].t > 100) samples.shift();
  if (!dragRaf) dragRaf = requestAnimationFrame(() => { dragRaf = 0; if (!down) return; pos = down.pos0 - (dragX - down.lockX) / spanPx(); renderArc(pos); });
});
function endPointer(e) {
  if (!down || e.pointerId !== down.id) return;
  const d = down; down = null;
  if (d.state === "drag") {
    cancelAnimationFrame(dragRaf); dragRaf = 0;
    const x = e.type === "pointerup" ? e.clientX : dragX;
    pos = d.pos0 - (x - d.lockX) / spanPx(); renderArc(pos);
    const a = samples[0], b = samples[samples.length - 1];
    const vx = b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0;                   // px/ms
    const dx = x - d.x;
    let dir = 0;
    if (Math.abs(vx) > 0.35) dir = -Math.sign(vx);
    else if (Math.abs(dx) > arc.clientWidth * 0.18) dir = -Math.sign(dx);
    dragLocked = false; arc.classList.remove("dragging");
    vel = dir ? Math.max(-9, Math.min(9, (-vx / spanPx()) * 1000)) : 0;      // el resorte hereda la velocidad del dedo
    setTarget(target + dir); animateArc();
    restartAuto();
  } else if (d.state === "pending" && e.type === "pointerup") {
    const it = d.el.closest && d.el.closest(".arc-item");
    if (it) activateItem(+it.dataset.i);
  }
}
window.addEventListener("pointerup", endPointer);
window.addEventListener("pointercancel", endPointer);

/* Teclado ← → */
let heroVisible = true;
new IntersectionObserver(([en]) => { heroVisible = en.intersectionRatio > 0.4; tickAuto(); }, { threshold: [0, 0.4, 1] }).observe(hero);
document.addEventListener("keydown", (e) => {
  if (!heroVisible || drawer.classList.contains("open")) return;
  if (/input|textarea|select/i.test(document.activeElement?.tagName || "")) return;
  if (e.key === "ArrowRight") { go(active + 1); restartAuto(); }
  if (e.key === "ArrowLeft") { go(active - 1); restartAuto(); }
});

/* Autoplay pausable */
let autoOn = !reduceMotion, autoT = null, hoverPause = false;
const autoBtn = $("#autoBtn");
function tickAuto() {
  clearInterval(autoT);
  if (autoOn && heroVisible && !hoverPause && !dragLocked && !document.hidden && !document.documentElement.classList.contains("is-loading")) autoT = setInterval(() => go(active + 1), 5200);
}
function restartAuto() { tickAuto(); }
function setAuto(on) { autoOn = on; autoBtn.setAttribute("aria-pressed", on); $("#autoLabel").textContent = on ? "Pausar" : "Reproducir"; tickAuto(); }
autoBtn.addEventListener("click", () => setAuto(!autoOn));
arc.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hoverPause = true; tickAuto(); } });
arc.addEventListener("pointerleave", () => { hoverPause = false; tickAuto(); });
document.addEventListener("visibilitychange", tickAuto);
setAuto(autoOn);

/* =========================================================
   2 · CAPAS DE FELICIDAD (sticky + scroll)
   ========================================================= */
const capas = $("#capas"), stage = $("#stage");
const flowMQ = matchMedia("(max-width: 960px)");
const stepNav = $("#stepNav");
const capasProgress = $("#capasProgress");
let step = -1, rained = false, heladoOn = false, heladoFlavor = HELADOS[0];
let scrollRaf = 0;
let cachedStepEls = [];
const DECO = [
  [["suspiro", 6, 14, 22, 1], ["suspiro", 74, 10, 16, 0], ["suspiro", 80, 64, 13, 1], ["suspiro", 8, 70, 12, 0]],
  [["crema", 4, 16, 22, 1], ["arequipe", 76, 8, 16, 0], ["crema", 78, 66, 18, 1], ["arequipe", 10, 72, 12, 0]],
  [["fresa", 6, 12, 17, 1], ["arandano", 80, 14, 11, 0], ["banano", 82, 62, 13, 1], ["fresa", 10, 70, 13, 0], ["hoja", 70, 80, 10, 1], ["cereza", 22, 2, 10, 0]],
  [["fresa", 8, 16, 13, 1], ["chip", 80, 12, 10, 0], ["arandano", 84, 68, 10, 1], ["crema", 4, 70, 16, 0]],
];
$("#stageDeco").innerHTML = DECO.map((set, s) => set.map(([k, x, y, w, bob], j) =>
  `<span class="deco${bob ? " bob" : ""}" data-s="${s}" style="left:${x}%;top:${y}%;width:${w}%;aspect-ratio:1;transition-delay:${j * 70}ms">${bob ? `<span class="bob-inner">${SVG[k]}</span>` : SVG[k]}</span>`).join("")).join("");

stepNav.innerHTML = CAPAS.map((c, i) => `<li><button data-step="${i}"><span class="n">${c.n}</span><span class="t">${c.title}</span></button></li>`).join("");
$("#stepPanels").innerHTML = CAPAS.map((c, i) => `
  <article class="step" data-step="${i}" aria-hidden="true">
    <span class="big">${c.n}</span>
    <h3 class="h-display">${c.title}</h3>
    <p>${c.text}</p>
    ${i < 3 ? `<ul class="facts">${c.facts.map((x) => `<li>${x}</li>`).join("")}</ul>` : '<div class="ficha" id="ficha"></div>'}
  </article>`).join("");
cachedStepEls = $$(".step", $("#stepPanels"));

function setStep(s) {
  if (s === step) return;
  step = s;
  stage.dataset.step = s;
  cachedStepEls.forEach((el, i) => { el.classList.toggle("on", i === s); el.setAttribute("aria-hidden", i !== s); });
  $$("button", stepNav).forEach((b, i) => b.setAttribute("aria-current", i === s ? "step" : "false"));
  const c = CAPAS[s];
  $("#stageTag").innerHTML = s === 3 ? `<span class="ex">¡</span>${FLAVORS[active].name}<span class="ex">!</span>` : `${c.n} · ${c.title}`;
}
function syncCapas() {
  const f = FLAVORS[active];
  const img = $("#capasImg");
  if (!img.src.endsWith(imgSrc(f.id).slice(1))) { img.src = imgSrc(f.id); img.alt = "Merengón " + f.name + " por capas"; }
  stage.style.setProperty("--flavor", f.bg);
  if (step === 3) $("#stageTag").innerHTML = `<span class="ex">¡</span>${f.name}<span class="ex">!</span>`;
}
function fichaPrice() { return FLAVORS[active].price + (heladoOn ? HELADO_PRICE : 0); }
function syncFicha() {
  const f = FLAVORS[active], el = $("#ficha");
  el.style.setProperty("--c", f.bg);
  el.innerHTML = `
    <div class="ficha-head">
      <span class="ficha-sw"><img src="${imgSrc(f.id)}" alt="" /></span>
      <div><b>${f.name}</b><small>${f.ingredients.join(" · ")}</small></div>
      <span class="price">${fmt(f.price)}</span>
    </div>
    <div class="ficha-switch" aria-label="Cambiar sabor">${FLAVORS.map((x, i) => `<button style="--sw:${x.bg}" data-f="${i}" aria-label="${x.name}" aria-pressed="${i === active}"></button>`).join("")}</div>
    <label class="switch"><input type="checkbox" id="heladoToggle" ${heladoOn ? "checked" : ""} /><span class="track"></span><span>Bola de helado <b>+${fmt(HELADO_PRICE)}</b></span></label>
    <div class="helados ${heladoOn ? "open" : ""}" role="radiogroup" aria-label="Sabor del helado">${HELADOS.map((h) => `<button class="chip" role="radio" aria-checked="${h === heladoFlavor}" data-h="${h}">${h}</button>`).join("")}</div>
    <button class="btn btn-primary" id="fichaAdd">Agregar · ${fmt(fichaPrice())}</button>`;
}
$("#stepPanels").addEventListener("click", (e) => {
  const sw = e.target.closest("[data-f]"); if (sw) { go(+sw.dataset.f); return; }
  const h = e.target.closest("[data-h]"); if (h) { heladoFlavor = h.dataset.h; syncFicha(); return; }
  if (e.target.closest("#fichaAdd")) {
    const f = FLAVORS[active];
    addToCart({ name: "Merengón " + f.name, detail: heladoOn ? "Con bola de helado de " + heladoFlavor : "", price: fichaPrice(), img: imgSrc(f.id), color: f.bg }, $("#capasImg"), imgSrc(f.id));
  }
});
$("#stepPanels").addEventListener("change", (e) => { if (e.target.id === "heladoToggle") { heladoOn = e.target.checked; syncFicha(); $("#heladoToggle").focus(); } });

function capasMetrics() { const top = capas.offsetTop; const total = capas.offsetHeight - innerHeight; return { top, total }; }
stepNav.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-step]"); if (!b) return;
  const i = +b.dataset.step;
  if (flowMQ.matches) {
    const panel = cachedStepEls[i];
    const offset = stage.getBoundingClientRect().height + stepNav.offsetHeight + 80 + 12;
    scrollTo({ top: panel.getBoundingClientRect().top + scrollY - offset, behavior: reduceMotion ? "auto" : "smooth" });
    return;
  }
  const { top, total } = capasMetrics();
  scrollTo({ top: top + total * ((i + 0.5) / 4.2), behavior: reduceMotion ? "auto" : "smooth" });
});

function rain() {
  if (reduceMotion) return;
  const box = $("#rain"); const kinds = ["fresa", "arandano", "chip", "crema", "fresa", "cereza", "banano", "suspiro", "chip", "arandano"];
  const n = innerWidth < 700 ? 18 : 34;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    el.className = "drop";
    const size = 26 + Math.random() * 38;
    el.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px`;
    el.innerHTML = SVG[kinds[i % kinds.length]];
    box.appendChild(el);
    const rot = (Math.random() * 2 - 1) * 540, drift = (Math.random() * 2 - 1) * 120;
    el.animate([{ transform: "translate(0,0) rotate(0)" }, { transform: `translate(${drift}px,${innerHeight + 160}px) rotate(${rot}deg)` }],
      { duration: 1600 + Math.random() * 1500, delay: Math.random() * 700, easing: "cubic-bezier(.4,.1,.7,1)", fill: "both" }).finished.then(() => el.remove());
  }
}

function flowThreshold() {
  return stage.getBoundingClientRect().bottom + stepNav.offsetHeight + 40;
}

function onScroll() {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0;
    const { top, total } = capasMetrics();
    const p = total > 0 ? Math.min(1, Math.max(0, (scrollY - top) / total)) : 0;
    let s;
    if (flowMQ.matches) {
      const th = flowThreshold();
      s = 0;
      for (let i = 0; i < cachedStepEls.length; i++) {
        if (cachedStepEls[i].getBoundingClientRect().top < th) s = i;
      }
    } else {
      s = Math.min(3, Math.floor(p * 4.2));
      capasProgress.style.transform = "scaleX(" + p + ")";
    }
    setStep(s);
    if (p >= 0.985 && !rained) { rained = true; rain(); }
    if (p < 0.8) rained = false;
  });
}
addEventListener("scroll", onScroll, { passive: true });

/* Pausa bob/spin cuando Capas no está a la vista (menos trabajo de compositor en iOS) */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(([entry]) => {
    capas.classList.toggle("is-anim-paused", !entry.isIntersecting);
  }, { rootMargin: "80px 0px" });
  io.observe(capas);
}

/* =========================================================
   3 · LA CARTA
   ========================================================= */
$("#stars").innerHTML = FLAVORS.map((f, i) => `
  <article class="star">
    <div class="star-card" style="--c:${f.bg};--t:${f.fg}">
      <div class="star-top"><img src="${imgSrc(f.id)}" alt="Merengón ${f.name}" loading="lazy" width="900" height="900" /><span class="star-num">${f.num}</span></div>
      <div class="star-body">
        <h3>${f.name}</h3>
        <p>${f.ingredients.join(", ")}</p>
        <div class="star-foot"><span class="price">${fmt(f.price)}</span><button class="plus" data-star="${i}" aria-label="Agregar ${f.name} al pedido">${PLUS}</button></div>
      </div>
    </div>
  </article>`).join("");

$$(".star-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduceMotion) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.classList.add("tilting");
    card.style.setProperty("--rx", (-y * 16).toFixed(2) + "deg");
    card.style.setProperty("--ry", (x * 18).toFixed(2) + "deg");
    card.style.setProperty("--gx", (x + 0.5) * 100 + "%");
    card.style.setProperty("--gy", (y + 0.5) * 100 + "%");
  });
  card.addEventListener("pointerleave", () => { card.classList.remove("tilting"); card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
});
function popBtn(b) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
$("#stars").addEventListener("click", (e) => {
  const b = e.target.closest("[data-star]"); if (!b) return;
  const f = FLAVORS[+b.dataset.star]; popBtn(b);
  addToCart({ name: "Merengón " + f.name, price: f.price, img: imgSrc(f.id), color: f.bg }, b.closest(".star-card").querySelector("img"), imgSrc(f.id));
});

/* Pestañas de toda la carta */
const countOf = (c) => c.items ? c.items.length : c.flavors ? c.flavors.length : c.groups.reduce((s, g) => s + g.options.length, 0);
$("#tabs").innerHTML = MENU.map((c, i) => `<button class="tab" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${c.name}<span class="k">${countOf(c)}</span></button>`).join("");
const cup = (color) => `<svg class="shake-cup" viewBox="0 0 64 76" aria-hidden="true"><path d="M40 4l-6 18" stroke="#53283C" stroke-width="3.5" stroke-linecap="round"/><path d="M14 18c0-8 8-12 18-12s18 4 18 12z" fill="#FFFBF2"/><path d="M10 20h44l-6 50a4 4 0 0 1-4 3H20a4 4 0 0 1-4-3z" fill="${color}"/><path d="M12 32h40" stroke="#FFFBF2" stroke-opacity=".5" stroke-width="3"/><circle cx="26" cy="12" r="4" fill="#E2394B"/></svg>`;
let itemRegistry = [];
function reg(item) { itemRegistry.push(item); return itemRegistry.length - 1; }
function panelHTML(c) {
  if (c.type === "malteadas") {
    return `<div class="shakes">${c.flavors.map((fl) => `<div class="shake">${cup(fl.color)}<h4>${fl.name}</h4>${c.sizes.map((sz) =>
      `<button class="size-btn" data-add="${reg({ name: "Malteada " + fl.name, detail: sz.size, price: sz.price, color: fl.color })}" aria-label="Agregar malteada ${fl.name} de ${sz.size}"><span>${sz.size}</span><span class="price">${fmt(sz.price)}</span><span class="plus">${PLUS}</span></button>`).join("")}</div>`).join("")}</div>`;
  }
  if (c.type === "toppings") {
    return `<ul class="tops">${c.groups.map((g) => `<li class="top-row"><div class="chips">${g.options.map((o) =>
      `<button class="chip" data-add="${reg({ name: "Adición " + o, price: g.price, color: "#FCDDA6" })}" aria-label="Agregar ${o}">${o}</button>`).join("")}</div><span class="price">${fmt(g.price)}</span></li>`).join("")}</ul>
      <p class="menu-note">Suma toppings a tu merengón, ensalada o fresas con crema. Cuéntanos en el WhatsApp a cuál se los ponemos.</p>`;
  }
  return `<ul class="items">${c.items.map((it) => {
    const f = it.star ? byId[it.star] : null;
    const idx = reg({ name: (c.id === "merengones" ? "Merengón " : "") + it.name, detail: it.size || "", price: it.price, img: f ? imgSrc(f.id) : null, color: f ? f.bg : "#FCDDA6" });
    return `<li class="item"><div><h4>${it.name}${it.size ? `<span class="tag">${it.size}</span>` : ""}${f ? '<span class="tag tag-star">Estrella</span>' : ""}</h4><p>${it.desc}</p></div><span class="price">${fmt(it.price)}</span><button class="plus plus-sm" data-add="${idx}" aria-label="Agregar ${it.name}">${PLUS}</button></li>`;
  }).join("")}</ul>${c.note ? `<p class="menu-note">${c.note}</p>` : ""}`;
}
$("#panels").innerHTML = MENU.map((c, i) => `<div class="panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${i ? "hidden" : ""}>${panelHTML(c)}</div>`).join("");
function selectTab(i, focus) {
  $$(".tab").forEach((t, j) => { t.setAttribute("aria-selected", i === j); t.tabIndex = i === j ? 0 : -1; });
  $$(".panel").forEach((p, j) => (p.hidden = i !== j));
  const t = $$(".tab")[i]; if (focus) t.focus(); t.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
}
$("#tabs").addEventListener("click", (e) => { const t = e.target.closest(".tab"); if (t) selectTab($$(".tab").indexOf(t)); });
$("#tabs").addEventListener("keydown", (e) => {
  const tabs = $$(".tab"), i = tabs.indexOf(document.activeElement);
  if (e.key === "ArrowRight") selectTab((i + 1) % tabs.length, true);
  if (e.key === "ArrowLeft") selectTab((i - 1 + tabs.length) % tabs.length, true);
});
$("#panels").addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  const it = itemRegistry[+b.dataset.add];
  const p = b.classList.contains("plus") ? b : b.querySelector(".plus"); if (p) popBtn(p);
  addToCart(it, b, it.img);
});

/* =========================================================
   4 · ARMA TU COMBO DE 3
   ========================================================= */
const slots = [null, null, null];
let lastAdded = null;
$("#picker").innerHTML = FLAVORS.map((f, i) => `<button class="pick" data-pick="${i}" style="--c:${f.bg}" aria-label="Agregar ${f.name} al combo"><span class="sw"><img src="${imgSrc(f.id)}" alt="" loading="lazy" /></span><b>${f.name}</b><small>${fmt(f.price)}</small></button>`).join("");
function renderCombo() {
  $("#slots").innerHTML = slots.map((s, i) => {
    if (s === null) return `<button class="slot" data-slot="${i}" aria-label="Ranura ${i + 1} vacía"><span class="slot-num">0${i + 1}</span><span class="empty"><i>+</i><span>Elige un sabor</span></span></button>`;
    const f = FLAVORS[s];
    return `<button class="slot filled" data-slot="${i}" style="--c:${f.bg}" aria-label="Quitar ${f.name} de la ranura ${i + 1}"><span class="slot-num">0${i + 1}</span><img src="${imgSrc(f.id)}" alt="" /><span class="label">${f.name}</span><span class="x" aria-hidden="true">✕</span></button>`;
  }).join("");
  const n = slots.filter((s) => s !== null).length;
  const total = slots.reduce((t, s) => t + (s === null ? 0 : FLAVORS[s].price), 0);
  $("#comboTotal").textContent = fmt(total);
  $("#comboStatus").textContent = n === 3 ? "¡Listo! Tu combo de 3 está completo" : "Te falta" + (3 - n === 1 ? " 1 merengón" : "n " + (3 - n) + " merengones");
  $("#comboAdd").disabled = n < 3;
  const wa = $("#comboWa");
  wa.setAttribute("aria-disabled", n < 3);
  wa.href = n === 3 ? waUrl(["• 1 × Combo de 3 (" + comboDetail() + ") — " + fmt(total)], total) : "#";
}
const comboDetail = () => slots.map((s) => FLAVORS[s].name).join(" + ");
function glow(color) { const g = $("#comboGlow"); g.style.setProperty("--glow", color); g.classList.remove("pulse"); void g.offsetWidth; g.classList.add("pulse"); }
$("#picker").addEventListener("click", (e) => {
  const b = e.target.closest("[data-pick]"); if (!b) return;
  const i = slots.indexOf(null);
  if (i === -1) { toast("Tu combo ya tiene 3. Toca una ranura para cambiarla."); return; }
  slots[i] = +b.dataset.pick; lastAdded = slots[i];
  glow(FLAVORS[lastAdded].bg); renderCombo();
});
$("#slots").addEventListener("click", (e) => {
  const b = e.target.closest("[data-slot]"); if (!b) return;
  const i = +b.dataset.slot;
  if (slots[i] === null) { $("#picker .pick").focus(); return; }
  slots[i] = null; renderCombo();
});
$("#comboClear").addEventListener("click", () => { slots.fill(null); glow("#53283C"); renderCombo(); });
$("#comboAdd").addEventListener("click", (e) => {
  if (slots.includes(null)) return;
  const total = slots.reduce((t, s) => t + FLAVORS[s].price, 0);
  addToCart({ name: "Combo de 3", detail: comboDetail(), price: total, img: imgSrc(FLAVORS[slots[0]].id), color: FLAVORS[lastAdded ?? slots[0]].bg }, e.currentTarget, imgSrc(FLAVORS[slots[2]].id));
});

/* ---------- Init ---------- */
renderCopy(); layoutArc(); renderCart(); syncCapas(); syncFicha(); renderCombo(); onScroll();
addEventListener("resize", () => { reserveCopyHeight(); layoutArc(); onScroll(); });
reserveCopyHeight(); document.fonts.ready.then(reserveCopyHeight);

// Atajos para QA (?flavor=2&combo=0,1)
const qs = new URLSearchParams(location.search);
if (qs.has("flavor")) go(+qs.get("flavor"), true);
if (qs.has("combo")) { qs.get("combo").split(",").slice(0, 3).forEach((v, i) => (slots[i] = +v)); lastAdded = slots.filter((s) => s !== null).at(-1) ?? null; if (lastAdded !== null) glow(FLAVORS[lastAdded].bg); renderCombo(); }
if (qs.get("autoplay") === "0") setAuto(false);

/* Preloader: al terminar se libera el scroll y arranca el autoplay */
runPreloader(imgSrc(FLAVORS[active].id)).then(tickAuto);
