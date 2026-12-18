"use client";

import Link from "next/link";
import {
  GithubLogo,
  LinkedinLogo,
  XLogo,
  InstagramLogo,
  ArrowUp,
} from "@phosphor-icons/react";
import { profile } from "@/lib/portfolio-data";

const socialLinks = [
  { href: profile.links.github, label: "GitHub", Icon: GithubLogo },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedinLogo },
  { href: profile.links.twitter, label: "X / Twitter", Icon: XLogo },
  { href: profile.links.instagram, label: "Instagram", Icon: InstagramLogo },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-1.5">
          <p className="font-mono text-sm font-semibold text-ink">
            {profile.name}
          </p>
          <p className="text-sm text-ink-dim">
            AI Engineering Intern at Vegapay. Built with Next.js and Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-ink-dim">
          <Link href="/#experience" className="hover:text-ink transition-colors">
            Experience
          </Link>
          <Link href="/#projects" className="hover:text-ink transition-colors">
            Projects
          </Link>
          <Link href="/open-source" className="hover:text-ink transition-colors">
            Open Source Contributions
          </Link>
          <Link href="/achievements" className="hover:text-ink transition-colors">
            Achievements
          </Link>
          <Link href="/papers" className="hover:text-ink transition-colors">
            Papers
          </Link>
          <Link href="/#contact" className="hover:text-ink transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2.5">
          {socialLinks.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="tactile-press p-2.5 rounded-lg border border-line bg-surface text-ink-dim hover:text-signal hover:border-signal/40"
            >
              <Icon size={18} weight="regular" />
            </a>
          ))}

          <a
            href="#top"
            aria-label="Back to top"
            className="tactile-press p-2.5 rounded-lg border border-line bg-surface text-ink-dim hover:text-ink"
          >
            <ArrowUp size={18} weight="regular" />
          </a>
        </div>
      </div>
    </footer>
  );
}
