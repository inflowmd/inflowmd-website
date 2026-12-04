// /work page markup, ported from the approved portfolio concept. engine.ts
// adds pointer tilt and the case view on top of this server-rendered HTML.
import { ARROW, CLIENTS, REVIEWS_READ, desk, duo, esc, perfChips, phone, type Client } from "./data";

const by = Object.fromEntries(CLIENTS.map((c) => [c.id, c])) as Record<string, Client>;
const total = CLIENTS.reduce((n, c) => n + c.count, 0).toLocaleString("en-US");
const spot = by.veinity;

// Client Spotlights: what clients said to us about the work. A quote with
// approved: false shows on preview deployments only, never on production,
// until the client agrees to have it published.
type Spot = { name: string; practice: string; quote: string; head?: string; initials: string; shot: string; url: string; label: string; approved: boolean };
const SPOTS: Spot[] = [
  { name: "Dr. Sarah Carter", practice: "iAesthetic Med Spa · Erie, PA", quote: "Working with inFlow is easily one of the best decisions I've made in growing my business.", head: "/work/spot-carter.webp", initials: "SC", shot: "/work/spot-iaesthetic-next.webp", url: "https://iaesthetic.vercel.app/", label: "iaesthetic.vercel.app", approved: true },
  { name: "Robert Edwards, DO", practice: "Center for Vein Care · Columbus, GA", quote: "I appreciate you so much for what you do for me!", head: "/work/spot-edwards.webp", initials: "RE", shot: "/work/cvcs-d.webp", url: "https://centerforveincareandsurgery.com/", label: "centerforveincareandsurgery.com", approved: false },
  { name: "Paul McBride", practice: "The Bluffs Med Spa & Massage · Bluffton, SC", quote: "Looks great", head: "/work/spot-mcbride.webp", initials: "PM", shot: "/work/spot-bluffs-home.webp", url: "https://thebluffs.com/", label: "thebluffs.com", approved: false },
];
const showSpot = (s: Spot) => s.approved || process.env.VERCEL_ENV !== "production";
const spotCard = (s: Spot) => `<article class="sc">
  <a class="shot" href="${s.url}" target="_blank" rel="noopener" aria-label="Open ${esc(s.label)} in a new tab"><span class="bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(s.label)}</span></span><img src="${s.shot}" alt="${esc(s.label)}, built by InflowMD" loading="lazy" decoding="async" width="1280" height="800"></a>
  <div class="who">${s.head ? `<img class="av" src="${s.head}" alt="${esc(s.name)}" width="56" height="56" loading="lazy">` : `<span class="av ini" aria-hidden="true">${esc(s.initials)}</span>`}<div><div class="nm">${esc(s.name)}</div><div class="pr">${esc(s.practice)}</div></div></div>
  <blockquote>“${esc(s.quote)}”</blockquote>
  <a class="visit" href="${s.url}" target="_blank" rel="noopener">Visit website ↗</a>
</article>`;
const spots = SPOTS.filter(showSpot);

const tile = (c: Client) => `<button type="button" class="card${c.wide ? " wide" : ""}" data-open="${c.id}" style="--c:${c.c};--t:${c.t}">
  <span class="stage"><span class="rig duo">${duo(c, true, false)}</span></span>
  <span class="ct">${esc(c.name)}</span><span class="meta">${esc(c.place)} · ${esc(c.kind)}</span>
  <span class="q">“…${esc(c.pull ?? "")}”</span>
  ${perfChips(c)}
  <span class="foot"><span class="rate"><span class="stars" aria-hidden="true">★</span><strong>${c.rating}</strong>${c.count} Google reviews</span><span class="go">${ARROW}</span></span>
</button>`;

export const MARKUP = `<main class="wk">
<section class="hero wrap">
  <div class="box">
    <div class="aura" aria-hidden="true"><i></i><i></i><i></i></div>
    <div>
      <span class="pill"><b></b>Selected work · live practice sites</span>
      <h1>Our work, rated by <em class="grad">their patients.</em></h1>
      <p class="lead">A selection of the practice sites we’ve designed and built, each rated 4.9 or higher on Google. Tap any build to see it up close.</p>
      <div class="facts">
        <div><strong>${total}</strong>Google reviews</div>
        <div><strong>4.9+</strong>every practice</div>
        <div><strong>100</strong>Google SEO score, every site</div>
      </div>
    </div>
    <div class="stage hstage tilt"><div class="rig">${desk(by.dsca, "f1") + desk(by.mela, "f2") + desk(by.vs, "f3") + phone(by.cvc, "f4")}</div><span class="hint">Tap a site to open it</span></div>
  </div>
</section>

<section class="sec wrap" id="spotlight">
  <div class="eyebrow">Client spotlight</div>
  <h2>A patient picked this clinic for its website.</h2>
  <div class="spot">
    <div>
      <div class="k">${esc(spot.name)}</div>
      <h3>Boutique vein care, built to feel like one.</h3>
      <div class="meta">${esc(spot.place)} · ${esc(spot.doc)} · ${esc(spot.kind)}</div>
      <blockquote class="big">“I chose this office based on the glowing reviews, Dr Walker's impeccable background, <mark>the general vibe I got from looking at the website</mark> vs other vein treatment centers, and the fact that the office is focused on vein care and not a bunch of random cosmetic treatments. I'm sure I made the right choice.”</blockquote>
      <div class="who"><span class="stars" role="img" aria-label="5 stars">★★★★★</span>Tanya D. · Google review</div>
      <div class="row"><button class="btn" data-open="veinity" type="button">Open the case study</button><a class="btn ghost" href="https://${spot.domain}" target="_blank" rel="noopener">${esc(spot.domain)} ↗</a></div>
    </div>
    <div class="stage sstage tilt"><div class="rig duo">${duo(spot, true)}</div></div>
  </div>
</section>

<section class="sec wrap">
  <div class="eyebrow">More work</div>
  <h2>Every build, a different practice.</h2>
  <p class="sub">Vein, dermatology and aesthetics practices across five states. Open any one for the full build and what patients say.</p>
  <div class="bento">${CLIENTS.filter((c) => c.id !== spot.id).map(tile).join("")}</div>
</section>
${spots.length ? `<section class="sec wrap" id="client-spotlights">
  <div class="eyebrow">Client Spotlights</div>
  <h2>In our clients' own words.</h2>
  <div class="scs">${spots.map(spotCard).join("")}</div>
</section>` : ""}
<section class="wrap">
  <div class="cta">
    <div><h2>Let's build your practice's next site.</h2><p>Start with a free audit of the site you have now.</p></div>
    <a class="btn" href="/audit">Get your free site audit</a>
  </div>
  <p class="note">Ratings and reviews read from each practice's Google listing on ${REVIEWS_READ}. Patient words are quoted exactly; an ellipsis marks a cut. Client Spotlight quotes are taken word for word from what each client told us.</p>
</section>
</main>

<div class="case" id="wkCase" hidden role="dialog" aria-modal="true" aria-labelledby="wkCaseName">
  <div class="ctop"><div class="wrap">
    <button class="ib close" type="button" data-case="close">← <span>All work</span></button>
    <span class="count" data-case="count"></span>
    <button class="ib" type="button" data-case="prev" aria-label="Previous client">‹ <span>Prev</span></button>
    <button class="ib" type="button" data-case="next" aria-label="Next client"><span>Next</span> ›</button>
  </div></div>
  <div data-case="body"></div>
</div>`;
