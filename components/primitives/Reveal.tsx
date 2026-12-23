"use client";

import * as React from "react";
import { motion, type Variants } from "motion/react";
import { fadeUp, stagger } from "@/lib/utils/motion-presets";
import { cn } from "@/lib/utils/cn";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * motion's own hook is already true while hydrating. Returning a plain element
 * at that point does not match the server HTML, and React would leave the
 * server's opacity: 0 in place, so the section would never show. This one is
 * false for the hydration render and switches right after it.
 */
function useReducedMotion() {
  return React.useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCED_MOTION);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "ul" | "li" | "article" | "header";
  once?: boolean;
  variants?: Variants;
};

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  once = true,
  variants = fadeUp,
}: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  if (reduce) {
    const Plain = as as keyof React.JSX.IntrinsicElements;
    return React.createElement(Plain, { className }, children);
  }

  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}

export function StaggerGroup({
  children,
  className,
  gap = 0.08,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  as?: "div" | "ul" | "section";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  if (reduce) {
    const Plain = as as keyof React.JSX.IntrinsicElements;
    return React.createElement(Plain, { className }, children);
  }

  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger(gap)}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Tag = motion[as];
  return (
    <Tag className={cn(className)} variants={fadeUp}>
      {children}
    </Tag>
  );
}
