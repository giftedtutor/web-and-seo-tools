import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AdPlacement } from "@/components/ads/AdPlacement";
import type { Tool } from "@/data/tools";

export function ToolPageLayout({
  tool,
  children,
}: {
  tool: Tool;
  children: React.ReactNode;
}) {
  const Icon = tool.icon;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <li>
            <Link href="/" className="hover:text-indigo-600">
              Home
            </Link>
          </li>
          <ChevronRight className="h-4 w-4" />
          <li>
            <Link href="/tools" className="hover:text-indigo-600">
              Tools
            </Link>
          </li>
          <ChevronRight className="h-4 w-4" />
          <li className="font-medium text-slate-900">{tool.name}</li>
        </ol>
      </nav>

      <div className="mb-8">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20">
            <Icon className="h-7 w-7 text-white" />
          </div>
          <div>
            <div className="mb-1 inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
              {tool.category}
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {tool.name}
            </h1>
            <p className="mt-2 max-w-2xl text-base text-slate-500">
              {tool.longDescription}
            </p>
          </div>
        </div>
      </div>

      <AdPlacement slot="horizontal" />

      {children}

      <AdPlacement slot="inArticle" />

      <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-slate-900">
          About the {tool.name} Tool
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600">
          {tool.longDescription} This free online tool is designed for website owners,
          SEO professionals, digital marketers, and developers who need fast, reliable
          results without installing software or creating an account.
        </p>
        <p className="mt-3 leading-relaxed text-slate-600">
          All processing happens securely — your data is not stored on our servers after
          your session ends. For best results, combine this tool with Google Search
          Console, Google Analytics, and other official SEO resources.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools"
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-indigo-600 shadow-sm ring-1 ring-slate-200 hover:bg-indigo-50"
          >
            Browse All Tools
          </Link>
          <Link
            href="/contact"
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm ring-1 ring-slate-200 hover:bg-slate-100"
          >
            Contact Support
          </Link>
        </div>
      </section>
    </div>
  );
}
