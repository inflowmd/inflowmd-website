import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How InflowMD collects, uses and protects information from this website, our free audit and our reporting tools.",
  alternates: { canonical: "https://www.inflowmd.com/privacy" },
};

const EFFECTIVE = "December 10, 2026";

const sections: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        InflowMD is a digital marketing agency for medical practices. This policy explains what
        information we collect through inflowmd.com, our free website audit and the reporting tools
        we use for our clients, and how we handle it.
      </p>
    ),
  },
  {
    heading: "Information you give us",
    body: (
      <ul>
        <li>Your email address, phone number and practice website when you request a free audit.</li>
        <li>Your name and contact details when you book a call through our scheduling page.</li>
        <li>Anything you write to us through the chat window, email or phone.</li>
      </ul>
    ),
  },
  {
    heading: "Information collected automatically",
    body: (
      <p>
        Like most websites, our hosting provider keeps basic technical logs such as IP address,
        browser type and the pages requested. The scheduling and chat tools on this site may set
        their own cookies to work properly.
      </p>
    ),
  },
  {
    heading: "How we use it",
    body: (
      <ul>
        <li>To send you the audit or information you asked for and to reply to you.</li>
        <li>To provide and report on the services our clients hire us for.</li>
        <li>To keep this website working and secure.</li>
      </ul>
    ),
  },
  {
    heading: "Google account data",
    body: (
      <>
        <p>
          With permission from the account owner, our reporting tool (InflowMD Audit Tool) connects
          to Google services such as Google Ads, Google Analytics and Google Search Console with
          read access. We use that data only to prepare audits, reports and recommendations for that
          same account owner. We do not sell it, use it for advertising, or share it with anyone
          except as needed to provide that reporting.
        </p>
        <p>
          InflowMD&rsquo;s use and transfer of information received from Google APIs will adhere to
          the Google API Services User Data Policy, including the Limited Use requirements.
        </p>
        <p>
          You can remove our access at any time from your Google Account&rsquo;s third-party
          connections page, or by asking us.
        </p>
      </>
    ),
  },
  {
    heading: "Sharing",
    body: (
      <p>
        We do not sell personal information. We share it only with the service providers that help
        us run our business, such as website hosting, email delivery, scheduling and chat, and only
        so they can provide those services to us. We may also disclose information if the law
        requires it.
      </p>
    ),
  },
  {
    heading: "Keeping and protecting it",
    body: (
      <p>
        We keep information only as long as we need it for the purposes above or as the law
        requires, and we use reasonable safeguards to protect it. No method of sending or storing
        data online is completely secure.
      </p>
    ),
  },
  {
    heading: "Your choices",
    body: (
      <p>
        You can ask us to see, correct or delete the personal information we hold about you by
        contacting us below.
      </p>
    ),
  },
  {
    heading: "Children",
    body: <p>This website is meant for medical practices and is not directed to children under 13.</p>,
  },
  {
    heading: "Changes",
    body: (
      <p>
        If we update this policy, we will post the new version here with a new effective date.
      </p>
    ),
  },
  {
    heading: "Contact us",
    body: (
      <p>
        Email <a href="mailto:clayton@inflowmd.com">clayton@inflowmd.com</a> or call{" "}
        <a href="tel:+18005976912">(800) 597-6912</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-gray-500">Effective {EFFECTIVE}</p>
          <div className="mt-12 space-y-10">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-xl font-semibold text-gray-900">{s.heading}</h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-gray-600 [&_a]:text-blue-600 [&_a]:underline [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
