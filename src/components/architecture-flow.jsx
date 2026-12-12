"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  MagnifyingGlass,
  Cpu,
  ChartLineUp,
  Microphone,
  PhoneCall,
  PlugsConnected,
  LockKey,
  Storefront,
  GitBranch,
  Database,
  Pulse,
  ArrowRight,
  ArrowDown,
} from "@phosphor-icons/react";

const FLOW_CONFIGS = {
  "engage-ai": {
    label: "Engage AI Architecture",
    badge: "Private AWS VPC",
    steps: [
      {
        id: "guard",
        step: "01",
        title: "Query & Guardrail",
        metric: "10,000+ queries/mo",
        summary: "Prompt-injection filter (99.9%)",
        detail:
          "Bank employee queries pass automated prompt-injection neutralization (99.9%) before entering retrieval.",
        tags: ["Prompt Guard", "99.9% neutralized"],
        Icon: ShieldCheck,
      },
      {
        id: "retrieve",
        step: "02",
        title: "Hybrid Retrieval",
        metric: "1.000 Precision & Recall",
        summary: "Vector + Semantic + SQL",
        detail:
          "Combines dense vector embeddings, semantic search, and SQL querying across internal banking knowledge and ClickHouse.",
        tags: ["Embeddings", "SQL Retrieval", "ClickHouse"],
        Icon: MagnifyingGlass,
      },
      {
        id: "agent",
        step: "03",
        title: "AgentCore & Models",
        metric: "94% tool accuracy",
        summary: "Bedrock + Amazon Ergo",
        detail:
          "AWS AgentCore orchestrates autonomous workflows (cutting task time from 40 to 20 min) via AWS Bedrock and self-hosted Amazon Ergo.",
        tags: ["AWS Bedrock", "AWS AgentCore", "Amazon Ergo"],
        Icon: Cpu,
      },
      {
        id: "eval",
        step: "04",
        title: "Eval Gate & Output",
        metric: "P95 < 1.2s / -35% cost",
        summary: "LLM-as-a-Judge + Metabase",
        detail:
          "Enforces Recall@K >= 0.92, Precision@K >= 0.88, and Faithfulness >= 0.90 across 37 traced runs (1.10s P50), cutting hallucinations by 40%.",
        tags: ["-40% hallucinations", "1.10s P50", "Metabase"],
        Icon: ChartLineUp,
      },
    ],
  },
  "business-buddy": {
    label: "Business Buddy Pipeline",
    badge: "Voice-First Multi-Agent",
    steps: [
      {
        id: "voice",
        step: "01",
        title: "Multilingual Input",
        metric: "22 languages",
        summary: "Sarvam AI speech & text",
        detail:
          "Accepts voice or text in English, Hindi, Kannada, and 19 additional languages for retail operators on the floor.",
        tags: ["Sarvam AI", "22 Languages"],
        Icon: Microphone,
      },
      {
        id: "orchestrate",
        step: "02",
        title: "Agent & Cellular Call",
        metric: "P99 < 2.5s at 500+ sessions",
        summary: "Bolna cellular calling",
        detail:
          "Multi-agent orchestrator triggers Bolna autonomous cellular calls to suppliers for price negotiation (92% connect, P95 voice < 1.5s).",
        tags: ["Bolna Calling", "92% connect", "P95 < 1.5s"],
        Icon: PhoneCall,
      },
      {
        id: "mcp",
        step: "03",
        title: "MCP Tool Router",
        metric: "14 tools / 6 systems",
        summary: "Typed tool execution",
        detail:
          "Dispatches 14 typed MCP tools across 6 external business systems, scheduled agents, and Cashfree Payouts for advance payments.",
        tags: ["14 MCP Tools", "Cashfree Payouts"],
        Icon: PlugsConnected,
      },
      {
        id: "safety",
        step: "04",
        title: "Safety & Sandbox",
        metric: "99.9% accuracy (1,000+ runs)",
        summary: "Prepare -> Approve -> Execute",
        detail:
          "Financial guardrails gate payouts while a Daytona sandbox isolates code execution before committing real-world actions.",
        tags: ["Prepare -> Approve -> Execute", "Daytona Sandbox"],
        Icon: LockKey,
      },
    ],
  },
  "atlas-bill": {
    label: "Atlas Bill Architecture",
    badge: "Multi-Tenant Cloud + Native",
    steps: [
      {
        id: "pos",
        step: "01",
        title: "Storefront POS",
        metric: "26 supermarkets",
        summary: "Cloud & native clients",
        detail:
          "Live retail billing and inventory terminals across Karnataka and Tamil Nadu generating INR 104K in 47 days and INR 600K+/mo volume.",
        tags: ["26 Stores", "INR 600K+/mo"],
        Icon: Storefront,
      },
      {
        id: "api",
        step: "02",
        title: "Tenant API Layer",
        metric: "1,200+ req/min",
        summary: "P95 < 300ms / P99 < 600ms",
        detail:
          "Node.js REST endpoints authenticate store context and enforce row-level tenant boundaries on every billing and stock mutation.",
        tags: ["Node.js", "Row-Level Isolation"],
        Icon: GitBranch,
      },
      {
        id: "db",
        step: "03",
        title: "Multi-Tenant Postgres",
        metric: "P95 < 120ms / P99 < 250ms",
        summary: "Real-time inventory sync",
        detail:
          "Multi-tenant PostgreSQL schema handles concurrent invoices, ledger entries, and real-time stock sync under high checkout concurrency.",
        tags: ["PostgreSQL", "Inventory Sync"],
        Icon: Database,
      },
      {
        id: "obs",
        step: "04",
        title: "CloudWatch Ops",
        metric: "99.95% uptime",
        summary: "Dashboards & alerts",
        detail:
          "AWS CloudWatch dashboards and alerts monitor tail latency, query load, and tenant health over 3 months of live production.",
        tags: ["AWS CloudWatch", "99.95% Uptime"],
        Icon: Pulse,
      },
    ],
  },
};

