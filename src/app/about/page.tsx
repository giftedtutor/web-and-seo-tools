import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { tools } from "@/data/tools";

export const metadata = createMetadata({
  title: "About Us",
  description: `Learn about ${siteConfig.name} — free professional web and SEO tools built for marketers, developers, and website owners.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        About {siteConfig.name}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        {siteConfig.name} is a collection of free, professional-grade web and SEO
        utilities designed to help marketers, developers, and website owners optimize
        their online presence.
      </p>

      <div className="mt-10 space-y-8 text-slate-600">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">Our Mission</h2>
          <p className="mt-3 leading-relaxed">
            We believe powerful SEO tools should be accessible to everyone. Our mission
            is to provide high-quality, easy-to-use utilities that help you improve search
            rankings, fix technical issues, and create better web experiences — completely
            free of charge.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">What We Offer</h2>
          <p className="mt-3 leading-relaxed">
            We currently offer {tools.length} tools covering keyword research, meta tag
            generation, XML sitemaps, robots.txt, JSON-LD schema markup, Open Graph tags,
            website screenshots, broken link checking, domain age lookup, and more.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Why Choose Us</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>100% free — no signup or credit card required</li>
            <li>Privacy-focused — your data is not stored permanently</li>
            <li>Fast and responsive on all devices</li>
            <li>Built following Google SEO best practices</li>
            <li>Regularly updated with new tools and improvements</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Get in Touch</h2>
          <p className="mt-3 leading-relaxed">
            Have feedback or a tool request? We&apos;d love to hear from you at{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-medium text-indigo-600 hover:underline"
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
