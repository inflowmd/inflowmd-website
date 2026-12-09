import type { Metadata } from "next";
import BoothClient from "./BoothClient";

/*
  The everyday audit page every "free audit" link on the site points to: one
  field where a visitor enters their own website. The conference build with
  the pre-filled attendee practices lives at /audit/conference.
*/

export const metadata: Metadata = {
  metadataBase: new URL("https://www.inflowmd.com"),
  title: "Free Website Audit — InflowMD",
  description:
    "Enter your practice's website for a free audit of speed, search visibility and AI readiness.",
  alternates: { canonical: "https://www.inflowmd.com/audit" },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function AuditPage() {
  return <BoothClient variant="open" practices={[]} attendees={[]} />;
}
