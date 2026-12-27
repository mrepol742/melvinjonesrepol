import { pageMetadata } from "@/lib/metadata";
import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/ui/Header";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return pageMetadata({
    locale,
    path: "/terms",
    title: "Terms of Service - Melvin Jones Repol",
    description: "The terms of service for melvinjonesrepol.com.",
  });
}

export default function Terms() {
  return (
    <>
      <Header
        title="Terms of service"
        intro="The rules for using melvinjonesrepol.com."
      />

      <section className="page pb-24">
        <div className="max-w-3xl">
          <div className="space-y-10 text-lg leading-8">
            <div>
              <p className="text-sm text-stone-600 dark:text-stone-400">
                Last Updated
              </p>
              <p className="font-semibold">December 22, 2026</p>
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
