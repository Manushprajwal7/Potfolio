"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, EnvelopeSimple, FileText } from "@phosphor-icons/react";
import { profile } from "@/lib/portfolio-data";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="min-h-[100dvh] flex items-center pt-20 lg:pt-24 pb-16 bg-canvas border-b border-line"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-signal mb-5">
              {profile.role}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-ink mb-6">
              {profile.headline}
            </h1>

            <p className="text-base sm:text-lg text-ink-dim leading-relaxed max-w-[52ch] mb-8">
              {profile.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="tactile-press inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-signal text-signal-fg text-sm font-semibold hover:opacity-90 whitespace-nowrap"
              >
                Explore work
                <ArrowRight size={16} weight="bold" />
              </a>

              <a
                href="#contact"
                className="tactile-press inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-line bg-surface text-ink text-sm font-semibold hover:border-ink-faint/60 whitespace-nowrap"
              >
                <EnvelopeSimple size={16} weight="regular" />
                Contact
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-line bg-surface text-ink text-sm font-semibold hover:border-signal/50 hover:text-signal whitespace-nowrap"
              >
                <FileText size={16} weight="regular" />
                View resume
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="w-full"
          >
            <figure className="surface-panel overflow-hidden">
              <div className="relative aspect-[4/3] w-full bg-surface-raised">
                <Image
                  src="/achivements/tf2.jpeg"
                  alt="Manush Prajwal on stage winning 1st Place at TrueFoundry Hackathon 2026"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-line flex items-center justify-between gap-4 text-xs">
                <span className="font-medium text-ink">
                  1st Place, TrueFoundry Hackathon 2026
                </span>
                <span className="font-mono text-ink-faint">
                  INR 1,00,000 Grand Prize
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
