"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  TerminalWindow,
  Trophy,
  BookOpen,
  GraduationCap,
} from "@phosphor-icons/react";
import {
  profile,
  resumeHighlights,
  educationList,
} from "@/lib/portfolio-data";

export function RecognitionSection() {
  const reduceMotion = useReducedMotion();

  const hackathonHighlight = resumeHighlights[0];
  const kernelHighlight = resumeHighlights[1];
  const papersHighlight = resumeHighlights[2];
  const genAiHighlight = resumeHighlights[3];

  return (
    <section
      id="recognition"
      className="py-20 lg:py-28 bg-canvas border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-4">
            Open Source, Hackathons & Research
          </h2>
          <p className="text-base text-ink-dim leading-relaxed max-w-[65ch]">
            40+ Linux kernel patches in the file systems subsystem, 7 national
            and inter-collegiate hackathon wins, and 11 peer-reviewed papers.
          </p>
        </div>

        {/* Asymmetric 4-cell Bento Mosaic (exact cell count, mixed visual tiles) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-12">
          {/* Cell 1: 7X Hackathon Winner + Photo */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-5 surface-panel overflow-hidden flex flex-col justify-between"
          >
            <div className="relative aspect-[4/3] w-full bg-surface-raised border-b border-line">
              <Image
                src="/achivements/databricks-2.jpeg"
                alt="Databricks Hackathon winning team holding INR 50,000 winner cheque"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                style={{ objectPosition: "50% 42%" }}
                className="object-cover"
              />
            </div>

            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-signal">
                    <Trophy size={16} weight="regular" />
                    {hackathonHighlight.badge}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-ink mb-2">
                  {hackathonHighlight.title}
                </h3>
                <p className="text-sm text-ink-dim leading-relaxed mb-5">
                  {hackathonHighlight.summary}
                </p>
              </div>

              <Link
                href="/achievements"
                className="tactile-press inline-flex items-center gap-2 text-sm font-semibold text-signal hover:opacity-85 w-fit"
              >
                Explore all achievements
                <ArrowRight size={15} weight="bold" />
              </Link>
            </div>
          </motion.div>

          {/* Right cluster: 3 distinct bento cells */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Cell 2: 40+ Linux Kernel Contributions (full width of right cluster) */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: 0.05,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="sm:col-span-2 surface-panel p-6 sm:p-7 flex flex-col justify-between bg-surface-raised"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-signal">
                  <TerminalWindow size={16} weight="regular" />
                  Linux Kernel ({kernelHighlight.badge})
                </span>
                <span className="font-mono text-xs text-ink-faint">
                  C / Core Operating Systems
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-end">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-ink mb-2">
                    {kernelHighlight.title}
                  </h3>
                  <p className="text-sm text-ink-dim leading-relaxed max-w-[58ch]">
                    {kernelHighlight.summary}
                  </p>
                </div>

                <Link
                  href="/open-source"
                  className="tactile-press inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-line bg-surface text-xs font-semibold text-signal hover:border-signal/50 shrink-0 w-fit"
                >
                  View all kernel patches
                  <ArrowRight size={14} weight="bold" />
                </Link>
              </div>
            </motion.div>

            {/* Cell 3: 11X Research Publications */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: 0.1,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="surface-panel p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-signal">
                    <BookOpen size={16} weight="regular" />
                    {papersHighlight.badge}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-ink mb-2">
                  {papersHighlight.title}
                </h3>
                <p className="text-sm text-ink-dim leading-relaxed mb-5">
                  {papersHighlight.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/papers"
                  className="tactile-press inline-flex items-center gap-1.5 text-sm font-semibold text-signal hover:opacity-85"
                >
                  Read papers
                  <ArrowRight size={14} weight="bold" />
                </Link>
                <a
                  href={profile.links.ieee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-ink-dim hover:text-ink transition-colors"
                >
                  IEEE Xplore
                  <ArrowUpRight size={13} weight="bold" />
                </a>
              </div>
            </motion.div>

            {/* Cell 4: Google GenAI 3rd Runner-Up with stage photo */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: 0.15,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="surface-panel overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[16/9] w-full bg-surface-raised border-b border-line">
                <Image
                  src="/achivements/achievement-4.jpg"
                  alt="Google Cloud Gen AI Exchange Hackathon stage award"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="font-mono text-xs text-signal mb-1">
                  {genAiHighlight.badge}
                </p>
                <h3 className="text-base font-semibold text-ink mb-1.5">
                  {genAiHighlight.title}
                </h3>
                <p className="text-xs text-ink-dim leading-relaxed">
                  {genAiHighlight.summary}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Education Band */}
        <div className="surface-panel p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <GraduationCap size={20} weight="regular" className="text-signal" />
            <h3 className="text-lg font-semibold text-ink">Education</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationList.map((edu) => (
              <div
                key={edu.institution}
                className="p-5 rounded-lg bg-surface-raised border border-line flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h4 className="text-base font-semibold text-ink">
                      {edu.institution}
                    </h4>
                    <span className="font-mono text-xs text-ink-faint">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-ink-dim">{edu.degree}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-line text-xs">
                  <span className="font-mono font-semibold text-signal">
                    {edu.score}
                  </span>
                  <span className="text-ink-faint">{edu.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
