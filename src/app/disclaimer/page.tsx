import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = createMetadata({
  title: "Disclaimer",
  description: `Disclaimer and advertising disclosure for ${siteConfig.name}. Important information about our free SEO tools and third-party advertisements.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Disclaimer
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: July 16, 2026</p>

      <div className="mt-8 space-y-6 text-slate-600">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">General Disclaimer</h2>
          <p className="mt-3 leading-relaxed">
            The information and tools provided on {siteConfig.name} are for general
            informational purposes only. While we strive to keep our tools accurate and
            up to date, we make no warranties or representations about the completeness,
            accuracy, reliability, or suitability of any tool output.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Not Professional Advice</h2>
          <p className="mt-3 leading-relaxed">
            Content and tool results on this website do not constitute professional SEO,
            legal, or technical advice. Always verify critical SEO decisions with official
            sources such as Google Search Console, Google Analytics, and qualified
            professionals before implementing changes to your website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Advertising Disclosure
          </h2>
          <p className="mt-3 leading-relaxed">
            {siteConfig.name} displays advertisements through Google AdSense to support
            the free availability of our tools. Advertisements are clearly labeled as
            &quot;Advertisement&quot; on our pages. We are not responsible for the content,
            products, or services offered by third-party advertisers.
          </p>
          <p className="mt-3 leading-relaxed">
            Some links on this site may be affiliate or sponsored links. Any such
            relationships will be clearly disclosed where applicable.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Third-Party Services</h2>
          <p className="mt-3 leading-relaxed">
            Certain tools on our website interact with third-party services (such as
            WHOIS/RDAP lookups and screenshot services) to provide functionality. We do
            not control these third-party services and are not responsible for their
            availability, accuracy, or policies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Limitation of Liability</h2>
          <p className="mt-3 leading-relaxed">
            In no event shall {siteConfig.name} or its operators be liable for any loss
            or damage arising from the use of our website, tools, or reliance on any
            information provided herein.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
          <p className="mt-3 leading-relaxed">
            For questions about this disclaimer, contact us at{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-indigo-600 hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
