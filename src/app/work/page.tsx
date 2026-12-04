import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkEngine from "./WorkEngine";
import { MARKUP } from "./markup";
import "./work.css";

// Same self-hosted fonts the homepage uses.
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
const instrument = localFont({
  src: [
    { path: "../_home/fonts/InstrumentSerif-latin.woff2", style: "normal", weight: "400" },
    { path: "../_home/fonts/InstrumentSerif-Italic-latin.woff2", style: "italic", weight: "400" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Websites InflowMD designed and built for vein, dermatology and aesthetics practices, each rated 4.9 or higher on Google, with what their patients say.",
  alternates: { canonical: "https://www.inflowmd.com/work" },
  openGraph: {
    title: "Our Work | InflowMD",
    description:
      "Six practice websites we designed and built, each for a practice rated 4.9 or higher on Google.",
    url: "https://www.inflowmd.com/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <div
        className={`iwork ${geist.variable} ${geistMono.variable} ${instrument.variable}`}
        dangerouslySetInnerHTML={{ __html: MARKUP }}
      />
      <WorkEngine />
      <Footer />
    </>
  );
}
