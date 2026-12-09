import type { Metadata } from "next";
import type { AuditResult } from "@/types/audit";
import type { Attendee } from "@/lib/attendees";
import prewarmed from "../../../../data/prewarmed-audits.json";
import hpsPractices from "../../../../data/hps-practices.json";
import BoothClient from "../BoothClient";

/*
  CONFERENCE BUILD — kept for the next show. Same audit tool as /audit, plus
  the practice picker, the "browse all attending practices" grid and the
  pre-run results for every attendee (data/hps-practices.json and
  data/prewarmed-audits.json, from the HPS Vein Practice Growth Summit).
  Unlisted and noindex: nothing on the site links here. For the next
  conference, swap those two data files and point the booth QR code here.
*/

export const metadata: Metadata = {
  metadataBase: new URL("https://www.inflowmd.com"),
  title: "Conference Site Audit — InflowMD",
  description: "Conference booth website audit.",
  alternates: { canonical: "https://www.inflowmd.com/audit/conference" },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

interface PrewarmedFile {
  generatedAt: string | null;
  count: number;
  results: AuditResult[];
}

export default function ConferenceAuditPage() {
  const file = prewarmed as unknown as PrewarmedFile;
  const attendees = hpsPractices as unknown as Attendee[];
  // The full cached results are embedded so a picker selection renders with
  // no network round trip — conference wifi is exactly what we cannot rely on.
  return <BoothClient practices={file.results ?? []} attendees={attendees} />;
}
