import { Mail, MessageSquare } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Card } from "@/components/ui/Card";

export const metadata = createMetadata({
  title: "Contact Us",
  description: `Contact ${siteConfig.name} for support, feedback, or business inquiries. Email us at ${siteConfig.contactEmail}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-3 text-lg text-slate-500">
          Have a question, suggestion, or need support? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50">
            <Mail className="h-7 w-7 text-indigo-600" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">Email Us</h2>
          <p className="mt-2 text-sm text-slate-500">
            For general inquiries, support, and feedback.
          </p>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            {siteConfig.contactEmail}
          </a>
        </Card>

        <Card className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50">
            <MessageSquare className="h-7 w-7 text-violet-600" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">Response Time</h2>
          <p className="mt-2 text-sm text-slate-500">
            We typically respond within 1–2 business days.
          </p>
        </Card>
      </div>

      <Card className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900">Send a Message</h2>
        <p className="mt-2 text-sm text-slate-500">
          Click the button below to open your email client with a pre-filled message.
        </p>
        <a
          href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(`${siteConfig.name} - Inquiry`)}&body=Hello,%0D%0A%0D%0A`}
          className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
        >
          <Mail className="h-4 w-4" />
          Send Email
        </a>
      </Card>
    </div>
  );
}
