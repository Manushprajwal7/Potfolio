"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CaretDown,
  CaretUp,
  Check,
  Copy,
  GitCommit,
  GitBranch,
  MagnifyingGlass,
  TerminalWindow,
  Link as LinkIcon,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import {
  openSourceSummary,
  kernelPatches,
  aggregatedKernelLinks,
} from "@/lib/open-source-data";

const statusStyles = {
  merged: "bg-signal/15 text-signal border-signal/35",
  reviewed: "bg-surface-raised text-ink border-line",
  feedback: "bg-surface-raised text-ink-dim border-line",
  sent: "bg-surface-raised text-ink-faint border-line",
};

export default function OpenSourceContributionsPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState(() => new Set(["pwm-lp3943-null-deref"]));
  const [copiedAll, setCopiedAll] = useState(false);
  const reduceMotion = useReducedMotion();

  const mergedCount = useMemo(
    () => kernelPatches.filter((p) => p.status === "merged").length,
    []
  );
  const stableCount = useMemo(
    () => kernelPatches.filter((p) => p.stableCommits && p.stableCommits.length > 0).length,
    []
  );
  const uniqueSubsystems = useMemo(
    () => new Set(kernelPatches.map((p) => p.subsystem)).size,
    []
  );

  const filterTabs = [
    { id: "all", label: `All (${kernelPatches.length})` },
    { id: "merged", label: `Applied / Merged (${mergedCount})` },
    {
      id: "reviewed",
      label: `Reviewed (${kernelPatches.filter((p) => p.status === "reviewed").length})`,
    },
    {
      id: "feedback",
      label: `Feedback (${kernelPatches.filter((p) => p.status === "feedback").length})`,
    },
    {
      id: "sent",
      label: `Pending (${kernelPatches.filter((p) => p.status === "sent").length})`,
    },
  ];

  const filteredPatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return kernelPatches.filter((patch) => {
      if (statusFilter !== "all" && patch.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        patch.title,
        patch.subsystem,
        patch.maintainer,
        patch.summary,
        patch.upstreamCommit || "",
        ...patch.files,
        ...(patch.reviewers || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [statusFilter, query]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllVisible = () => {
    setExpandedIds(new Set(filteredPatches.map((p) => p.id)));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  const copyAllLinks = async () => {
    try {
      const text = aggregatedKernelLinks
        .map((item) => `${item.label}: ${item.url}`)
        .join("\n");
      await navigator.clipboard.writeText(text);
      setCopiedAll(true);
      toast.success("Copied all verified kernel links to clipboard.");
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      toast.error("Unable to copy links.");
    }
  };

  return (
    <div className="min-h-[100dvh] bg-canvas pt-24 pb-20">
      {/* Header & Telemetry */}
      <section className="py-12 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-dim hover:text-signal transition-colors mb-8"
          >
            <ArrowLeft size={14} weight="bold" />
            Back to portfolio
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink mb-4">
                Open Source Contributions
              </h1>
              <p className="text-base text-ink-dim leading-relaxed max-w-[65ch]">
                Complete raw archive of Linux kernel patches submitted via git
                send-email, maintainer reviews, upstream commit hashes, and
                Linux stable-tree backports.
              </p>
            </div>

            <a
              href={openSourceSummary.loreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-signal text-signal-fg text-xs font-semibold hover:opacity-90 shrink-0 w-fit"
            >
              <TerminalWindow size={16} weight="bold" />
              Browse Lore Archive
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="surface-panel p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-signal">
                {mergedCount}
              </p>
              <p className="text-xs font-medium text-ink mt-1">
                Merged / Applied Upstream
              </p>
              <p className="text-[11px] text-ink-faint mt-1">
                vfs, netdev, rtc, leds, pwm, cgroup
              </p>
            </div>

            <div className="surface-panel p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-signal">
                {stableCount}
              </p>
              <p className="text-xs font-medium text-ink mt-1">
                Backported to -stable
              </p>
              <p className="text-[11px] text-ink-faint mt-1">
                Branches 5.10 through 7.3
              </p>
            </div>

            <div className="surface-panel p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-ink">
                {kernelPatches.length}
              </p>
              <p className="text-xs font-medium text-ink mt-1">
                Distinct Kernel Patches
              </p>
              <p className="text-[11px] text-ink-faint mt-1">
                {openSourceSummary.totalSubmissions} submissions,{" "}
                {openSourceSummary.totalReplies} replies
              </p>
            </div>

            <div className="surface-panel p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-ink">
                {uniqueSubsystems}
              </p>
              <p className="text-xs font-medium text-ink mt-1">
                Subsystems Touched
              </p>
              <p className="text-[11px] text-ink-faint mt-1">
                fs, net, pwm, leds, rtc, iio, clk, pm
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Controls */}
      <section className="py-8 border-b border-line bg-surface/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter kernel patches by status"
            className="flex flex-wrap gap-2"
          >
            {filterTabs.map((tab) => {
              const isSelected = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`tactile-press px-3.5 py-2 rounded-lg font-mono text-xs transition-colors ${
                    isSelected
                      ? "bg-signal text-signal-fg font-semibold"
                      : "bg-surface border border-line text-ink-dim hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-72">
              <MagnifyingGlass
                size={15}
                weight="regular"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search patches by file, subsystem, or commit hash"
                placeholder="Search file, subsystem, commit..."
                className="w-full pl-9 pr-3.5 py-2 rounded-lg bg-surface border border-line text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-signal/40 focus:border-signal"
              />
            </div>

            <button
              type="button"
              onClick={
                expandedIds.size === filteredPatches.length && filteredPatches.length > 0
                  ? collapseAll
                  : expandAllVisible
              }
              className="tactile-press px-3 py-2 rounded-lg border border-line bg-surface text-xs font-mono text-ink-dim hover:text-ink whitespace-nowrap"
            >
              {expandedIds.size === filteredPatches.length && filteredPatches.length > 0
                ? "Collapse all"
                : "Expand all raw details"}
            </button>
          </div>
        </div>
      </section>

      {/* Raw Patch Archive */}
      <section className="py-12 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          {filteredPatches.length === 0 ? (
            <div className="surface-panel p-10 text-center">
              <p className="font-mono text-sm text-ink-dim">
                No patches match the current filter.
              </p>
            </div>
          ) : (
            filteredPatches.map((patch, idx) => {
              const isExpanded = expandedIds.has(patch.id);
              return (
                <motion.article
                  key={patch.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.02, 0.16),
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="surface-panel overflow-hidden"
                >
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-md border font-mono text-[11px] font-medium ${
                            statusStyles[patch.status]
                          }`}
                        >
                          {patch.statusLabel}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-surface-raised border border-line font-mono text-[11px] text-ink-dim">
                          {patch.subsystem}
                        </span>
                        {patch.upstreamCommit && (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-faint">
                            <GitCommit size={14} weight="regular" />
                            {patch.upstreamCommit.slice(0, 12)}
                          </span>
                        )}
                      </div>

                      <span className="font-mono text-xs text-ink-faint">
                        Sent: {patch.dateSent}
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-semibold text-ink mb-2 leading-snug">
                      {patch.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-dim mb-3">
                      <span>{patch.files.join(", ")}</span>
                      <span className="text-ink-faint">{patch.diffstat}</span>
                    </div>

                    <p className="text-sm text-ink-dim leading-relaxed mb-4 max-w-[78ch]">
                      {patch.summary}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line">
                      <div className="flex flex-wrap items-center gap-2">
                        {patch.links.map((link) => (
                          <a
                            key={`${patch.id}-${link.url}-${link.label}`}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tactile-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-surface-raised font-mono text-xs text-ink hover:border-signal/50 hover:text-signal"
                          >
                            {link.label}
                            <ArrowUpRight size={13} weight="bold" />
                          </a>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpand(patch.id)}
                        aria-expanded={isExpanded}
                        className="tactile-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-surface text-xs font-mono text-ink-dim hover:text-ink"
                      >
                        {isExpanded ? "Hide raw details" : "View raw details"}
                        {isExpanded ? (
                          <CaretUp size={13} weight="bold" />
                        ) : (
                          <CaretDown size={13} weight="bold" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-line bg-surface-raised space-y-4 text-xs">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <p className="font-mono text-ink-faint uppercase tracking-wider text-[11px]">
                            Mail Headers & Trailers
                          </p>
                          <div className="p-3.5 rounded-lg bg-surface border border-line font-mono space-y-1.5 text-ink-dim break-words">
                            <p>
                              <span className="text-ink">Maintainer:</span>{" "}
                              {patch.maintainer}
                            </p>
                            <p>
                              <span className="text-ink">To:</span>{" "}
                              {patch.rawHeaders.to}
                            </p>
                            <p>
                              <span className="text-ink">Cc:</span>{" "}
                              {patch.rawHeaders.cc}
                            </p>
                            {patch.rawHeaders.fixes && (
                              <p>
                                <span className="text-ink">Fixes:</span>{" "}
                                {patch.rawHeaders.fixes}
                              </p>
                            )}
                            {patch.rawHeaders.reviewedBy && (
                              <p>
                                <span className="text-ink">Reviewed-by:</span>{" "}
                                {patch.rawHeaders.reviewedBy}
                              </p>
                            )}
                            {patch.rawHeaders.suggestedBy && (
                              <p>
                                <span className="text-ink">Suggested-by:</span>{" "}
                                {patch.rawHeaders.suggestedBy}
                              </p>
                            )}
                            {patch.rawHeaders.reportedBy && (
                              <p>
                                <span className="text-ink">Reported-by:</span>{" "}
                                {patch.rawHeaders.reportedBy}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="font-mono text-ink-faint uppercase tracking-wider text-[11px]">
                            Status, Revisions & Commits
                          </p>
                          <div className="p-3.5 rounded-lg bg-surface border border-line font-mono space-y-1.5 text-ink-dim break-words">
                            {patch.tree && (
                              <p className="flex items-start gap-1.5">
                                <GitBranch
                                  size={14}
                                  weight="regular"
                                  className="text-signal shrink-0 mt-0.5"
                                />
                                <span>
                                  <span className="text-ink">Tree:</span>{" "}
                                  {patch.tree}
                                </span>
                              </p>
                            )}
                            {patch.dateApplied && (
                              <p>
                                <span className="text-ink">Applied:</span>{" "}
                                {patch.dateApplied}
                              </p>
                            )}
                            {patch.upstreamCommit && (
                              <p>
                                <span className="text-ink">Upstream SHA:</span>{" "}
                                {patch.upstreamCommit}
                              </p>
                            )}
                            <p>
                              <span className="text-ink">Versions:</span>{" "}
                              {patch.rawHeaders.versions.join(" / ")}
                            </p>
                            <p>
                              <span className="text-ink">Outcome:</span>{" "}
                              {patch.maintainerNote}
                            </p>
                          </div>
                        </div>
                      </div>

                      {patch.stableCommits && patch.stableCommits.length > 0 && (
                        <div>
                          <p className="font-mono text-ink-faint uppercase tracking-wider text-[11px] mb-2">
                            Stable Tree Backport Commits
                          </p>
                          <div className="p-3.5 rounded-lg bg-surface border border-line font-mono text-ink-dim grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {patch.stableCommits.map((sc) => (
                              <p key={sc} className="truncate">
                                {sc}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </motion.article>
              );
            })
          )}
        </div>
      </section>

      {/* Aggregated Links Directory */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink mb-1">
                Aggregated Upstream & Patch Links
              </h2>
              <p className="text-sm text-ink-dim">
                Direct links extracted from maintainer confirmations, stable-queue
                notices, and Lore archives.
              </p>
            </div>

            <button
              type="button"
              onClick={copyAllLinks}
              className="tactile-press inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-line bg-surface text-xs font-mono text-ink hover:border-signal/50 hover:text-signal shrink-0 w-fit"
            >
              {copiedAll ? (
                <Check size={15} weight="bold" className="text-signal" />
              ) : (
                <Copy size={15} weight="regular" />
              )}
              {copiedAll ? "Copied all links" : "Copy all links"}
            </button>
          </div>

          <div className="surface-panel divide-y divide-line overflow-hidden">
            {aggregatedKernelLinks.map((item) => (
              <div
                key={`${item.url}-${item.label}`}
                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-surface-raised/60 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <LinkIcon
                    size={16}
                    weight="regular"
                    className="text-signal shrink-0 mt-0.5 sm:mt-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink">{item.label}</p>
                    <p className="font-mono text-xs text-ink-faint truncate">
                      {item.url}
                    </p>
                  </div>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex items-center gap-1.5 font-mono text-xs text-signal hover:opacity-80 shrink-0 w-fit"
                >
                  Open
                  <ArrowUpRight size={13} weight="bold" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
