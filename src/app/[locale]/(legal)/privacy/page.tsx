import { getAlternates } from "@/components/common/metadata/Alternatives";
import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/ui/Header";
import LegalFooter from "../components/LegalFooter";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const title = "Privacy Policy - Melvin Jones Repol";
  const description = "The privacy policy for melvinjonesrepol.com.";

  return {
    title,
    description,
    alternates: getAlternates("/privacy", locale),
    openGraph: {
      title,
      description,
      url: "https://www.melvinjonesrepol.com/privacy",
      siteName: "Melvin Jones Repol",
      images: [
        {
          url: "https://www.melvinjonesrepol.com/images/melvinjonesrepol.cover.png",
          width: 800,
          height: 600,
          alt: "Melvin Jones Repol",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        "https://www.melvinjonesrepol.com/images/melvinjonesrepol.cover.png",
      ],
      creator: "@mrepol742",
    },
  };
}

export default function Privacy() {
  return (
    <>
      <Header
        title={
          <>
            Privacy
            <br />
            <span className="homepage-accent">policy</span>
            <br />
            details.
          </>
        }
        intro="How melvinjonesrepol.com handles your information."
      />

      <section className="px-6 my-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="border border-stone-300 bg-stone-50 p-6 leading-7 shadow-[3px_3px_0_0_rgba(120,113,108,0.14)] md:p-10 dark:border-white/15 dark:bg-white/[0.03] dark:shadow-none space-y-8">
            <div>
              <p className="text-xs uppercase tracking-widest opacity-50 mb-1">
                Last Updated
              </p>
              <p className="text-sm font-medium">December 22, 2026</p>
            </div>

            <p>
              This policy applies only to <strong>melvinjonesrepol.com</strong>,
              operated by Melvin Jones Repol.
            </p>

            <div>
              <h2 className="text-2xl font-semibold">
                1. Information We Collect
              </h2>
              <ul className="list-disc list-inside ml-4 mt-3 space-y-1">
                <li>
                  <strong>Information you give us:</strong> your name, email
                  address, and message when you contact us, and your email
                  address when you subscribe to the newsletter.
                </li>
                <li>
                  <strong>Information collected automatically:</strong> IP
                  address, device and browser details, pages visited,
                  interactions, and searches.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">2. How We Use It</h2>
              <p className="mt-3">
                We use it to reply to you, send the newsletter, run and improve
                the site, and prevent spam and abuse.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">
                3. Third-Party Services and Cookies
              </h2>
              <p className="mt-3">
                We use third-party providers for hosting, email, analytics,
                search, security, and site widgets. These are enabled by default
                when you use the site and may use cookies or similar
                technologies. Providers may process data outside the Philippines
                under their own privacy terms. You can block or delete cookies
                in your browser settings. We do not sell or rent your personal
                data.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">
                4. Retention and Security
              </h2>
              <p className="mt-3">
                We keep data only as long as needed for the purposes above or as
                required by law. We use reasonable safeguards, but no system is
                completely secure.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">5. Your Rights</h2>
              <p className="mt-3">
                Subject to applicable law, you may ask to access, correct, or
                delete your data, object to its processing, or request a copy.
                You can unsubscribe from the newsletter at any time. Email{" "}
                <strong>support@melvinjonesrepol.com</strong> to make a request.
                You may also complain to the{" "}
                <a
                  href="https://privacy.gov.ph/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-orange-600 dark:text-orange-400"
                >
                  National Privacy Commission
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">6. Changes and Contact</h2>
              <p className="mt-3">
                We may update this policy and will revise the date above. For
                questions, use the{" "}
                <Link
                  href="/contact-me"
                  className="underline underline-offset-2 hover:opacity-70 transition-opacity"
                >
                  contact form
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
