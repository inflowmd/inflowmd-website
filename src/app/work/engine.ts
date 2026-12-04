// /work interactions: pointer tilt on the 3D frames (mouse only, off under
// reduced motion) and the full-screen case view with hash routing.
// Every listener is tracked so the returned cleanup removes all of it.
import { ARROW, CLIENTS, REVIEWS_READ, duo, esc, perfBlock } from "./data";

const CHECK =
  '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="#84B83B"/><path d="M5.6 9.2 8 11.4l4.4-4.8" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function startWork(): () => void {
  const root = document.querySelector<HTMLElement>(".iwork");
  const box = root?.querySelector<HTMLElement>("#wkCase");
  const body = box?.querySelector<HTMLElement>('[data-case="body"]');
  if (!root || !box || !body) return () => {};

  const off: Array<() => void> = [];
  const on = <K extends keyof HTMLElementEventMap>(
    el: EventTarget,
    type: K | string,
    fn: (e: Event) => void,
  ) => {
    el.addEventListener(type, fn);
    off.push(() => el.removeEventListener(type, fn));
  };

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tilt = (el: HTMLElement) => {
    const rig = el.querySelector<HTMLElement>(".rig");
    if (!rig) return;
    on(el, "pointermove", (ev) => {
      const e = ev as PointerEvent;
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      rig.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      rig.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    on(el, "pointerleave", () => {
      rig.style.setProperty("--px", "0");
      rig.style.setProperty("--py", "0");
    });
  };
  if (!calm) root.querySelectorAll<HTMLElement>(".wk .tilt").forEach(tilt);

  const ids = CLIENTS.map((c) => c.id);
  let cur = -1;
  let lastFocus: HTMLElement | null = null;
  const html = document.documentElement;
  const prevOverflow = html.style.overflow;
  const stars = (s?: boolean) => (s ? '<span class="stars" role="img" aria-label="5 stars">★★★★★</span>' : "");

  const show = (id: string, push = true) => {
    const i = ids.indexOf(id);
    if (i < 0) return;
    if (cur < 0) lastFocus = document.activeElement as HTMLElement | null;
    cur = i;
    const c = CLIENTS[i];
    const nx = CLIENTS[(i + 1) % CLIENTS.length];
    body.innerHTML = `<header class="chead" style="--c:${c.c};--t:${c.t}"><div class="wrap">
    <div><div class="eyebrow">${esc(c.kind)}</div><h2 id="wkCaseName">${esc(c.name)}</h2>
      <div class="meta">${esc(c.place)} · ${esc(c.doc)}</div>
      <div class="chip"><span class="stars" aria-hidden="true">★</span><strong>${c.rating}</strong>from ${c.count} Google reviews</div><br>
      <a class="btn" href="https://${c.domain}" target="_blank" rel="noopener">Visit ${esc(c.domain)} ↗</a></div>
    <div class="stage cstage tilt"><div class="rig duo">${duo(c, false, false)}</div></div>
  </div></header>
  ${perfBlock(c)}
  <div class="wrap"><div class="cbody">
    <div><h3>What we built</h3><ul class="built">${c.built.map((b) => `<li>${CHECK}<span>${esc(b)}</span></li>`).join("")}</ul></div>
    <div><h3>What patients say</h3>${c.rev
      .map((r) => `<blockquote class="rev"><p>“${esc(r.q)}”</p><footer>${stars(r.stars)}${r.n ? esc(r.n) + " · " : ""}Google review</footer></blockquote>`)
      .join("")}
      <div class="src">From the practice's Google listing, read ${REVIEWS_READ}.</div></div>
  </div>
  <button type="button" class="next" data-open="${nx.id}"><span><small>Next client</small><strong>${esc(nx.name)}</strong></span><span class="go">${ARROW}</span></button></div>`;
    const count = box.querySelector('[data-case="count"]');
    if (count) count.textContent = `${i + 1} / ${CLIENTS.length}`;
    box.hidden = false;
    box.scrollTop = 0;
    html.style.overflow = "hidden";
    if (!calm) box.querySelectorAll<HTMLElement>(".tilt").forEach(tilt);
    if (push && location.hash !== "#" + id) {
      try { history.pushState(null, "", "#" + id); } catch {}
    }
    box.querySelector<HTMLElement>('[data-case="close"]')?.focus({ preventScroll: true });
  };

  const hide = (push = true) => {
    if (cur < 0) return;
    cur = -1;
    box.hidden = true;
    body.innerHTML = "";
    html.style.overflow = prevOverflow;
    if (push) {
      try { history.pushState(null, "", location.pathname + location.search); } catch {}
    }
    lastFocus?.focus?.({ preventScroll: true });
  };

  const step = (d: number) => show(ids[(cur + d + ids.length) % ids.length]);

  on(root, "click", (e) => {
    const t = e.target as HTMLElement;
    const open = t.closest<HTMLElement>("[data-open]");
    if (open?.dataset.open) { e.preventDefault(); show(open.dataset.open); return; }
    const act = t.closest<HTMLElement>("[data-case]")?.dataset.case;
    if (act === "close") hide();
    else if (act === "prev") step(-1);
    else if (act === "next") step(1);
  });
  on(document, "keydown", (ev) => {
    const e = ev as KeyboardEvent;
    const t = (e.target as HTMLElement)?.closest?.<HTMLElement>('[role=button][data-open]');
    if (t && root.contains(t) && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); show(t.dataset.open!); return; }
    if (cur < 0) return;
    if (e.key === "Escape") hide();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });
  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (ids.includes(h)) show(h, false);
    else hide(false);
  };
  on(window, "hashchange", route);
  on(window, "popstate", route);
  route();

  return () => {
    off.forEach((f) => f());
    html.style.overflow = prevOverflow;
  };
}
