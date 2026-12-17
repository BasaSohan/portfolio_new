# Cinematic Motion System Design Document

> **Intent:** Elevate portfolio browsing into a fluid, award-winning cinematic experience using Lenis smooth scrolling, GSAP ScrollTrigger for section choreography, and Framer Motion for micro-interactions, while strictly respecting accessibility (`prefers-reduced-motion`) and device performance.

## Goals
1. **Butter-smooth scroll:** Integrate `lenis` for inertia scrolling across the entire page.
2. **Choreographed entry and scroll reveals:** Hero cinematic stagger, About subtle parallax, Skills progressive reveals, Projects card scaling, Experience timeline drawing, Contact typography.
3. **Micro-interactions:** Magnetic button wrapper, custom smooth dot/ring cursor (desktop only), navigation scroll-progress indicator.
4. **Performance & Accessibility:** Automatic cleanup of GSAP timelines and ScrollTriggers, robust `prefers-reduced-motion` check bypassing GSAP/Lenis when active, no DOM layout thrashing.

## Non-Goals
- Changing existing content, case studies, certificates, repos, or the 3D constellation functionality.
- Rebuilding unrelated components (Navigation, Hero3D, SkillsConstellation, ProjectCard remain as structural foundations).

## Approaches Considered
- **A. Lenis + GSAP ScrollTrigger + Framer Motion hybrid (Chosen):** Leverages Lenis for smooth momentum, GSAP ScrollTrigger for scrub/pinned narrative sections, and Framer Motion for component state & hover physics.
- **B. Framer Motion only:** Simpler stack, but lacks buttery inertial momentum and complex scroll-scrubbing timelines.
- **C. GSAP only:** Monolithic animation stack, loses the declarative React feel of Framer Motion.

## Proposed Architecture
1. **`src/components/providers/lenis-provider.tsx`**: Initializes Lenis instance and syncs with `requestAnimationFrame`.
2. **`src/hooks/use-scroll-trigger.ts`**: Reusable GSAP ScrollTrigger setup with cleanup.
3. **`src/components/ui/magnetic.tsx`**: Lightweight magnetic button wrapper.
4. **`src/components/ui/custom-cursor.tsx`**: Subtle follower cursor for desktop.
5. **`src/app/page.tsx`**: Wrapped in `LenisProvider`, integrated with ref-based GSAP scroll animations for sections.
