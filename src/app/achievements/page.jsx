"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  X,
  CaretLeft,
  CaretRight,
  ArrowRight,
  ArrowUpRight,
  TerminalWindow,
  BookOpen,
} from "@phosphor-icons/react";
import {
  achievementGallery,
  profile,
} from "@/lib/portfolio-data";

export default function AchievementsPage() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");
  const reduceMotion = useReducedMotion();

  const categories = [
    "all",
    ...new Set(achievementGallery.map((a) => a.category)),
  ];

  const filteredAchievements =
    filter === "all"
      ? achievementGallery
      : achievementGallery.filter((a) => a.category === filter);

  const showPrev = useCallback(() => {
    setSelected((i) =>
      i === null ? null : i === 0 ? filteredAchievements.length - 1 : i - 1
    );
  }, [filteredAchievements.length]);

  const showNext = useCallback(() => {
    setSelected((i) =>
      i === null ? null : i === filteredAchievements.length - 1 ? 0 : i + 1
    );
  }, [filteredAchievements.length]);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected, showPrev, showNext]);

  return (
    <div className="min-h-[100dvh] bg-canvas pt-24 pb-20">
      {/* Header */}
      <section className="py-12 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-2xl mb-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-signal mb-4">
              Milestones & Awards
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink mb-4">
              Achievements
            </h1>
            <p className="text-base text-ink-dim leading-relaxed max-w-[65ch]">
              7x hackathon victories across national and inter-collegiate
              competitions, 40+ Linux kernel contributions, and 11 peer-reviewed
              research publications.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter achievements by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isSelected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setFilter(cat);
                    setSelected(null);
                  }}
                  className={`tactile-press px-3.5 py-2 rounded-lg font-mono text-xs transition-colors ${
                    isSelected
                      ? "bg-signal text-signal-fg font-semibold"
                      : "bg-surface border border-line text-ink-dim hover:text-ink"
                  }`}
                >
                  {cat === "all" ? "All" : cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid (2-col editorial cards with clean unobscured images) */}
      <section className="py-14 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAchievements.map((item, index) => (
              <motion.button
                key={item.title}
                type="button"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.04, 0.25),
                  ease: [0.23, 1, 0.32, 1],
                }}
                onClick={() => setSelected(index)}
                className="text-left surface-panel overflow-hidden hover:border-signal/50 transition-colors flex flex-col group"
              >
                <div className="relative aspect-[16/10] w-full bg-surface-raised border-b border-line overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={
                      item.objectPosition
                        ? { objectPosition: item.objectPosition }
                        : undefined
                    }
                    className={`${
                      item.fit === "contain"
                        ? "object-contain p-1"
                        : "object-cover"
                    } group-hover:scale-[1.02] transition-transform duration-300 ease-out-expo`}
                  />
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5 text-xs font-mono">
                      <span className="text-signal font-medium">{item.tag}</span>
                      <span className="text-ink-faint">{item.date}</span>
                    </div>

                    <h2 className="text-base font-semibold text-ink mb-1 leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs font-mono text-ink-faint mb-3">
                      {item.organization}
                    </p>
                    <p className="text-sm text-ink-dim leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <p className="font-mono text-[11px] text-ink-faint pt-3 border-t border-line">
                    {item.category}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Open Source & Research Summary Band */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="surface-panel p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-signal mb-3">
                <TerminalWindow size={16} weight="regular" />
                Open Source Systems
              </span>
              <h2 className="text-xl font-semibold text-ink mb-2">
                40+ Linux Kernel Contributions
              </h2>
              <p className="text-sm text-ink-dim leading-relaxed">
                Contributed patches to the Linux kernel file systems (fs)
                subsystem, improving core operating system components and
                reliability.
              </p>
            </div>
            <p className="font-mono text-xs text-ink-faint">
              Subsystem: linux/fs/
            </p>
          </div>

          <div className="surface-panel p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-signal mb-3">
                <BookOpen size={16} weight="regular" />
                Peer-Reviewed Publications
              </span>
              <h2 className="text-xl font-semibold text-ink mb-2">
                11X Research Publications
              </h2>
              <p className="text-sm text-ink-dim leading-relaxed">
                9 IEEE conference papers and 2 journal papers spanning AI/ML
                medical diagnostics, blockchain, distributed systems, secure
                computing, and Verilog HDL chip design.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/papers"
                className="tactile-press inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-signal text-signal-fg text-xs font-semibold hover:opacity-90"
              >
                Read papers archive
                <ArrowRight size={14} weight="bold" />
              </Link>
              <a
                href={profile.links.ieee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-dim hover:text-ink transition-colors"
              >
                IEEE Xplore
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected !== null && filteredAchievements[selected] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={filteredAchievements[selected].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-canvas/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="tactile-press fixed top-5 right-5 p-2.5 rounded-lg border border-line bg-surface text-ink hover:text-signal z-20"
            >
              <X size={20} weight="regular" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous achievement"
              className="tactile-press fixed left-4 sm:left-6 p-2.5 rounded-lg border border-line bg-surface text-ink hover:text-signal z-20"
            >
              <CaretLeft size={22} weight="bold" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next achievement"
              className="tactile-press fixed right-4 sm:right-6 p-2.5 rounded-lg border border-line bg-surface text-ink hover:text-signal z-20"
            >
              <CaretRight size={22} weight="bold" />
            </button>

            <motion.div
              key={selected}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full surface-panel overflow-hidden"
            >
              <div className="relative h-[58vh] w-full bg-surface-raised">
                <Image
                  src={filteredAchievements[selected].image}
                  alt={filteredAchievements[selected].title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="p-6 border-t border-line">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-mono">
                  <span className="text-signal">
                    {filteredAchievements[selected].organization}
                  </span>
                  <span className="text-ink-faint">
                    {filteredAchievements[selected].date}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-ink mb-2">
                  {filteredAchievements[selected].title}
                </h3>
                <p className="text-sm text-ink-dim leading-relaxed max-w-[70ch]">
                  {filteredAchievements[selected].description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
