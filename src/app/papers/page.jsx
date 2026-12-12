"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FileText,
  ArrowLeft,
  ArrowUpRight,
  DownloadSimple,
} from "@phosphor-icons/react";
import { papers } from "@/lib/papers";
import { profile } from "@/lib/portfolio-data";

const topicGroups = [
  { id: "all", label: "All papers" },
  {
    id: "ai-cloud",
    label: "AI, Cloud & Security",
    match: ["Industrial AI", "Cloud Computing", "Cybersecurity", "Blockchain"],
  },
  {
    id: "healthcare",
    label: "Healthcare & Biosensors",
    match: ["Healthcare", "Healthcare AI", "Biosensors", "Photonics"],
  },
  {
    id: "hardware",
    label: "Digital & Verilog",
    match: ["Verilog HDL", "Reconfigurable Systems"],
  },
];

export default function PapersPage() {
  const [activeGroup, setActiveGroup] = useState("all");
  const reduceMotion = useReducedMotion();

  const filteredPapers =
    activeGroup === "all"
      ? papers
      : papers.filter((paper) => {
          const group = topicGroups.find((g) => g.id === activeGroup);
          return (
            group &&
            paper.topics.some((topic) => group.match.includes(topic))
          );
        });

  return (
    <div className="min-h-[100dvh] bg-canvas pt-24 pb-20">
      <section className="py-12 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-dim hover:text-signal transition-colors mb-8"
          >
            <ArrowLeft size={14} weight="bold" />
            Back to portfolio
          </Link>

          <div className="max-w-2xl mb-8">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink mb-4">
              Research Publications
            </h1>
            <p className="text-base text-ink-dim leading-relaxed max-w-[65ch]">
              Author of 11 research papers (9 IEEE conference papers and 2
              journal papers) across AI/ML diagnostics, distributed cloud
              systems, security, blockchain, and Verilog HDL design.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter research papers"
              className="flex flex-wrap gap-2"
            >
              {topicGroups.map((group) => {
                const isSelected = activeGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveGroup(group.id)}
                    className={`tactile-press px-3.5 py-2 rounded-lg font-mono text-xs transition-colors ${
                      isSelected
                        ? "bg-signal text-signal-fg font-semibold"
                        : "bg-surface border border-line text-ink-dim hover:text-ink"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            <a
              href={profile.links.ieee}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-line bg-surface text-xs font-semibold text-ink hover:border-signal/50 hover:text-signal"
            >
              IEEE Xplore Author Profile
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPapers.map((paper, index) => (
              <motion.article
                key={paper.title}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="surface-panel p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-line">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-signal">
                      <FileText size={16} weight="regular" />
                      <span>PDF Manuscript</span>
                    </div>
                    <span className="font-mono text-xs text-ink-faint">
                      {paper.venue}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-ink mb-3 leading-snug">
                    {paper.title}
                  </h2>

                  <p className="text-sm text-ink-dim leading-relaxed mb-5">
                    {paper.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {paper.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded-md bg-surface-raised border border-line font-mono text-[11px] text-ink-dim"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-line flex items-center gap-3">
                  <Link
                    href={paper.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-press flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-signal text-signal-fg text-xs font-semibold hover:opacity-90"
                  >
                    Read PDF
                    <ArrowUpRight size={14} weight="bold" />
                  </Link>

                  <a
                    href={paper.file}
                    download
                    aria-label={`Download ${paper.title}`}
                    className="tactile-press inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-line bg-surface-raised text-xs font-semibold text-ink hover:border-signal/50 hover:text-signal"
                  >
                    <DownloadSimple size={15} weight="regular" />
                    Download
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
