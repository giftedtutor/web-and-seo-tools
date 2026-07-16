import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Search,
} from "lucide-react";
import { LazyAdPlacement } from "@/components/layout/ClientDeferred";
import { getFeaturedTools, tools } from "@/data/tools";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const featured = getFeaturedTools();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/80 via-white to-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/40 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
              <Sparkles className="h-4 w-4" />
              Free Professional SEO & Web Tools
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Boost Your SEO with{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Powerful Free Tools
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
              {siteConfig.description}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/tools"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 text-base font-medium text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700 hover:shadow-xl"
              >
                Explore All Tools
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/tools/keyword-research"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-8 text-base font-medium text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50"
              >
                <Search className="h-5 w-5" />
                Keyword Research
              </Link>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="sr-only">Why choose CS Web SEO Tools</h2>
            <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Instant Results",
                desc: "Generate meta tags, sitemaps, and schema markup in seconds.",
              },
              {
                icon: Shield,
                title: "Privacy First",
                desc: "Your data stays in your browser. No account required.",
              },
              {
                icon: Sparkles,
                title: "SEO Optimized",
                desc: "Built following Google best practices and guidelines.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50">
                  <feature.icon className="h-5 w-5 text-indigo-600" />
                </div>
                <p className="font-semibold text-slate-900">{feature.title}</p>
                <p className="mt-2 text-sm text-slate-500">{feature.desc}</p>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LazyAdPlacement slot="horizontal" />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Popular Tools
            </h2>
            <p className="mt-2 text-slate-500">
              Everything you need to optimize your website for search engines.
            </p>
          </div>
          <Link
            href="/tools"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View all {tools.length} tools
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-100/50"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-md shadow-indigo-500/20 transition-transform group-hover:scale-105">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-xs font-medium uppercase tracking-wider text-indigo-600">
                  {tool.category}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-slate-900 group-hover:text-indigo-700">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {tool.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Ready to improve your SEO?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-500">
            Start using our free tools today — no signup, no credit card, completely free.
          </p>
          <Link
            href="/tools"
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 text-base font-medium text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700"
          >
            Get Started Free
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
