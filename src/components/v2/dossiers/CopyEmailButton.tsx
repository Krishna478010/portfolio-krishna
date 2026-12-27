"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address to clipboard"
        className="focus-on-cream inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[4px] border border-[#8e6f54]/45 bg-[#f7f1e6] px-4 py-2 text-sm font-medium text-oxblood-ink transition-colors hover:border-burgundy hover:text-burgundy active:scale-[0.98]"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-burgundy" aria-hidden="true" />
            <span>Email copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Copy email</span>
          </>
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
}
