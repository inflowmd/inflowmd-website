// Client builds shown on /work. Ratings and reviews were read from each
// practice's Google listing on December 4, 2026; review text is verbatim
// (an ellipsis marks a cut). Screenshots live in /public/work.

export type Review = { q: string; n?: string; stars?: boolean };
export type Client = {
  id: string;
  name: string;
  place: string;
  kind: string;
  doc: string;
  domain: string;
  rating: string;
  count: number;
  /** tile background and text colour, taken from the client's own brand */
  c: string;
  t: string;
  wide?: boolean;
  /** short verbatim excerpt for the tile */
  pull?: string;
  built: string[];
  rev: Review[];
};

export const REVIEWS_READ = "December 4, 2026";

export const CLIENTS: Client[] = [
  {
    id: "veinity",
    name: "Vein-ity Vein Care Centers of Kansas",
    place: "Olathe, Kansas",
    kind: "Vein care",
    doc: "Dr. C. Allyson Walker",
    domain: "vein-ity.com",
    rating: "5.0",
    count: 50,
    c: "#141414",
    t: "#F1DFB8",
    built: [
      "Four-question vein self-assessment that keeps answers on the page",
      "Eight-step treatment journey told in photos",
      "Insurance wall with a one-tap benefits check",
      "Clinic hours that show open or closed right now",
      "Video hero with a pause control",
    ],
    rev: [
      {
        q: "I chose this office based on the glowing reviews, Dr Walker's impeccable background, the general vibe I got from looking at the website vs other vein treatment centers, and the fact that the office is focused on vein care and not a bunch of random cosmetic treatments. I'm sure I made the right choice.",
        n: "Tanya D.",
        stars: true,
      },
      {
        q: "I highly recommend Dr. Walker and Vein-ity. Dr. Walker, along with everyone who works here is kind, compassionate, knowledgeable and thorough. I had my first RFA procedure today. It was a painless experience.",
        n: "Maureen T.",
        stars: true,
      },
    ],
  },
  {
    id: "dsca",
    name: "Dermatology and Skin Care Associates",
    place: "Wellesley, Massachusetts",
    kind: "Dermatology",
    doc: "Medical, cosmetic, pediatric and surgical",
    domain: "dermandskincare.com",
    rating: "4.9",
    count: 444,
    c: "#5C1226",
    t: "#F6E3C9",
    wide: true,
    pull: "Great experience on what could have been a stressful visit",
    built: [
      "Hero that switches between four specialties",
      "Skin cancer photo guide with the ABCDE rule",
      "Before and after gallery of patient results",
      "Visit panel with live office hours",
      "Built-in accessibility tools",
    ],
    rev: [
      {
        q: "Dr Flavia Fedeles is awesome! I got an appointment right away - next day. She was comprehensive,, compassionate and really caring. I appreciated her attention to detail and fact checking too. Great experience on what could have been a stressful visit !",
        n: "Kristin B.",
        stars: true,
      },
      {
        q: "Always greeted by a professional and friendly staff. … Dr Villarroel, breaks the mold as a top flight medical professional. Cheerful, attentive and efficient.",
        n: "Anthony N.",
        stars: true,
      },
    ],
  },
  {
    id: "vs",
    name: "Vein Specialists",
    place: "Fort Myers & Bonita Springs, Florida",
    kind: "Vascular surgery",
    doc: "Dr. Joseph G. Magnant",
    domain: "weknowveins.com",
    rating: "4.9",
    count: 300,
    c: "#0E2436",
    t: "#DDF0C4",
    wide: true,
    pull: "examined me promptly and professionally",
    built: [
      "Tap-your-legs symptom picker that carries into the doctor’s screening",
      "Disease guide from first ache to open ulcer",
      "Filterable library of nine treatments",
      "33 surgeon-written case files with a before/after scan slider",
      "Maps and directions for both offices",
    ],
    rev: [{ q: "The staff at Vein Specialists examined me promptly and professionally." }],
  },
  {
    id: "cvc",
    name: "Comprehensive Vein Care",
    place: "Marion, Ohio",
    kind: "Vein care",
    doc: "Dr. Subhajit Datta",
    domain: "comprehensivevein.care",
    rating: "5.0",
    count: 12,
    c: "#0B4F63",
    t: "#D3F1FA",
    pull: "the best decision I have made for my vein health",
    built: [
      "Five-stage vein disease explainer with illustrations",
      "Three-question vein assessment",
      "Step-by-step patient path, consult to recovery",
      "Before and after results with patient story videos",
      "Call, Book and Directions bar on phones",
    ],
    rev: [{ q: "Going to Dr. Datta is the best decision I have made for my vein health." }],
  },
  {
    id: "mela",
    name: "MĒLA Medical Spa",
    place: "Pensacola, Pace & Gulf Breeze, Florida",
    kind: "Medical aesthetics",
    doc: "Three Florida locations",
    domain: "melamedspa.com",
    rating: "4.9",
    count: 297,
    c: "#ECE6DE",
    t: "#2A2420",
    pull: "such a beautiful design that was very warm & inviting",
    built: [
      "Editorial, magazine-style brand with a serif voice",
      "Three Florida locations under one menu",
      "Editorial and Education sections for content",
      "Book Now in the header on every page",
    ],
    rev: [
      {
        q: "I was greeted warmly & kindly the second I walked in by the nicest front desk staff. My provider, Stephanie, was so amazing-- she addressed all my concerns & answered all my (many) questions before customizing a plan for me. The facility was very clean and had such a beautiful design that was very warm & inviting. I truly enjoyed my experience so much & look forward to returning!",
        n: "Chelsea G.",
        stars: true,
      },
      {
        q: "From start to finish, every detail of the patient experience is thoughtfully curated, creating an atmosphere of exceptional care and professionalism. … Mela has truly set a new standard for aesthetic care, and I cannot recommend them highly enough.",
        n: "Jenna C.",
        stars: true,
      },
    ],
  },
  {
    id: "cvcs",
    name: "Center for Vein Care",
    place: "Columbus, Georgia",
    kind: "Vein care · Horizons Diagnostics",
    doc: "Dr. Robert A. Edwards",
    domain: "centerforveincareandsurgery.com",
    rating: "4.9",
    count: 96,
    c: "#DCEBF0",
    t: "#0E3B4E",
    pull: "an incredible job treating my varicose veins",
    built: [
      "Full-bleed coastal hero with the practice’s own line",
      "Vein Quiz one click away in the header",
      "IAC accreditation front and center",
      "Book Now and the phone number in every header",
    ],
    rev: [{ q: "Dr. Edwards did an incredible job treating my varicose veins." }],
  },
];

