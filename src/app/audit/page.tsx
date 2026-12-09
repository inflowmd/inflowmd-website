import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BoothClient from "./BoothClient";
import "./audit-light.css";

// Same self-hosted faces as the homepage, so the page reads as part of it.
const geist = localFont({
  src: "../_home/fonts/Geist-latin.woff2",
  weight: "400 700",
  variable: "--font-geist",
  display: "swap",
});
const geistMono = localFont({
  src: "../_home/fonts/GeistMono-latin.woff2",
  weight: "400 500",
  variable: "--font-geist-mono",
  display: "swap",
});

/*
  The everyday audit page every "free audit" link on the site points to: one
  field where a visitor enters their own website. The conference build with
  the pre-filled attendee practices lives at /audit/conference.
*/

export const metadata: Metadata = {
  metadataBase: new URL("https://www.inflowmd.com"),
  title: "Free Website Audit",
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
  return (
    <>
      <Navbar />
      <div className={`audit-light ${geist.variable} ${geistMono.variable}`}>
        <BoothClient variant="open" practices={[]} attendees={[]} />
      </div>
      {/* Printing the report should give the report, not the site chrome. */}
      <div className="booth-no-print">
        <Footer />
      </div>
    </>
  );
}
