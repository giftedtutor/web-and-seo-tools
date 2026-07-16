import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { tools } from "@/data/tools";

export const metadata = createMetadata({
  title: "All Web & SEO Tools",
  description:
    "Browse our complete collection of free web and SEO tools including keyword research, meta tag generator, sitemap generator, robots.txt, schema markup, and more.",
  path: "/tools",
  keywords: ["free SEO tools list", "web utilities", "online SEO tools"],
});

const categories = ["SEO", "Web", "Content"] as const;

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          All Web & SEO Tools
        </h1>
        <p className="mt-3 text-lg text-slate-500">
          Free, professional-grade tools to help you optimize your website, improve
          search rankings, and streamline your workflow.
        </p>
      </div>

      {categories.map((category) => {
        const categoryTools = tools.filter((t) => t.category === category);
        if (categoryTools.length === 0) return null;

        return (
          <div key={category} className="mb-12">
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate-400">
              {category} Tools
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categoryTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:border-indigo-200 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 transition-colors group-hover:bg-indigo-100">
                      <Icon className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 group-hover:text-indigo-700">
                        {tool.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {tool.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