export const esc = (s: string | number) =>
  String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]!);

const lazy = (l?: boolean) => (l ? ' loading="lazy" decoding="async"' : "");

/** A browser-window frame holding a client's desktop screenshot. */
export const desk = (c: Client, cls: string, l?: boolean, open = true) =>
  `<span class="fr ${cls}"${open ? ` data-open="${c.id}" role="button" tabindex="0" aria-label="Open ${esc(c.name)}"` : ""}><span class="br"><span class="bar"><i></i><i></i><i></i><span>${esc(c.domain)}</span></span><img src="/work/${c.id}-d.webp" width="1280" height="809" alt="${esc(c.name)} homepage on desktop"${lazy(l)}></span></span>`;

/** A phone frame holding a client's mobile screenshot. */
export const phone = (c: Client, cls: string, l?: boolean, open = true) =>
  `<span class="fr ${cls}"${open ? ` data-open="${c.id}" role="button" tabindex="0" aria-label="Open ${esc(c.name)} on phone"` : ""}><span class="ph"><img src="/work/${c.id}-m.webp" width="485" height="980" alt="${esc(c.name)} homepage on a phone"${lazy(l)}></span></span>`;

export const duo = (c: Client, l?: boolean, open = true) => desk(c, "fd", l, open) + phone(c, "fp", l, open);

export const ARROW =
  '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
