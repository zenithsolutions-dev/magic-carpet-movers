"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * Fades each page in. CSS on purpose: an animation library would put the page
 * in the server HTML at opacity 0, blank until all the JavaScript has loaded.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      className="rise-in min-h-[60vh]"
      style={{ "--rise": "8px", animationDuration: "0.4s" } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
