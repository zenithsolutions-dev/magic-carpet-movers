"use client";

import * as React from "react";
import Script from "next/script";

// Cloudflare Turnstile is opt-in: the widget renders (and the script loads)
// only when a site key is configured, so the form works before provisioning.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type TurnstileApi = {
  render: (el: HTMLElement, options: { sitekey: string }) => string | undefined;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
const api = () => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

/**
 * The spam check for the form it sits in. It adds a hidden
 * `cf-turnstile-response` input that submits with the form.
 *
 * Rendered by hand: left to itself the script looks for widgets once, when it
 * loads, so a visitor who left the page and came back got a form with no
 * token, and the server refused it.
 */
export function Turnstile({
  rejected,
}: {
  /** The last rejected result. Each new one gets a fresh, single-use token. */
  rejected: object | null;
}) {
  const box = React.useRef<HTMLDivElement>(null);
  const widget = React.useRef<string | undefined>(undefined);

  const show = () => {
    if (SITE_KEY && box.current && !widget.current) {
      widget.current = api()?.render(box.current, { sitekey: SITE_KEY });
    }
  };

  React.useEffect(() => {
    show();
    return () => {
      if (widget.current) api()?.remove(widget.current);
      widget.current = undefined;
    };
  }, []);

  React.useEffect(() => {
    if (!rejected) return;
    if (widget.current) api()?.reset(widget.current);
    else show();
  }, [rejected]);

  if (!SITE_KEY) return null;
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="lazyOnload"
        onLoad={show}
      />
      <div ref={box} />
    </>
  );
}
