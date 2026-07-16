import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}. Learn how we collect, use, and protect your data including cookies, Google AdSense advertising, GDPR, and CCPA rights.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: July 16, 2026</p>

      <div className="mt-8 space-y-6 text-slate-600">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">Introduction</h2>
          <p className="mt-3 leading-relaxed">
            Welcome to {siteConfig.name} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;).
            This Privacy Policy explains how we collect, use, disclose, and safeguard
            your information when you visit{" "}
            <a href={siteConfig.url} className="text-indigo-600 hover:underline">
              {siteConfig.url}
            </a>
            . By using our website, you agree to the collection and use of information
            in accordance with this policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Information We Collect
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>Usage Data:</strong> Pages visited, time spent, browser type,
              device information, IP address (anonymized where possible), and referring
              URLs collected via analytics tools.
            </li>
            <li>
              <strong>Cookies & Similar Technologies:</strong> Used for site
              functionality, analytics, and advertising. See our{" "}
              <a href="/cookies" className="text-indigo-600 hover:underline">
                Cookie Policy
              </a>
              .
            </li>
            <li>
              <strong>Tool Input:</strong> Data entered into our tools is processed in
              your browser or temporarily on our servers to provide results. We do not
              permanently store tool input data.
            </li>
            <li>
              <strong>Contact Information:</strong> If you email us, we collect your
              email address and message content to respond to your inquiry.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Google AdSense & Third-Party Advertising
          </h2>
          <p className="mt-3 leading-relaxed">
            We use <strong>Google AdSense</strong> to display advertisements on our
            website. This helps us provide free tools to our users.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Google and its advertising partners may use cookies (including the
              DoubleClick cookie) to serve ads based on your prior visits to this
              website or other websites on the Internet.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to
              serve personalized ads based on your visits to our site and/or other
              sites.
            </li>
            <li>
              We use Google Consent Mode to respect your cookie preferences before
              serving personalized advertisements.
            </li>
          </ul>
          <p className="mt-3 leading-relaxed">
            Learn how Google collects and uses data:{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              className="text-indigo-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              How Google uses information from sites that use their services
            </a>
          </p>
          <p className="mt-3 leading-relaxed">
            Opt out of personalized advertising:{" "}
            <a
              href="https://www.google.com/settings/ads"
              className="text-indigo-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>
            ,{" "}
            <a
              href="https://optout.aboutads.info/"
              className="text-indigo-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              aboutads.info
            </a>
            , or{" "}
            <a
              href="https://www.youronlinechoices.eu/"
              className="text-indigo-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Your Online Choices (EU)
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            How We Use Your Information
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Provide and maintain our free web and SEO tools</li>
            <li>Display relevant advertisements through Google AdSense</li>
            <li>Analyze site usage to improve our services</li>
            <li>Respond to your contact requests and support inquiries</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Legal Basis (GDPR)</h2>
          <p className="mt-3 leading-relaxed">
            If you are in the European Economic Area (EEA), we process your data based
            on: (1) your consent for advertising and analytics cookies, (2) legitimate
            interests in operating and improving our website, and (3) compliance with
            legal obligations.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Your Rights (GDPR)</h2>
          <p className="mt-3 leading-relaxed">
            If you are in the EEA, you have the right to access, rectify, erase,
            restrict processing, object to processing, and data portability. You also
            have the right to withdraw consent at any time and lodge a complaint with
            your local data protection authority.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            California Privacy Rights (CCPA/CPRA)
          </h2>
          <p className="mt-3 leading-relaxed">
            California residents may have the right to know what personal information
            is collected, request deletion, and opt out of the sale or sharing of
            personal information. We do not sell personal information. To exercise your
            rights, contact us at{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-indigo-600 hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Data Retention</h2>
          <p className="mt-3 leading-relaxed">
            We retain usage and analytics data only as long as necessary for the
            purposes described in this policy. Tool input data is not stored beyond
            the session needed to provide results.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Data Security</h2>
          <p className="mt-3 leading-relaxed">
            We implement appropriate technical and organizational measures to protect
            your information. However, no method of transmission over the Internet is
            100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Third-Party Links</h2>
          <p className="mt-3 leading-relaxed">
            Our website may contain links to third-party websites and services. We are
            not responsible for the privacy practices of these external sites.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Children&apos;s Privacy
          </h2>
          <p className="mt-3 leading-relaxed">
            Our services are not directed to individuals under the age of 13 (or 16 in
            the EEA). We do not knowingly collect personal information from children.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Changes to This Policy</h2>
          <p className="mt-3 leading-relaxed">
            We may update this Privacy Policy from time to time. Changes will be posted
            on this page with an updated revision date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Contact Us</h2>
          <p className="mt-3 leading-relaxed">
            For privacy-related questions or to exercise your rights, contact us at{" "}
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
