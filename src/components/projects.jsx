"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  GithubLogo,
  ArrowUpRight,
  CheckCircle,
} from "@phosphor-icons/react";
import {
  flagshipProjects,
  additionalProjects,
} from "@/lib/portfolio-data";
import { ArchitectureFlow } from "@/components/architecture-flow";

export function ProjectsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 bg-canvas border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-4">
            Selected Systems
          </h2>
          <p className="text-base text-ink-dim leading-relaxed max-w-[65ch]">
            Multi-agent voice operators, multi-tenant retail infrastructure, and
            production cloud tooling designed for reliability under real load.
          </p>
        </div>

        {/* Two flagship editorial case studies (alternating split, capped at 2) */}
        <div className="space-y-12 mb-16">
          {flagshipProjects.map((project, index) => {
            const mediaFirst = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="surface-panel overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-6 bg-surface-raised flex flex-col justify-between border-b lg:border-b-0 border-line ${
                    mediaFirst
                      ? "lg:order-1 lg:border-r"
                      : "lg:order-2 lg:border-l"
                  }`}
                >
                  <ArchitectureFlow variant={project.id} />

                  <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-line bg-surface">
                    {project.metrics.map((metric, mIdx) => (
                      <div
                        key={metric.label}
                        className={`p-4 ${
                          mIdx < project.metrics.length - 1
                            ? "border-b sm:border-b-0 sm:border-r border-line"
                            : ""
                        }`}
                      >
                        <p className="font-mono text-base font-semibold text-signal">
                          {metric.value}
                        </p>
                        <p className="text-xs text-ink-dim mt-0.5">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between ${
                    mediaFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-ink mb-1.5">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-signal mb-4">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-ink-dim leading-relaxed mb-6">
                      {project.summary}
                    </p>

                    <ul className="space-y-3 mb-6">
                      {project.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-ink-dim leading-relaxed"
                        >
                          <CheckCircle
                            size={16}
                            weight="regular"
                            className="text-signal shrink-0 mt-0.5"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-surface-raised border border-line font-mono text-xs text-ink-dim"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-line bg-surface-raised text-xs font-semibold text-ink hover:border-signal/50 hover:text-signal whitespace-nowrap"
                      >
                        <GithubLogo size={15} weight="regular" />
                        Source
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tactile-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-signal text-signal-fg text-xs font-semibold hover:opacity-90 whitespace-nowrap"
                        >
                          Live
                          <ArrowUpRight size={14} weight="bold" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Secondary Projects: 2-column architectural grid (distinct from 3-col slop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {additionalProjects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="surface-panel overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/9] w-full bg-surface-raised border-b border-line">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-1.5">
                    <h3 className="text-lg font-semibold text-ink">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-signal shrink-0">
                      {project.metric}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-ink-faint mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-ink-dim leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded-md bg-surface-raised border border-line font-mono text-[11px] text-ink-dim"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-surface-raised text-xs font-semibold text-ink hover:border-signal/50 hover:text-signal whitespace-nowrap"
                    >
                      <GithubLogo size={14} weight="regular" />
                      Code
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-signal text-signal-fg text-xs font-semibold hover:opacity-90 whitespace-nowrap"
                      >
                        Live
                        <ArrowUpRight size={14} weight="bold" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