export function ArchitectureFlow({ variant }) {
  const config = FLOW_CONFIGS[variant];
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  if (!config) return null;

  const activeStep = config.steps[activeIndex];

  return (
    <div className="bg-surface-raised flex flex-col justify-between">
      {/* Diagram Header */}
      <div className="px-5 py-3.5 border-b border-line bg-surface flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-semibold text-ink">
          {config.label}
        </span>
        <span className="font-mono text-[11px] text-signal">
          {config.badge}
        </span>
      </div>

      {/* Connected Node Pipeline */}
      <div className="p-5 sm:p-6">
        <div
          role="tablist"
          aria-label={`${config.label} stages`}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {config.steps.map((node, index) => {
            const Icon = node.Icon;
            const isSelected = activeIndex === index;
            const hasNext = index < config.steps.length - 1;

            return (
              <div key={node.id} className="relative flex flex-col">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={`tactile-press text-left p-4 rounded-lg border transition-colors flex flex-col justify-between gap-2.5 h-full ${
                    isSelected
                      ? "bg-surface border-signal ring-1 ring-signal/30"
                      : "bg-surface/70 border-line hover:border-ink-faint/60 hover:bg-surface"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <span
                        className={`p-1.5 rounded-md border ${
                          isSelected
                            ? "bg-signal/15 border-signal/40 text-signal"
                            : "bg-surface-raised border-line text-ink-dim"
                        }`}
                      >
                        <Icon size={15} weight="regular" />
                      </span>
                      <span className="font-mono text-[11px] text-ink-faint">
                        {node.step}
                      </span>
                    </div>

                    {hasNext && (
                      <span
                        aria-hidden="true"
                        className="text-ink-faint flex items-center"
                      >
                        <ArrowRight
                          size={13}
                          weight="bold"
                          className="hidden sm:block"
                        />
                        <ArrowDown
                          size={13}
                          weight="bold"
                          className="block sm:hidden"
                        />
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-ink leading-snug">
                      {node.title}
                    </p>
                    <p className="font-mono text-[11px] text-signal mt-0.5">
                      {node.summary}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Selected Stage Inspector */}
        <motion.div
          key={activeStep.id}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          role="tabpanel"
          className="mt-4 p-4 rounded-lg bg-surface border border-line"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
            <p className="font-mono text-xs font-semibold text-ink">
              Stage {activeStep.step}: {activeStep.title}
            </p>
            <span className="font-mono text-xs text-signal">
              {activeStep.metric}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-ink-dim leading-relaxed mb-3">
            {activeStep.detail}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {activeStep.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-surface-raised border border-line font-mono text-[11px] text-ink-dim"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
