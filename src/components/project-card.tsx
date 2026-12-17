"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Layers, Target, Settings, Zap, Trophy, ShieldAlert, CheckCircle2, ChevronRight } from "lucide-react";
import { CaseStudy } from "@/data/case-studies";
import { GithubIcon } from "@/components/brand-icons";

interface ProjectCardProps {
  study: CaseStudy;
  reduced: boolean;
  className?: string;
}

export function ProjectCard({ study, reduced, className }: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  return (
    <>
      <motion.div
        layoutId={`card-${study.id}`}
        onClick={() => setIsOpen(true)}
        className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-surface transition-all duration-500 hover:border-primary/40 ${className || ''}`}
        whileHover={reduced ? {} : { y: -8, scale: 1.01 }}
      >
        {/* Cover Visual */}
        <div className={`aspect-[16/9] w-full bg-gradient-to-br ${study.coverGradient} relative overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center opacity-40 mix-blend-overlay">
             <div className="h-32 w-32 rounded-full bg-white/20 blur-3xl animate-pulse" />
          </div>
          <div className="absolute bottom-4 left-6">
            <span className="rounded-full bg-primary/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur-md border border-primary/20">
              {study.tag}
            </span>
          </div>
        </div>

        <div className="p-8">
          <div className="mb-4 flex items-start justify-between">
            <h3 className="font-heading text-2xl font-bold text-text group-hover:text-primary transition-colors">
              {study.title}
            </h3>
            <ChevronRight className="text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" size={20} />
          </div>
          <p className="line-clamp-2 text-text-secondary text-sm leading-relaxed mb-6">
            {study.subtitle}
          </p>

          <div className="flex flex-wrap gap-2">
            {study.techStack[0].items.slice(0, 3).map(tech => (
              <span key={tech} className="text-[10px] font-mono text-text-muted border border-white/5 bg-white/5 px-2 py-1 rounded">
                {tech}
              </span>
            ))}
            {study.techStack[0].items.length > 3 && (
              <span className="text-[10px] font-mono text-text-muted px-1 py-1">+{study.techStack[0].items.length - 3}</span>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-background/90 backdrop-blur-xl"
            />

            <motion.div
              layoutId={`card-${study.id}`}
              className="relative z-10 h-full w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/10 bg-surface shadow-2xl no-scrollbar"
            >
              {/* Header / Cover */}
              <div className={`relative min-h-[40vh] w-full bg-gradient-to-br ${study.coverGradient} p-8 md:p-16 flex flex-col justify-end`}>
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute right-6 top-6 z-20 rounded-full bg-black/20 p-2 text-white/70 backdrop-blur-md transition-colors hover:bg-black/40 hover:text-white"
                >
                  <X size={24} />
                </button>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="max-w-3xl"
                >
                  <span className="inline-block rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-widest text-background mb-4">
                    {study.tag}
                  </span>
                  <h2 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight leading-tight">
                    {study.title}
                  </h2>
                  <p className="text-xl md:text-2xl text-white/80 font-heading font-light">
                    {study.subtitle}
                  </p>
                </motion.div>
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 p-8 md:p-16">

                {/* Main Content */}
                <div className="lg:col-span-8 space-y-16">

                  {/* Overview */}
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <Layers className="text-primary" size={24} />
                      <h4 className="font-heading text-xl font-bold uppercase tracking-widest text-text">Overview</h4>
                    </div>
                    <p className="text-lg text-text-secondary leading-relaxed">
                      {study.overview}
                    </p>
                  </section>

                  {/* Problem & Objective */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <section>
                      <div className="flex items-center gap-3 mb-6">
                        <ShieldAlert className="text-primary" size={24} />
                        <h4 className="font-heading text-lg font-bold uppercase tracking-widest text-text">The Problem</h4>
                      </div>
                      <p className="text-text-secondary leading-relaxed">
                        {study.problem}
                      </p>
                    </section>
                    <section>
                      <div className="flex items-center gap-3 mb-6">
                        <Target className="text-primary" size={24} />
                        <h4 className="font-heading text-lg font-bold uppercase tracking-widest text-text">Objectives</h4>
                      </div>
                      <ul className="space-y-4">
                        {study.objectives.map((obj, i) => (
                          <li key={i} className="flex items-start gap-3 text-text-secondary leading-relaxed">
                            <CheckCircle2 className="mt-1 shrink-0 text-accent" size={16} />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  {/* Architecture Visualization Placeholder */}
                  <section className="rounded-2xl border border-white/5 bg-white/5 p-8">
                     <div className="flex items-center gap-3 mb-8">
                        <Settings className="text-primary" size={24} />
                        <h4 className="font-heading text-lg font-bold uppercase tracking-widest text-text">Technical Architecture</h4>
                     </div>
                     <p className="text-text-secondary mb-8 leading-relaxed">
                        {study.architecture}
                     </p>
                     <div className="flex flex-col gap-4">
                        {study.workflow.map((step, i) => (
                          <div key={i} className="flex gap-6 items-center group">
                             <div className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center font-mono font-bold text-primary group-hover:bg-primary group-hover:text-background transition-colors duration-300">
                                {i+1}
                             </div>
                             <p className="text-sm text-text-secondary group-hover:text-text transition-colors">
                                {step}
                             </p>
                          </div>
                        ))}
                     </div>
                  </section>

                  {/* Challenges & Solutions */}
                  <section>
                    <div className="flex items-center gap-3 mb-8">
                      <Zap className="text-primary" size={24} />
                      <h4 className="font-heading text-xl font-bold uppercase tracking-widest text-text">Engineering Challenges</h4>
                    </div>
                    <div className="space-y-8">
                      {study.challenges.map((challenge, i) => (
                        <div key={i} className="border-l-2 border-primary/30 pl-6 space-y-2">
                           <h5 className="font-bold text-text-secondary">{challenge}</h5>
                           <p className="text-sm text-text-muted italic">Solution: {study.solutions[i]}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Results */}
                  <section>
                    <div className="flex items-center gap-3 mb-8">
                      <Trophy className="text-accent" size={24} />
                      <h4 className="font-heading text-xl font-bold uppercase tracking-widest text-text text-accent">Outcomes & Results</h4>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {study.results.map((res, i) => (
                        <div key={i} className="rounded-xl border border-accent/20 bg-accent/5 p-4 flex items-center gap-3">
                           <CheckCircle2 className="text-accent shrink-0" size={18} />
                           <span className="text-sm font-medium text-text-secondary leading-snug">{res}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                </div>

                {/* Sidebar */}
                <aside className="lg:col-span-4 space-y-12">

                   {/* Meta Data */}
                   <div className="rounded-2xl border border-white/5 bg-white/5 p-8 space-y-8">
                      <div>
                        <h5 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-4">Authority</h5>
                        <p className="text-text font-heading font-medium">{study.badge}</p>
                      </div>

                      <div className="space-y-6">
                        <h5 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-4">Stack</h5>
                        {study.techStack.map((stack, i) => (
                          <div key={i}>
                            <h6 className="text-xs font-bold text-primary mb-2">{stack.category}</h6>
                            <div className="flex flex-wrap gap-2">
                               {stack.items.map(tech => (
                                 <span key={tech} className="text-[10px] font-mono text-text-muted border border-white/10 px-2 py-0.5 rounded">
                                   {tech}
                                 </span>
                               ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 flex flex-col gap-3">
                         <a
                           href={study.githubUrl}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="flex items-center justify-center gap-3 rounded-xl bg-text py-3 text-sm font-bold text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
                         >
                           <GithubIcon size={18} />
                           View Source Code
                         </a>
                         {study.demoUrl && (
                           <a
                             href={study.demoUrl}
                             target="_blank"
                             rel="noopener noreferrer"
                             className="flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-transparent py-3 text-sm font-bold text-text transition-all hover:bg-white/5 active:scale-[0.98]"
                           >
                             <ExternalLink size={18} />
                             Live Prototype
                           </a>
                         )}
                      </div>
                   </div>

                   {/* Role */}
                   <div>
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-6">Key Contributions</h5>
                      <div className="space-y-4">
                        {study.role.map((item, i) => (
                          <p key={i} className="text-sm text-text-secondary leading-relaxed border-b border-white/5 pb-4 last:border-0">
                            {item}
                          </p>
                        ))}
                      </div>
                   </div>

                </aside>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
