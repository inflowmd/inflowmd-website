// Homepage Client Spotlights: each client's photo and words, linking to that
// client's card on /work. The site screenshots live on /work only.
import { escSpot as esc, shownSpots, spotGridClass } from "../work/spots";

const card = (s: ReturnType<typeof shownSpots>[number]) => `<a class="cs-card" href="/work#spot-${s.slug}">
  <span class="cs-mark" aria-hidden="true">“</span>
  <blockquote>${esc(s.excerpt ?? s.quote)}</blockquote>
  <span class="cs-who">
    ${s.head ? `<img class="cs-av" src="${s.head}" alt="" width="64" height="64" loading="lazy" decoding="async">` : `<span class="cs-av cs-ini" aria-hidden="true">${esc(s.initials)}</span>`}
    <span class="cs-id"><span class="cs-nm">${esc(s.name)}</span><span class="cs-pr">${esc(s.practice)}</span></span>
  </span>
  <span class="cs-go">See the project <svg aria-hidden="true"><use href="#i-arrow"/></svg></span>
</a>`;

export function spotlightsSection(): string {
  const spots = shownSpots();
  if (!spots.length) return "";
  return `<section class="sec cs" id="client-spotlights" aria-labelledby="cs-title">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">Client Spotlights</div>
      <h2 id="cs-title">In our clients’ own words.</h2>
    </div>
    <div class="cs-grid${spotGridClass(spots.length)}">${spots.map(card).join("")}</div>
    <a class="btn btn-quiet cs-all" href="/work">See all our work <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
  </div>
</section>
`;
}
