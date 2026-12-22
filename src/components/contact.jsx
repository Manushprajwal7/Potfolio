"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  EnvelopeSimple,
  Phone,
  MapPin,
  Copy,
  Check,
  PaperPlaneTilt,
  GithubLogo,
  LinkedinLogo,
  XLogo,
  DownloadSimple,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { profile } from "@/lib/portfolio-data";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const reduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        toast.success("Message sent. I will reply within 24 hours.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        const message = data.error || "Could not send message. Please try again.";
        setErrorMsg(message);
        toast.error(message);
      }
    } catch {
      const message = "Network error while sending message. Please try again.";
      setErrorMsg(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-4">
            Contact
          </h2>
          <p className="text-base text-ink-dim leading-relaxed max-w-[65ch]">
            Open to AI engineering roles, distributed systems architecture
            discussions, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left column: Direct contact channels */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="surface-panel p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-surface-raised border border-line text-signal shrink-0">
                    <EnvelopeSimple size={18} weight="regular" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-faint mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium text-ink hover:text-signal transition-colors break-all"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="tactile-press p-2 rounded-lg border border-line bg-surface-raised text-ink-dim hover:text-ink shrink-0"
                >
                  {copied ? (
                    <Check size={16} weight="bold" className="text-signal" />
                  ) : (
                    <Copy size={16} weight="regular" />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-surface-raised border border-line text-signal shrink-0">
                  <Phone size={18} weight="regular" />
                </div>
                <div>
                  <p className="font-mono text-xs text-ink-faint mb-1">Phone</p>
                  <a
                    href={profile.phoneHref}
                    className="text-sm font-medium text-ink hover:text-signal transition-colors"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-surface-raised border border-line text-signal shrink-0">
                  <MapPin size={18} weight="regular" />
                </div>
                <div>
                  <p className="font-mono text-xs text-ink-faint mb-1">
                    Location
                  </p>
                  <p className="text-sm font-medium text-ink">
                    {profile.location}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-line">
                <p className="font-mono text-xs text-ink-faint mb-3">
                  Profiles
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-press inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-line bg-surface-raised text-xs font-medium text-ink hover:border-signal/50 hover:text-signal"
                  >
                    <GithubLogo size={16} weight="regular" />
                    GitHub
                  </a>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-press inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-line bg-surface-raised text-xs font-medium text-ink hover:border-signal/50 hover:text-signal"
                  >
                    <LinkedinLogo size={16} weight="regular" />
                    LinkedIn
                  </a>
                  <a
                    href={profile.links.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-press inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-line bg-surface-raised text-xs font-medium text-ink hover:border-signal/50 hover:text-signal"
                  >
                    <XLogo size={16} weight="regular" />
                    Twitter
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-line">
                <a
                  href={profile.resumeUrl}
                  download="MP_Resume.pdf"
                  className="tactile-press w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-signal text-signal-fg text-xs font-semibold hover:opacity-90 whitespace-nowrap"
                >
                  <DownloadSimple size={16} weight="bold" />
                  Download resume
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column: Contact form */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="lg:col-span-7 surface-panel p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface-raised border border-line text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-signal/40 focus:border-signal transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-ink"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface-raised border border-line text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-signal/40 focus:border-signal transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-subject"
                  className="text-sm font-medium text-ink"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Role, project, or collaboration inquiry"
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-raised border border-line text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-signal/40 focus:border-signal transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share context, timeline, or details..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-raised border border-line text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-signal/40 focus:border-signal transition-colors resize-none"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-sm text-destructive font-medium">
                  {errorMsg}
                </p>
              )}

              {submitted && (
                <p
                  role="status"
                  className="text-sm text-signal font-medium flex items-center gap-2"
                >
                  <Check size={16} weight="bold" />
                  Message delivered. Thank you for reaching out.
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="tactile-press w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-signal text-signal-fg text-sm font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                <PaperPlaneTilt size={16} weight="bold" />
                {isSubmitting ? "Sending..." : "Send message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
