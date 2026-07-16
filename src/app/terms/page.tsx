import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = createMetadata({
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name}. Read our terms and conditions for using our free web and SEO tools.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: July 16, 2026</p>

      <div className="mt-8 space-y-6 text-slate-600">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Acceptance of Terms
          </h2>
          <p className="mt-3 leading-relaxed">
            By accessing and using {siteConfig.name}, you accept and agree to be bound
            by these Terms of Service. If you do not agree, please do not use our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Use of Services</h2>
          <p className="mt-3 leading-relaxed">
            Our tools are provided free of charge for personal and commercial use. You
            agree to use our services only for lawful purposes and in accordance with
            these terms. You may not use our tools to:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-6">
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe on the intellectual property rights of others</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Overload or disrupt our services through automated scraping</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Disclaimer</h2>
          <p className="mt-3 leading-relaxed">
            Our tools are provided &quot;as is&quot; without warranties of any kind. While
            we strive for accuracy, we do not guarantee that tool outputs are error-free
            or suitable for any particular purpose. Always verify critical SEO data with
            official sources like Google Search Console.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Limitation of Liability
          </h2>
          <p className="mt-3 leading-relaxed">
            {siteConfig.name} shall not be liable for any indirect, incidental, special,
            or consequential damages arising from your use of our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Advertising</h2>
          <p className="mt-3 leading-relaxed">
            This website displays advertisements through Google AdSense to support our
            free tools. By using this site, you acknowledge that third-party ads may
            be displayed and that ad content is provided by Google and its advertising
            partners, not by {siteConfig.name}.
          </p>
          <p className="mt-3 leading-relaxed">
            You agree not to click on ads fraudulently, encourage others to click ads,
            use automated tools to interact with ads, or take any action that violates
            Google AdSense program policies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">User Conduct</h2>
          <p className="mt-3 leading-relaxed">
            You agree to use our website in a manner consistent with all applicable
            laws and Google AdSense policies. Misuse of our tools or services may
            result in restricted access.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
          <p className="mt-3 leading-relaxed">
            For questions about these terms, contact us at{" "}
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
