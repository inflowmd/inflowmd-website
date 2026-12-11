// Client Spotlights: what clients said to us about the work, shown on /work
// (with a screenshot of the site) and on the homepage (quote only). A quote
// with approved: false shows on preview deployments only, never on
// production, until the client agrees to have it published.
export type Spot = {
  slug: string;
  name: string;
  practice: string;
  quote: string;
  // Shorter, unaltered cut of the quote for the homepage card, if the full one is too long there.
  excerpt?: string;
  head?: string;
  initials: string;
  shot: string;
  url: string;
  label: string;
  approved: boolean;
};

export const SPOTS: Spot[] = [
  { slug: "carter", name: "Dr. Sarah Carter", practice: "iAesthetic Med Spa · Erie, PA", quote: "Working with InflowMD is easily one of the best decisions I've made in growing my business.", head: "/work/spot-carter.webp", initials: "SC", shot: "/work/spot-iaesthetic-next.webp", url: "https://iaesthetic.vercel.app/", label: "iaesthetic.vercel.app", approved: true },
  { slug: "edwards", name: "Robert Edwards, DO", practice: "Center for Vein Care · Columbus, GA", quote: "InflowMD has been vital to the growth and sustainability of my practice for the past five years. From creating my business website to patient accessibility, the platform has been very successful. I would highly recommend their services realizing many people search the internet for their needs!", excerpt: "InflowMD has been vital to the growth and sustainability of my practice for the past five years.", head: "/work/spot-edwards.webp", initials: "RE", shot: "/work/cvcs-d.webp", url: "https://centerforveincareandsurgery.com/", label: "centerforveincareandsurgery.com", approved: true },
  { slug: "mcbride", name: "Paul McBride", practice: "The Bluffs Med Spa & Massage · Bluffton, SC", quote: "InflowMD has been a key partner in the growth of The Bluffs Med Spa & Massage. From improving our website and online visibility to helping us successfully launch our web presence for AIM Training Academy and AIM Mobile Med Spa, they have played a key role in expanding our brands. They understand how to position and market our services, execute quickly, and are always responsive. It’s been a great experience working with them.", excerpt: "InflowMD has been a key partner in the growth of The Bluffs Med Spa & Massage.", head: "/work/spot-mcbride.webp", initials: "PM", shot: "/work/spot-bluffs-home.webp", url: "https://thebluffs.com/", label: "thebluffs.com", approved: true },
  { slug: "perez", name: "Brittany Perez, DNP", practice: "MĒLA Medical Spa · Pensacola, Pace & Gulf Breeze, FL", quote: "I’m very particular about the MĒLA brand, and one of the things I love most about working with Clayton is his ability to understand my vision and bring it to life. He is creative, efficient, incredibly responsive, and consistently delivers quality work. I especially appreciate that he takes the initiative to bring new ideas to the table rather than simply executing what I ask for. It’s refreshing to work with someone who genuinely cares about the work they produce and the success of your business.", excerpt: "I’m very particular about the MĒLA brand, and one of the things I love most about working with Clayton is his ability to understand my vision and bring it to life.", head: "/work/spot-perez.webp", initials: "BP", shot: "/work/mela-d.webp", url: "https://melamedspa.com/", label: "melamedspa.com", approved: true },
  { slug: "walker", name: "C. Allyson Walker, MS, MD", practice: "Vein-ity Vein Care Centers of Kansas · Olathe, KS", quote: "Moving our Vein-ity website to a modern platform with InflowMD made a real difference. Our new site loads quickly, works beautifully in English and Spanish, and is built to be found, whether patients search on Google or ask an AI assistant. The interactive vein self-check on our homepage gives patients an easy first step, and their team was thoughtful and attentive through every round of our review.", excerpt: "Moving our Vein-ity website to a modern platform with InflowMD made a real difference.", head: "/work/spot-walker.webp", initials: "AW", shot: "/work/veinity-d.webp", url: "https://vein-ity.com/", label: "vein-ity.com", approved: true },
];

export const shownSpots = () => SPOTS.filter((s) => s.approved || process.env.VERCEL_ENV !== "production");

// Four cards read better as a 2x2 grid than as three plus an orphan, and
// five read better as three over two (the last two cards share the row).
export const spotGridClass = (n: number) => (n % 3 === 0 ? "" : n % 2 === 0 ? " two" : n % 3 === 2 ? " five" : "");

export const escSpot = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
