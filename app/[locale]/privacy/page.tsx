import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "../../../lib/i18n";

const CONTACT = "hello@slashworkspace.com";

// The policy is English only, in every locale, so every locale points to /en/privacy.
export const metadata: Metadata = {
  title: "Privacy policy · /workspace",
  description: "What /workspace collects, why, and how to have it deleted.",
  alternates: { canonical: "/en/privacy" },
  openGraph: {
    title: "Privacy policy · /workspace",
    url: "https://slashworkspace.com/en/privacy",
    siteName: "/workspace",
    type: "website",
  },
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <main className="legal" lang="en">
      <div className="wrap legal-wrap">
        <a href={`/${locale}`} className="wm">
          <span className="slash">/</span>workspace
        </a>

        <h1 className="legal-title">Privacy policy</h1>
        <p className="legal-date">Effective 8 December 2026</p>

        <section>
          <h2>Who we are</h2>
          <p>
            Workspace (Slash-Workspace) runs slashworkspace.com and the Workspace
            WhatsApp pilot. For any question about this policy or your data, write to{" "}
            <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
          </p>
        </section>

        <section>
          <h2>The WhatsApp pilot</h2>
          <p>
            The pilot receives the messages that a listed phone number sends to the
            Workspace WhatsApp number. For each text message from a listed number, it
            stores the text, the author and the time in the shared memory of the team
            that number belongs to. Messages from numbers that are not listed are not
            stored.
          </p>
          <p>
            We use these messages only to give that team its shared memory. We do not
            use them for advertising. We do not sell them or share them with third
            parties, except Meta, which provides the WhatsApp channel.
          </p>
        </section>

        <section>
          <h2>Deleting your data</h2>
          <p>
            To delete your WhatsApp messages, email{" "}
            <a href={`mailto:${CONTACT}`}>{CONTACT}</a> with the phone number you
            wrote from. We delete the messages and reply when it is done. To leave
            the waiting list, write to the same address.
          </p>
        </section>

        <section>
          <h2>This website</h2>
          <ul>
            <li>No analytics, no tracking and no advertising.</li>
            <li>
              One cookie, <code>NEXT_LOCALE</code>, set only when you pick a language, so
              the site remembers it.
            </li>
            <li>
              Fonts load from Google Fonts (fonts.googleapis.com and fonts.gstatic.com),
              so your browser contacts Google when a page opens.
            </li>
            <li>
              The waiting list form sends your email, team size, the tools you tick and
              the page language to a private list we keep. We use your email only to
              contact you about early access.
            </li>
            <li>
              The site is hosted on Vercel, which receives the standard request data,
              such as your IP address, to serve each page.
            </li>
          </ul>
        </section>

        <section>
          <h2>Changes</h2>
          <p>
            When this policy changes, we update this page and its effective date.
          </p>
        </section>
      </div>
    </main>
  );
}
