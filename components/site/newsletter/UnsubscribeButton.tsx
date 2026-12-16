"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

/** A button, not a GET link: mail scanners open links, and must not unsubscribe anyone. */
export default function UnsubscribeButton({ token }: { token: string }) {
  const t = useTranslations("newsletter");
  const [state, setState] = useState<"idle" | "busy" | "done" | "failed">("idle");
  if (state === "done") return <p className="text-[16px] text-ink-body">{t("unsubscribed")}</p>;
  return (
    <div>
      <button
        type="button"
        disabled={state === "busy"}
        onClick={async () => {
          setState("busy");
          const response = await fetch(`/api/newsletter/${encodeURIComponent(token)}`, { method: "POST" }).catch(() => null);
          setState(response?.ok ? "done" : "failed");
        }}
        className="inline-flex rounded-full bg-green px-6 py-3 font-bold text-white hover:bg-green-dark disabled:opacity-60"
      >
        {t("unsubscribe")}
      </button>
      {state === "failed" ? <p className="mt-3 text-[14px] text-danger">{t("invalid")}</p> : null}
    </div>
  );
}
