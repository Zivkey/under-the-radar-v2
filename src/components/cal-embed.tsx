"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

const NAMESPACE = "utr-intro";

/** Inline cal.com booking calendar, styled to the black / grey / white brand. */
export function CalEmbed({ calLink }: { calLink: string }) {
  useEffect(() => {
    if (!calLink) return;
    getCalApi({ namespace: NAMESPACE }).then((cal) => {
      cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: {
          // Outline and column dividers one step darker than cal.com's default, the same grey for both.
          light: { "cal-brand": "#0e0e0e", "cal-border-booker": "#d1d1d6", "cal-border-subtle": "#d1d1d6" },
          dark: { "cal-brand": "#fafafa" },
        },
      });
    });
  }, [calLink]);

  if (!calLink) {
    return (
      <div className="grid min-h-[520px] place-items-center px-6 text-center">
        <p className="max-w-[360px] font-mono text-[12px] leading-[1.6] tracking-[0.04em] text-ash uppercase">
          Cal.com calendar goes here. Set NEXT_PUBLIC_CAL_LINK (e.g. your-name/intro-call) to show it.
        </p>
      </div>
    );
  }

  return (
    <Cal
      namespace={NAMESPACE}
      calLink={calLink}
      config={{ layout: "month_view", theme: "light" }}
      className="min-h-[620px] w-full overflow-auto"
    />
  );
}
