"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  List,
  X,
  Sun,
  Moon,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { profile } from "@/lib/portfolio-data";

const navLinks = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#capabilities", label: "Skills" },
  { href: "/open-source", label: "Open Source Contributions" },
  { href: "/achievements", label: "Achievements" },
  { href: "/papers", label: "Papers" },
  { href: "/#contact", label: "Contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-ink hover:text-signal transition-colors whitespace-nowrap shrink-0"
        >
          manush.prajwal
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm text-ink-dim"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="tactile-press p-2 rounded-lg border border-line bg-surface text-ink-dim hover:text-ink hover:border-ink-faint/50"
          >
            {mounted && resolvedTheme === "light" ? (
              <Moon size={18} weight="regular" />
            ) : (
              <Sun size={18} weight="regular" />
            )}
          </button>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-signal text-signal-fg text-xs font-semibold tracking-tight hover:opacity-90 whitespace-nowrap"
          >
            Resume PDF
            <ArrowUpRight size={14} weight="bold" />
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="tactile-press p-2 rounded-lg border border-line bg-surface text-ink-dim"
          >
            {mounted && resolvedTheme === "light" ? (
              <Moon size={18} weight="regular" />
            ) : (
              <Sun size={18} weight="regular" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="tactile-press p-2 rounded-lg border border-line bg-surface text-ink"
          >
            {open ? <X size={20} weight="regular" /> : <List size={20} weight="regular" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden border-b border-line bg-canvas/95 backdrop-blur-md"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm text-ink-dim hover:text-ink hover:bg-surface transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="tactile-press mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-signal text-signal-fg text-sm font-semibold"
              >
                Resume PDF
                <ArrowUpRight size={15} weight="bold" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
