import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = createMetadata({
  title: "Cookie Policy",
  description: `Cookie Policy for ${siteConfig.name}. Learn about cookies we use, including Google AdSense advertising cookies and how to manage your preferences.`,
  path: "/cookies",
});

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Cookie Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: July 16, 2026</p>

      <div className="mt-8 space-y-6 text-slate-600">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">What Are Cookies?</h2>
          <p className="mt-3 leading-relaxed">
            Cookies are small text files placed on your device when you visit{" "}
            {siteConfig.name}. They help us provide a better experience, understand
            how our site is used, and display relevant advertisements.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Types of Cookies We Use</h2>
          <div className="mt-4 space-y-4">
            <div className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-slate-900">Essential Cookies</h3>
              <p className="mt-2 text-sm leading-relaxed">
                Required for basic site functionality, such as remembering your cookie
                consent preference. These cannot be disabled.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-slate-900">Advertising Cookies</h3>
              <p className="mt-2 text-sm leading-relaxed">
                Used by Google AdSense and its partners to serve ads, measure ad
                performance, and personalize advertising based on your browsing activity.
                Includes the DoubleClick cookie.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-slate-900">Analytics Cookies</h3>
              <p className="mt-2 text-sm leading-relaxed">
                Help us understand how visitors interact with our website so we can
                improve our tools and content.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Google AdSense Cookies</h2>
          <p className="mt-3 leading-relaxed">
            Third-party vendors, including Google, use cookies to serve ads based on a
            user&apos;s prior visits to our website or other websites. Google&apos;s use of
            advertising cookies enables it and its partners to serve ads to users based
            on their visit to our sites and/or other sites on the Internet.
          </p>
          <p className="mt-3 leading-relaxed">
            Learn more about how Google uses data at{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              className="text-indigo-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Partner Sites Policy
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Managing Cookies</h2>
          <p className="mt-3 leading-relaxed">You can control cookies in several ways:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Use our cookie banner to accept or decline non-essential cookies when you
              first visit the site.
            </li>
            <li>
              Adjust your browser settings to block or delete cookies.
            </li>
            <li>
              Opt out of personalized ads via{" "}
              <a
                href="https://www.google.com/settings/ads"
                className="text-indigo-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Ads Settings
              </a>
              .
            </li>
            <li>
              Visit{" "}
              <a
                href="https://optout.aboutads.info/"
                className="text-indigo-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                aboutads.info
              </a>{" "}
              to opt out of interest-based advertising from participating companies.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
          <p className="mt-3 leading-relaxed">
            Questions about our use of cookies? Email us at{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-indigo-600 hover:underline"
            >
              {siteConfig.contactEmail}
            </a>{" "}
            or read our{" "}
            <Link href="/privacy" className="text-indigo-600 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
