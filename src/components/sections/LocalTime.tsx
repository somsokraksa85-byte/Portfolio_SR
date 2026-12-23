"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 5000);
  return () => clearInterval(id);
}

/** Current time in `zone`. Filled in by the browser, so the page stays static. */
export default function LocalTime({ zone }: { zone: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Date().toLocaleTimeString("en-US", {
        timeZone: zone,
        hour: "numeric",
        minute: "2-digit",
      }),
    () => "",
  );
  return <span className="tabular-nums">{time || "\u00a0"}</span>;
}
