/* Preloader con el sello oficial: espera fuentes + imagen del hero (mín. ~950 ms, tope ~2200 ms) y sale con un iris circular */
const MIN = 950, MAX = 2200;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function decode(src) {
  return new Promise((res) => { const i = new Image(); i.onload = i.onerror = () => res(); i.src = src; i.decode ? i.decode().then(res, res) : 0; });
}

export async function runPreloader(heroSrc) {
  const root = document.documentElement, el = document.getElementById("preloader");
  if (!el) { root.classList.remove("is-loading"); return; }
  const arc = document.getElementById("plArc");
  const start = performance.now();
  let finishing = false, doneAt = 0, pDone = 0, raf = 0;
  const setP = (v) => { arc.style.strokeDashoffset = String(100 - v * 100); };
  const frame = (t) => {
    let p;
    if (!finishing) { p = Math.min(0.9, 1 - Math.exp(-(t - start) / 560)); pDone = p; }
    else { const k = Math.min(1, (t - doneAt) / 220); p = pDone + (1 - pDone) * (1 - Math.pow(1 - k, 3)); }
    setP(p);
    if (!(finishing && p >= 1)) raf = requestAnimationFrame(frame);
  };
  setP(0); raf = requestAnimationFrame(frame);

  const ready = Promise.all([document.fonts ? document.fonts.ready : 0, decode(heroSrc)]);
  const minWait = new Promise((r) => setTimeout(r, reduce ? 0 : MIN));
  const maxWait = new Promise((r) => setTimeout(r, Math.max(400, MAX - performance.now())));
  await Promise.race([Promise.all([ready, minWait]), maxWait]);

  finishing = true; doneAt = performance.now();
  if (!reduce) await new Promise((r) => setTimeout(r, 240));         // el aro se completa antes de salir
  cancelAnimationFrame(raf); setP(1);

  // Salida: se libera scroll/clics y arranca la entrada del hero a la vez que se cierra la cortina
  el.classList.add("is-leaving");
  root.classList.remove("is-loading");
  const finish = () => el.remove();
  if (reduce) { el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" }).finished.then(finish, finish); return; }
  el.querySelector(".pl-center").animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.1)" }], { duration: 280, easing: "ease-in", fill: "forwards" });
  el.animate([{ clipPath: "circle(150vmax at 50% 44%)" }, { clipPath: "circle(0px at 50% 44%)" }], { duration: 820, delay: 140, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" }).finished.then(finish, finish);
}
