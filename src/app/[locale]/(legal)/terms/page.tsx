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

  const title = "Terms of Service - Melvin Jones Repol";
  const description = "The terms of service for melvinjonesrepol.com.";

  return {
    title,
    description,
    alternates: getAlternates("/terms", locale),
    openGraph: {
      title,
      description,
      url: "https://www.melvinjonesrepol.com/terms",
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

export default function Terms() {
  return (
    <>
      <Header
        title={
          <>
            Terms
            <br />
            <span className="homepage-accent">of</span>
            <br />
            service.
          </>
        }
        intro="The rules for using melvinjonesrepol.com."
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
              These Terms apply only to <strong>melvinjonesrepol.com</strong>,
              operated by Melvin Jones Repol. By using the site, you agree to
              them.
            </p>

            <div>
              <h2 className="text-2xl font-semibold">1. Acceptable Use</h2>
              <p className="mt-3">
                Use the site lawfully. Do not disrupt it, attempt unauthorized
                access, spread malware, or send spam or abusive, deceptive, or
                infringing material through its forms. We may restrict access if
                you break these Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">2. Content</h2>
              <p className="mt-3">
                The site&apos;s content and branding belong to Melvin Jones
                Repol or are used with permission, unless stated otherwise. Do
                not copy or republish them without permission, except as the law
                or an applicable license allows. If you send us feedback or
                other content, you allow us to use it to respond to you and
                improve the site.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">3. Third Parties</h2>
              <p className="mt-3">
                The site may link to or use third-party services, which have
                their own terms and policies. We are not responsible for their
                content or practices, to the extent the law permits.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">
                4. Disclaimer and Liability
              </h2>
              <p className="mt-3">
                The site is provided “as is” and “as available,” without
                warranties. Its content is general information, not professional
                advice. To the extent the law permits, we are not liable for
                indirect, incidental, special, consequential, or punitive
                damages, or loss of data or profits, arising from your use of,
                or inability to use, the site. Nothing here limits rights or
                liability that cannot legally be limited.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">5. Governing Law</h2>
              <p className="mt-3">
                Philippine law governs these Terms, and Philippine courts handle
                disputes, except where mandatory law gives you other rights.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">6. Changes and Contact</h2>
              <p className="mt-3">
                We may update these Terms and will revise the date above. For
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
