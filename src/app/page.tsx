"use client";

import { useEffect, useState, lazy, Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Stars } from "@react-three/drei";
import { motion, useReducedMotion, Variants } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { Navigation } from "@/components/layout/navigation";
import { repos, languageColors } from "@/data/repos";
import { certifications } from "@/data/certifications";
import { SkillsConstellation } from "@/components/skills-constellation";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { MagneticButton } from "@/components/ui/magnetic";
import { caseStudies } from "@/data/case-studies";
import { ProjectCard } from "@/components/project-card";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Lazy-load the 3D scene to keep initial payload light
const LazyHero3D = lazy(() =>
  import("@/components/three/hero-3d").then((m) => ({ default: m.Hero3D }))
);

const nameVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.4 },
  },
};

const letterVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

// Split a word into individually animated letters
function AnimatedWord({ word, delay = 0 }: { word: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      variants={reduced ? undefined : nameVariants}
      initial={reduced ? "visible" : "hidden"}
      animate="visible"
      transition={{ delay }}
      className="inline-block"
      aria-label={word}
    >
      {word.split("").map((letter, i) => (
        <motion.span
          key={i}
          variants={letterVariants}
          className="inline-block hero-name-letter"
          aria-hidden="true"
        >
          {letter}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Home() {
  const [threeReady, setThreeReady] = useState(false);
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setThreeReady(true), []);

  const designation = ["AI/ML Engineer", "Data Scientist", "Software Developer"];

  useEffect(() => {
    if (reduced) return;

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    // Hero cinematic entrance
    tl.from(".hero-name-letter", {
      y: 40,
      opacity: 0,
      stagger: 0.03,
      duration: 0.6,
      ease: "power3.out",
    })
      .from(
        ".hero-designation",
        {
          y: 24,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.4"
      )
      .from(
        ".hero-cta-group",
        {
          y: 24,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.2"
      );

    // About section reveal
    const aboutRefs = document.querySelectorAll(".section-reveal");
    if (aboutRefs.length) {
      tl.from(
        aboutRefs,
        {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: {
            trigger: "#about",
            start: "top 80%",
            once: true,
          },
        },
        0
      );
    }

    // Skills progressive reveal
    const skillsRefs = document.querySelectorAll(".skill-reveal");
    if (skillsRefs.length) {
      gsap.from(skillsRefs, {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        scrollTrigger: {
          trigger: "#skills",
          start: "top 75%",
          once: true,
        },
      });
    }

    // Project cards
    gsap.from(".project-card-reveal", {
      y: 24,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6,
      scrollTrigger: {
        trigger: "#projects",
        start: "top 80%",
        once: true,
      },
    });

    // Experience timeline
    gsap.from(".experience-item", {
      y: 20,
      opacity: 0,
      stagger: 0.2,
      duration: 0.6,
      scrollTrigger: {
        trigger: "#experience",
        start: "top 75%",
        once: true,
      },
    });

    // Contact CTA
    gsap.from(".contact-reveal", {
      y: 24,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: "#contact",
        start: "top 85%",
        once: true,
      },
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [reduced]);

  return (
    <div className="relative min-h-screen bg-background text-text overflow-x-hidden">
      <Navigation />
      <LenisProvider>

      {/* Hero Section */}
      <section id="top" className="relative h-screen min-h-[640px] w-full overflow-hidden">
        {/* Lazy-loaded 3D background */}
        {threeReady && !reduced && (
          <Suspense
            fallback={
              <div className="absolute inset-0 bg-gradient-to-br from-background via-surface to-background" />
            }
          >
            <Canvas
              camera={{ position: [0, 0, 6], fov: 50 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, powerPreference: "high-performance" }}
              className="absolute inset-0"
            >
              <color attach="background" args={["#080B14"]} />
              <LazyHero3D />
              <Stars radius={80} depth={40} count={3000} factor={4} fade speed={0.5} />
              <Environment preset="night" />
            </Canvas>
          </Suspense>
        )}

        {/* Atmospheric gradient glows */}
        <div className="absolute -top-1/4 right-0 w-[60vw] h-[60vw] rounded-full opacity-20 blur-[120px] pointer-events-none bg-[radial-gradient(circle,#8B5CF6_0%,transparent_70%)]" />
        <div className="absolute -bottom-1/4 left-0 w-[50vw] h-[50vw] rounded-full opacity-15 blur-[120px] pointer-events-none bg-[radial-gradient(circle,#5EEAD4_0%,transparent_70%)]" />

        {/* Text overlay */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-4">
          <motion.div
            variants={nameVariants}
            initial={reduced ? "visible" : "hidden"}
            animate="visible"
            className="text-center"
          >
            <h1
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-bold mb-4 tracking-tight"
            >
              <AnimatedWord word="SOHAN" />
              <span className="inline-block w-3 sm:w-6 md:w-8" />
              <AnimatedWord word="BASA" delay={0.3} />
            </h1>

            {/* Animated designation line */}
            <motion.div
              variants={fadeUp}
              initial={reduced ? "visible" : "hidden"}
              animate="visible"
              transition={{ delay: 1.2 }}
              className="hero-designation text-lg sm:text-xl md:text-2xl font-heading text-text-secondary mb-4"
            >
              {designation.map((d, i) => (
                <span key={d}>
                  <span className="text-accent">{d}</span>
                  {i < designation.length - 1 && (
                    <span className="text-text-muted mx-3">·</span>
                  )}
                </span>
              ))}
            </motion.div>

            {/* Subtle animated gradient divider */}
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="h-px w-48 mx-auto mb-10 bg-gradient-to-r from-transparent via-primary to-transparent"
            />

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial={reduced ? "visible" : "hidden"}
              animate="visible"
              transition={{ delay: 1.7 }}
              className="hero-cta-group flex flex-col sm:flex-row items-center gap-4 pointer-events-auto"
            >
              <MagneticButton
                href="#projects"
                reduced={!!reduced}
                className="group relative inline-flex items-center gap-3 px-8 py-4 overflow-hidden rounded-xl font-heading font-medium text-background transition-all duration-300 bg-gradient-to-r from-primary via-blue to-accent bg-[length:200%_100%] bg-left hover:bg-right shadow-lg shadow-primary/20"
              >
                <motion.span
                  initial={false}
                  animate={{ x: !!reduced ? 0 : 4 }}
                  whileHover={{ x: !!reduced ? 0 : 4 }}
                  className="transition-transform"
                >
                  <ArrowRight size={18} />
                </motion.span>
                View My Work
              </MagneticButton>

              <MagneticButton
                href="/resume.pdf"
                download
                reduced={!!reduced}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-heading font-medium text-text border border-border bg-surface/50 backdrop-blur-sm transition-colors duration-300 hover:border-accent/50 hover:bg-surface-secondary"
              >
                <motion.span
                  initial={false}
                  animate={{ rotate: !!reduced ? 0 : 12 }}
                  whileHover={{ rotate: !!reduced ? 0 : 12 }}
                  className="transition-transform"
                >
                  <Download size={18} />
                </motion.span>
                Download Resume
              </MagneticButton>

              <MagneticButton
                href="mailto:sohan.basa@gmail.com"
                reduced={!!reduced}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-heading font-medium text-text bg-surface/50 backdrop-blur-sm border border-transparent hover:border-primary/40 hover:bg-surface-secondary transition-colors duration-300"
              >
                <Mail size={18} />
                Contact Me
              </MagneticButton>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={fadeUp}
              initial={reduced ? "visible" : "hidden"}
              animate="visible"
              transition={{ delay: 2 }}
              className="flex items-center gap-4 mt-10 pointer-events-auto"
            >
              <motion.a
                href="https://github.com/BasaSohan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-3 bg-surface/50 backdrop-blur-sm rounded-xl border border-border hover:bg-surface-secondary hover:border-primary/40 transition-all duration-300"
                whileHover={reduced ? {} : { scale: 1.1, y: -2 }}
              >
                <GithubIcon size={22} className="text-text-secondary group-hover:text-text" />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/sohanbasa"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-3 bg-surface/50 backdrop-blur-sm rounded-xl border border-border hover:bg-surface-secondary hover:border-accent/40 transition-all duration-300"
                whileHover={reduced ? {} : { scale: 1.1, y: -2 }}
              >
                <LinkedinIcon size={22} className="text-text-secondary group-hover:text-text" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-20 px-4 bg-surface-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-reveal text-4xl font-heading font-bold mb-8 text-text">
            About <span className="text-primary">Me</span>
          </h2>
          <p className="section-reveal text-lg text-text-secondary mb-6">
            I'm Sohan Basa, a 3rd-year B.Tech Computer Science Engineering student at Keshav Memorial Institute of Technology, exploring the intersection of Data Analytics, AI/ML, and Software Development.
          </p>
          <p className="section-reveal text-text-secondary mb-6">
            I've worked as an AI Data Analyst Intern at InAmigos Foundation, Developer Intern at ABC SynergyTech LLP, and Full Stack Java Developer Intern at The Developers Arena. My projects include Spring Boot REST APIs with MVC architecture and ML models for ASD detection achieving 96% validation accuracy.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            <div>
              <h3 className="text-xl font-heading text-primary mb-4">Technical Skills</h3>
              <ul className="space-y-2 text-text-secondary">
                <li>• Python, Java, JavaScript, C, SQL</li>
                <li>• React, React Three Fiber, Three.js</li>
                <li>• Spring Boot, FastAPI</li>
                <li>• Machine Learning, Deep Learning, Computer Vision</li>
                <li>• Power BI, Tableau, Data Visualization</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-heading text-primary mb-4">Education</h3>
              <p className="text-text-secondary">B.Tech Computer Science & Engineering<br />
              Keshav Memorial Institute of Technology (2024-2028)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-reveal text-4xl font-heading font-bold mb-12 text-text text-center">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <div className="relative w-full skill-reveal">
            <h2 className="sr-only">Skill Constellation (3D Interactive)</h2>
            <SkillsConstellation />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen py-20 px-4 bg-surface-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-heading font-bold mb-4 text-text text-center">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-text-secondary text-center max-w-2xl mx-auto mb-16">
            Enterprise systems, distributed microservices, and deep learning architectures. Click any project for the complete engineering case study.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
              <ProjectCard key={study.id} study={study} reduced={!!reduced} className="project-card-reveal" />
            ))}
          </div>

          {/* All repositories */}
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-heading text-text">
                All Repositories <span className="text-text-muted text-lg">({repos.length})</span>
              </h3>
              <motion.a
                href="https://github.com/BasaSohan?tab=repositories"
                target="_blank" rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                View all on GitHub →
              </motion.a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map((repo) => (
                <motion.a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block bg-surface rounded-xl p-5 border border-border hover:border-primary/50 hover:bg-surface-secondary transition-colors duration-300"
                  whileHover={reduced ? {} : { y: -3 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-mono text-sm text-text truncate group-hover:text-primary transition-colors">
                      {repo.name}
                    </h4>
                    {repo.language && (
                      <span
                        className="shrink-0 ml-3 flex items-center gap-1.5 text-xs text-text-muted"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: languageColors[repo.language] }}
                        />
                        {repo.language}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-text-muted">
                    <span>Updated {repo.updated}</span>
                    {repo.stars > 0 && <span>★ {repo.stars}</span>}
                    {repo.forks > 0 && <span>⎇ {repo.forks}</span>}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-heading font-bold mb-12 text-text text-center">
            Experience <span className="text-primary"></span>
          </h2>
          <div className="space-y-12">
            <div className="experience-item">
              <h3 className="text-2xl font-heading text-primary mb-2">AI Data Analyst Intern</h3>
              <p className="text-text-secondary mb-3">InAmigos Foundation (IAF)</p>
              <p className="text-text-secondary text-sm">June 2026 – Present</p>
              <ul className="text-text-secondary text-sm space-y-1 ml-4 list-disc">
                <li>Data analysis and visualization for NGO projects</li>
                <li>Building predictive models using Python and ML libraries</li>
              </ul>
            </div>
            <div className="experience-item">
              <h3 className="text-2xl font-heading text-primary mb-2">Developer Intern</h3>
              <p className="text-text-secondary mb-3">ABC SynergyTech LLP</p>
              <p className="text-text-secondary text-sm">May 2026 – October 2026</p>
              <ul className="text-text-secondary text-sm space-y-1 ml-4 list-disc">
                <li>Full-stack development using React and Java Spring Boot</li>
                <li>Building REST APIs with CRUD operations and MVC architecture</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-heading text-primary mb-2">AI & Data Science Intern</h3>
              <p className="text-text-secondary mb-3">XYlofy AI</p>
              <p className="text-text-secondary text-sm">June 2026 – July 2026</p>
              <ul className="text-text-secondary text-sm space-y-1 ml-4 list-disc">
                <li>Machine learning model development and deployment</li>
                <li>Computer vision projects and deep learning applications</li>
              </ul>
            </div>
            <div className="experience-item">
              <h3 className="text-2xl font-heading text-primary mb-2">Full Stack Java Developer Intern</h3>
              <p className="text-text-secondary mb-3">The Developers Arena</p>
              <p className="text-text-secondary text-sm">February 2026 – May 2026</p>
              <ul className="text-text-secondary text-sm space-y-1 ml-4 list-disc">
                <li>Full-stack development with Java and JavaScript</li>
                <li>Building responsive web applications with MVC pattern</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4 bg-surface-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-heading font-bold mb-12 text-text text-center">
            Certifications <span className="text-primary">({certifications.length})</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <motion.div
                key={cert.name}
                className="bg-surface rounded-xl p-5 border border-border hover:border-primary/50 hover:bg-surface-secondary transition-colors duration-300"
                whileHover={reduced ? {} : { y: -3 }}
              >
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${cert.name} — view certificate`}
                  className="block font-heading text-sm text-text hover:text-primary transition-colors"
                >
                  {cert.name}
                </a>
                <div className="flex items-center justify-between text-xs text-text-muted mt-2">
                  <span>{cert.authority}</span>
                  {cert.post ? (
                    <a
                      href={cert.post}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn post about ${cert.name}`}
                      className="flex items-center gap-1 text-accent/80 hover:text-accent transition-colors"
                    >
                      <LinkedinIcon size={13} />
                      {cert.date || "Post"}
                    </a>
                  ) : (
                    cert.date && <span>{cert.date}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen py-20 px-4 bg-surface-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-heading font-bold mb-6 text-text contact-reveal">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-text-secondary mb-8 max-w-2xl mx-auto contact-reveal">
            I'm always open to discussing new opportunities, collaborations, or just having a conversation about technology.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 contact-reveal">
            <motion.a
              href="mailto:sohan.basa@gmail.com"
              className="p-6 bg-surface rounded-xl border border-border hover:border-primary transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <Mail size={32} className="mx-auto mb-4 text-primary" />
              <p className="font-heading text-text">Email</p>
              <p className="text-text-secondary text-sm">sohan.basa@gmail.com</p>
            </motion.a>

            <motion.a
              href="https://github.com/BasaSohan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-surface rounded-xl border border-border hover:border-primary transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <GithubIcon size={32} className="mx-auto mb-4 text-primary" />
              <p className="font-heading text-text">GitHub</p>
              <p className="text-text-secondary text-sm">@BasaSohan</p>
            </motion.a>

            <motion.a
              href="https://linkedin.com/in/sohanbasa"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-surface rounded-xl border border-border hover:border-primary transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <LinkedinIcon size={32} className="mx-auto mb-4 text-primary" />
              <p className="font-heading text-text">LinkedIn</p>
              <p className="text-text-secondary text-sm">/in/sohanbasa</p>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-text-secondary text-sm">
            © 2026 Sohan Basa. All rights reserved.
          </p>
          <div className="flex justify-center gap-6 mt-4">
            <motion.a
              href="https://github.com/BasaSohan"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
            >
              <GithubIcon className="text-text-secondary hover:text-primary transition-colors" size={20} />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/sohanbasa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
            >
              <LinkedinIcon className="text-text-secondary hover:text-primary transition-colors" size={20} />
            </motion.a>
          </div>
        </div>
      </footer>
    <CustomCursor />
    </LenisProvider>
    </div>
  );
}