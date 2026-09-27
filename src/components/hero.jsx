"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, ArrowRight, FileDown } from "lucide-react";
import { ConsoleField } from "@/components/ui/console-field";

const socialLinks = [
  { icon: Github, href: "https://github.com/Manushprajwal7", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/manush-prajwal-16a883294/",
    label: "LinkedIn",
  },
  {
    icon: Twitter,
    href: "https://twitter.com/_manushprajwal",
    label: "Twitter",
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden bg-[#0a0c0f] pt-28 pb-16"
    >
      <ConsoleField />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="eyebrow mb-6">$ whoami</p>

            <h1 className="font-mono font-semibold text-4xl sm:text-5xl lg:text-6xl text-ink leading-[1.08] mb-6">
              Manush Prajwal
              <span className="block text-ink-dim mt-2">
                builds backend systems
                <br />
                that hold under load.
              </span>
            </h1>

            <p className="text-lg text-ink-dim mb-10 leading-relaxed max-w-xl">
              I build scalable backend systems, cloud infrastructure, and
              AI-powered applications with Node.js, NestJS, PostgreSQL,
              Docker, and AWS. Founding Engineer of Atlas Bill, a
              multi-tenant retail ERP serving 26 stores. 7x hackathon winner
              and author of 11 research publications.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#projects"
                className="group px-6 py-3.5 bg-signal text-[#0a0c0f] font-semibold rounded-md hover:bg-signal/90 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                See the work
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="/MP_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 border border-line text-ink font-semibold rounded-md hover:border-signal/50 hover:text-signal transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <FileDown size={18} />
                Resume
              </a>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2.5 border border-line rounded-md text-ink-dim hover:text-signal hover:border-signal/40 transition-colors duration-200"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            <div className="panel overflow-hidden shadow-2xl shadow-black/40">
              <img
                src="/achivements/achievement-4.jpg"
                alt="On Stage — Gen AI Exchange Hackathon, Google Cloud × Hack2skill"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 border-t border-line bg-surface-raised">
                <p className="font-mono text-sm text-ink font-semibold">
                  On Stage — Gen AI Exchange Hackathon
                </p>
                <p className="text-xs text-signal mt-1">
                  Google Cloud × Hack2skill
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
