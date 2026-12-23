"use client";

import * as React from "react";
import { Button } from "@/components/primitives/Button";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site-config";

/**
 * Full-bleed hero: real operational photography with a video slot ready.
 * Drop a file at /public/hero.mp4 (a short, muted, looping clip of the crew /
 * a truck) and it plays over the poster image once the page has loaded — no
 * code change.
 */
export function Hero() {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [from, setFrom] = React.useState("");
  const [to, setTo] = React.useState("");
  const [date, setDate] = React.useState("");

  function submitQuote(e: React.FormEvent) {
    e.preventDefault();
    // One-page flow: hand the values to the quote section and scroll to it.
    window.dispatchEvent(
      new CustomEvent("mcm:prefill", { detail: { from, to, date } }),
    );
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  }

  // The clip is over 2 MB, so it starts only once the page has loaded. Visitors
  // on data saver or reduced motion keep the photo.
  React.useEffect(() => {
    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (
      connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    // A browser may refuse to autoplay (e.g. low-power mode): the photo stays.
    const play = () => void videoRef.current?.play().catch(() => {});
    if (document.readyState === "complete") {
      play();
      return;
    }
    window.addEventListener("load", play, { once: true });
    return () => window.removeEventListener("load", play);
  }, []);

  return (
    <section className="relative isolate overflow-hidden -mt-16 md:-mt-20">
      {/* ── background media: video (if present) over poster photo ── */}
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        poster="/photos/hero-crew.webp"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* navy brand overlay for legible white text */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(105deg, rgba(6,15,39,0.92) 0%, rgba(12,26,62,0.82) 42%, rgba(12,26,62,0.45) 100%), linear-gradient(0deg, rgba(6,15,39,0.55) 0%, transparent 45%)",
        }}
      />
      {/* subtle speed-lines echo of the logo */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-speedlines opacity-40" />

      <Container>
        <div className="grid items-center gap-10 py-24 md:py-28 lg:grid-cols-12 lg:gap-8 lg:py-32">
          {/* ── copy ── */}
          <div className="lg:col-span-7 xl:col-span-7 text-cloud">
            <div className="rise-in flex items-center gap-2.5 md:gap-3 mb-5">
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="size-6 md:size-8 shrink-0 text-coral-soft"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 16.5h1.5l1.8-8h7.4l1.8 4.5H19v3.5h-1.5" />
                <circle cx="7" cy="18.5" r="1.7" />
                <circle cx="16" cy="18.5" r="1.7" />
              </svg>
              <span className="font-display text-lg sm:text-xl md:text-2xl font-extrabold uppercase tracking-wide leading-tight text-cloud text-balance">
                Ottawa &ndash; Gatineau{" "}
                <span className="text-coral-soft">to all Canada</span>
              </span>
            </div>

            <h1
              style={{ animationDelay: "0.08s", animationDuration: "0.7s" }}
              className="rise-in font-poster uppercase text-display leading-[0.9] text-balance"
            >
              Moving day,
              <br />
              <span className="text-coral-soft">made effortless.</span>
            </h1>

            <p
              style={{ animationDelay: "0.16s" }}
              className="rise-in mt-6 max-w-xl text-lg md:text-xl text-cloud/80 leading-relaxed text-pretty"
            >
              Local &amp; long-distance moving, packing, furniture assembly, and
              Canada-wide + international shipping. Licensed, insured, and careful
              with every box &mdash; we move it like it&rsquo;s magic.
            </p>

            <div
              style={{ animationDelay: "0.24s" }}
              className="rise-in mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Button href="#quote" variant="primary" size="lg">
                Get a free quote
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Button>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-pill border border-cloud/30 bg-cloud/5 px-8 text-lg font-medium text-cloud backdrop-blur transition-colors hover:bg-cloud/15"
              >
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M3 4c0 5 4 9 9 9l1-2.5-2.5-1L9.5 11C8 10.5 5.5 8 5 6.5l1.5-1L5.5 3 3 4z" strokeLinejoin="round" />
                </svg>
                {siteConfig.phone}
              </a>
            </div>

            <p
              style={{ animationDelay: "0.32s" }}
              className="rise-in mt-5 text-sm text-cloud/60"
            >
              Free, no-obligation estimate · Available 24/7 · Fully insured
            </p>
          </div>

          {/* ── inline quick-quote card ── */}
          <div
            style={{ animationDelay: "0.25s", animationDuration: "0.7s" }}
            className="rise-in lg:col-span-5 xl:col-span-5"
          >
            <form
              onSubmit={submitQuote}
              className="rounded-2xl bg-cloud/95 backdrop-blur-md p-6 md:p-7 shadow-lift border border-cloud/40"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="kicker text-coral">Instant estimate</span>
              </div>
              <h2 className="font-display text-2xl text-twilight mb-5">
                Where are you moving?
              </h2>

              <div className="flex flex-col gap-3">
                <QField label="Moving from" htmlFor="q-from">
                  <input
                    id="q-from"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="Current city or postal code"
                    className="w-full bg-transparent outline-none text-twilight placeholder:text-ink-muted/60"
                  />
                </QField>
                <QField label="Moving to" htmlFor="q-to">
                  <input
                    id="q-to"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="Destination city or postal code"
                    className="w-full bg-transparent outline-none text-twilight placeholder:text-ink-muted/60"
                  />
                </QField>
                <QField label="Ideal move date" htmlFor="q-date">
                  <input
                    id="q-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent outline-none text-twilight"
                  />
                </QField>
              </div>

              <Button variant="primary" size="lg" className="mt-5 w-full" type="submit">
                Get my free quote
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Button>
              <p className="mt-3 text-center text-xs text-ink-muted">
                Takes under a minute · We reply anytime, day or night
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

function QField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block rounded-lg border border-border bg-sand-soft/60 px-4 py-2.5 focus-within:border-coral focus-within:ring-2 focus-within:ring-coral/20 transition-colors"
    >
      <span className="block text-[0.7rem] uppercase tracking-[0.12em] text-ink-muted font-semibold">
        {label}
      </span>
      {children}
    </label>
  );
}
