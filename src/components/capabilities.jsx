"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { skillDomains } from "@/lib/portfolio-data";

export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState("all");
  const reduceMotion = useReducedMotion();

  const visibleDomains =
    activeId === "all"
      ? skillDomains
      : skillDomains.filter((d) => d.id === activeId);

  return (
    <section
      id="capabilities"
      className="py-20 lg:py-28 bg-canvas border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-4">
            Technical Stack
          </h2>
          <p className="text-base text-ink-dim leading-relaxed max-w-[65ch]">
            Production tooling across agentic AI evaluation, hybrid vector and
            SQL retrieval, distributed APIs, and private cloud infrastructure.
          </p>
        </div>

        {/* Interactive domain filter */}
        <div
          role="tablist"
          aria-label="Filter technical capabilities"
          className="flex flex-wrap gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeId === "all"}
            onClick={() => setActiveId("all")}
            className={`tactile-press relative px-3.5 py-2 rounded-lg text-xs font-mono transition-colors ${
              activeId === "all"
                ? "bg-signal text-signal-fg font-semibold"
                : "bg-surface border border-line text-ink-dim hover:text-ink"
            }`}
          >
            All domains
          </button>

          {skillDomains.map((domain) => {
            const isSelected = activeId === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(domain.id)}
                className={`tactile-press relative px-3.5 py-2 rounded-lg text-xs font-mono transition-colors ${
                  isSelected
                    ? "bg-signal text-signal-fg font-semibold"
                    : "bg-surface border border-line text-ink-dim hover:text-ink"
                }`}
              >
                {domain.name}
              </button>
            );
          })}
        </div>

        <div
          className={`grid gap-5 ${
            visibleDomains.length === 1
              ? "grid-cols-1 max-w-2xl"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {visibleDomains.map((domain, idx) => (
            <motion.div
              key={domain.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="surface-panel p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <h3 className="text-lg font-semibold text-ink mb-1.5">
                  {domain.name}
                </h3>
                <p className="text-sm text-ink-dim leading-relaxed">
                  {domain.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {domain.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-md bg-surface-raised border border-line font-mono text-xs text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
