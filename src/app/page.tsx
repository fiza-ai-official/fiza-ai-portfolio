"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Sparkles,
  X,
  Move,
} from "lucide-react";
import MagneticCursor from "@/components/MagneticCursor";
import {
  PROJECTS,
  CAPABILITIES,
  ProjectCaseStudy,
} from "@/data/portfolioData";

const NeuralCanvas = dynamic(() => import("@/components/NeuralCanvas"), {
  ssr: false,
});

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#0B1120]">
      <MagneticCursor />

      {/* ================= CLEAN EDITORIAL HEADER ================= */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1120] font-display text-sm font-bold text-[#38BDF8]">
              FS
            </span>
            <div>
              <p className="font-display text-base font-bold leading-none text-[#0B1120]">
                Fiza Shoaib
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                Senior AI & ML Engineer
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#work" className="transition hover:text-[#0284C7]">
              Selected Work
            </a>
            <a href="#aegisds" className="transition hover:text-[#0284C7]">
              AegisDS
            </a>
            <a href="#expertise" className="transition hover:text-[#0284C7]">
              Expertise
            </a>
            <a href="#contact" className="transition hover:text-[#0284C7]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/fizashoaib"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1120] transition hover:border-[#0284C7] sm:inline-block"
            >
              LinkedIn
            </a>
            <a
              href="mailto:fiza.ai.official@gmail.com"
              className="rounded-xl bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0284C7]"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      {/* ================= HERO: PORTRAIT + INTERACTIVE 3D FIELD ================= */}
      <section className="relative overflow-hidden bg-[#090E1A] text-white">
        {/* Interactive Three.js Background Layer */}
        <div className="absolute inset-0 opacity-65">
          <NeuralCanvas />
        </div>

        {/* Soft Gradient Vignette for Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090E1A] via-[#090E1A]/85 to-transparent"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:py-24">
          {/* Left Column: Human Bio & Direct Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1.5 font-mono text-xs text-[#38BDF8]">
              <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
              Senior AI Engineer at DigiHust
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              I build practical{" "}
              <span className="text-[#38BDF8]">RAG systems</span>,{" "}
              <span className="text-[#22D3EE]">ML platforms</span>, and AI
              automations.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Hi, I&apos;m <strong className="font-semibold text-white">Fiza Shoaib</strong>. I specialize in Python machine learning, retrieval-augmented generation, and multi-model workflows—turning messy data and repetitive operations into clean, reliable software.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setSelectedProject(PROJECTS[0])}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-[#06B6D4]"
              >
                Inspect AegisDS Case Study
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href="https://github.com/fiza-ai-official"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur transition hover:border-sky-400 hover:text-white"
              >
                GitHub (@fiza-ai-official)
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-800/90 pt-6 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                Pakistan • Available Globally
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                <Move className="h-3.5 w-3.5 text-[#22D3EE]" />
                Drag background to rotate 3D field
              </span>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div
              data-cursor="expand"
              className="group relative w-full max-w-[340px] rounded-3xl border border-slate-700/80 bg-slate-900/75 p-3 shadow-2xl backdrop-blur-md transition-transform duration-500 hover:-translate-y-1.5"
            >
              {/* Subtle Cyan Corner Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-0.5 -z-10 rounded-3xl bg-gradient-to-tr from-[#0284C7]/40 via-transparent to-[#22D3EE]/40 opacity-60 blur-md transition group-hover:opacity-100"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-800">
                {!imgError ? (
                  <img
                    src="/fiza.jpeg"
                    alt="Fiza Shoaib — Senior AI Engineer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-slate-800 to-[#090E1A] p-6 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 font-display text-2xl font-bold text-[#38BDF8]">
                      FS
                    </span>
                    <p className="mt-4 text-sm font-semibold text-white">
                      Fiza Shoaib
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">
                      Place photo at public/fiza.jpg
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between px-2 py-1">
                <div>
                  <p className="text-sm font-bold text-white">Fiza Shoaib</p>
                  <p className="text-xs text-slate-400">
                    Python ML • RAG • AI Automation
                  </p>
                </div>
                <span className="rounded-lg bg-sky-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#38BDF8]">
                  DigiHust
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= FLAGSHIP SPOTLIGHT: AEGISDS ================= */}
      <section id="aegisds" className="bg-subtle-dots border-b border-slate-200 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
            <div className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-8 lg:flex-row lg:items-end">
              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#0284C7]">
                  Flagship Platform
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0B1120] sm:text-4xl">
                  AegisDS — Autonomous Data Science Studio
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                  {PROJECTS[0].overview}
                </p>
              </div>

              <button
                onClick={() => setSelectedProject(PROJECTS[0])}
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#0B1120] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0284C7]"
              >
                Open Full Architecture
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PROJECTS[0].highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-100 bg-[#F7F9FC] p-5"
                >
                  <p className="font-mono text-xs uppercase text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-lg font-bold text-[#0B1120]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROJECTS[0].solution.map((point, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 p-4"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-[#0284C7]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE PROJECT GRID ================= */}
      <section id="work" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#0284C7]">
                Selected Systems
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0B1120] sm:text-4xl">
                Projects & Engineering Case Studies
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Click any project card to inspect its technical breakdown.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                onClick={() => setSelectedProject(project)}
                data-cursor="expand"
                className="group cursor-pointer rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7] hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sky-50 px-3 py-1 font-mono text-xs font-medium text-[#0284C7]">
                    {project.tag}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition group-hover:border-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[#0B1120] transition-colors group-hover:text-[#0284C7]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {project.tagline}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-[#F7F9FC] px-2.5 py-1 font-mono text-xs text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CAPABILITIES ================= */}
      <section id="expertise" className="border-t border-slate-200 bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#0284C7]">
            What I Do
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0B1120] sm:text-4xl">
            Core Engineering Focus
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="rounded-3xl border border-slate-200/90 bg-[#F7F9FC] p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1120] text-[#38BDF8]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#0B1120]">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {cap.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {cap.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT FOOTER ================= */}
      <section id="contact" className="bg-[#090E1A] py-20 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-8 rounded-3xl border border-slate-800 bg-slate-900/50 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Let&apos;s Build Together
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Have an AI or RAG project in mind?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Reach out directly via email or connect on LinkedIn to discuss
                machine learning systems, custom RAG assistants, or workflow
                automation.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:fiza.ai.official@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#06B6D4]"
              >
                <Mail className="h-4 w-4" />
                fiza.ai.official@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/fizashoaib"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#090E1A] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-sky-400"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} Fiza Shoaib</p>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/fiza-ai-official"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#38BDF8]"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/fizashoaib"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#38BDF8]"
              >
                LinkedIn
              </a>
              <a
                href="mailto:fiza.ai.official@gmail.com"
                className="hover:text-[#38BDF8]"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE PROJECT MODAL ================= */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-sky-50 px-3 py-1 font-mono text-xs font-medium text-[#0284C7]">
                    {selectedProject.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#0B1120]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {selectedProject.overview}
              </p>

              <div className="mt-6 rounded-2xl border border-slate-100 bg-[#F7F9FC] p-5">
                <p className="font-mono text-xs font-semibold uppercase text-slate-400">
                  The Challenge
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {selectedProject.problem}
                </p>
              </div>

              <div className="mt-6">
                <p className="font-mono text-xs font-semibold uppercase text-slate-400">
                  How It Was Built
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.solution.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#0284C7]" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1120] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0284C7]"
                >
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
