import { notFound } from "next/navigation";
import { ToolPageLayout } from "@/components/tools/ToolPageLayout";
import { toolComponents } from "@/components/tools";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  createMetadata,
  createBreadcrumbJsonLd,
  createSoftwareApplicationJsonLd,
} from "@/lib/seo";
import { getToolBySlug, tools } from "@/data/tools";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  return createMetadata({
    title: tool.name,
    description: tool.longDescription,
    path: `/tools/${tool.slug}`,
    keywords: tool.keywords,
  });
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) notFound();

  const ToolComponent = toolComponents[slug];
  if (!ToolComponent) notFound();

  return (
    <>
      <JsonLd
        data={[
          createSoftwareApplicationJsonLd(tool),
          createBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
            { name: tool.name, path: `/tools/${tool.slug}` },
          ]),
        ]}
      />
      <ToolPageLayout tool={tool}>
        <ToolComponent />
      </ToolPageLayout>
    </>
  );
}
