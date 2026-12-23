"use client";

import dynamic from "next/dynamic";

/**
 * Next ships the root not-found page's client code with every route. Imported
 * directly, the illustration brought a second copy of the animation library to
 * every page; this way it is downloaded only when the 404 page is shown.
 */
export const LazyCarpetIllustration = dynamic(() =>
  import("./CarpetIllustration").then((m) => m.CarpetIllustration),
);
