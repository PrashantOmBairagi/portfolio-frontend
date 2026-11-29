"use client";

import { useState } from "react";
import { Check, CopySimple } from "@phosphor-icons/react";

type CopyEmailProps = {
  email: string;
  className?: string;
};

export default function CopyEmail({ email, className }: CopyEmailProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button type="button" className={className} onClick={handleCopy}>
      {status === "copied" ? (
        <Check size={13} weight="bold" aria-hidden="true" />
      ) : (
        <CopySimple size={13} aria-hidden="true" />
      )}
      <span aria-live="polite">
        {status === "copied"
          ? "Copied"
          : status === "failed"
            ? "Copy failed"
            : "Copy email"}
      </span>
    </button>
  );
}
