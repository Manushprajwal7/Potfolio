"use client";

import { motion, useReducedMotion } from "framer-motion";
import { vegapayExperience } from "@/lib/portfolio-data";
import { ArchitectureFlow } from "@/components/architecture-flow";

export function ExperienceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-20 lg:py-28 bg-canvas border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-3">
            {vegapayExperience.company}
          </h2>
          <p className="font-mono text-sm text-signal mb-4">
            {vegapayExperience.role} / {vegapayExperience.period}
          </p>
          <p className="text-base text-ink-dim leading-relaxed max-w-[65ch]">
            {vegapayExperience.summary}
          </p>
        </div>

        {/* Telemetry Bento: asymmetric 2-column stage with interactive flow diagram + 4 metric tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-6 surface-panel overflow-hidden flex flex-col justify-between"
          >
            <ArchitectureFlow variant="engage-ai" />
            <div className="p-5 border-t border-line bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-mono text-sm font-semibold text-ink">
                  {vegapayExperience.platform} Platform
                </p>
                <p className="text-xs text-ink-dim">
                  {vegapayExperience.domain}
                </p>
              </div>
              <span className="font-mono text-xs text-ink-faint">
                Click stages to inspect
              </span>
            </div>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {vegapayExperience.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="surface-panel p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-3xl font-semibold tracking-tight text-signal mb-2">
                    {metric.value}
                  </p>
                  <h3 className="text-sm font-semibold text-ink mb-2">
                    {metric.label}
                  </h3>
                </div>
                <p className="text-xs text-ink-dim leading-relaxed">
                  {metric.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2x2 Architectural Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vegapayExperience.highlights.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="surface-panel p-6"
            >
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <h3 className="text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <span className="font-mono text-xs text-signal shrink-0">
                  {item.metric}
                </span>
              </div>
              <p className="text-sm text-ink-dim leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
