"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "./Button";
import { copyToClipboard } from "@/lib/utils";

export function CopyButton({
  text,
  label = "Copy",
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className={className}
      disabled={!text}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-600" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          {label}
        </>
      )}
    </Button>
  );
}

export function CodeOutput({
  code,
  language = "html",
}: {
  code: string;
  language?: string;
}) {
  return (
    <div className="relative">
      <div className="absolute right-3 top-3 z-10">
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 pt-12 text-sm leading-relaxed text-slate-100">
        <code>{code || `// Your ${language} output will appear here...`}</code>
      </pre>
    </div>
  );
}
