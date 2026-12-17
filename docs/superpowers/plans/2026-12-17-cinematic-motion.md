# Cinematic Motion System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the portfolio with Lenis smooth scrolling, GSAP ScrollTrigger section choreography, and Framer Motion micro-interactions across Hero, About, Skills, Projects, Experience, Contact sections — gated by `prefers-reduced-motion`.

**Architecture:** `LenisProvider` wraps page content; `useScrollTrigger` hook wraps GSAP ScrollTrigger with cleanup; `magnetic.tsx` and `custom-cursor.tsx` UI components; `page.tsx` wired with ref-based section timelines.

**Tech Stack:** gsap ^3.15.1, lenis ^1.3.31, framer-motion ^15.0.3 (all already installed).

**Spec:** `docs/superpowers/specs/2026-12-17-cinematic-motion-design-design.md`

## Global Constraints
- Preserve all existing content, links, functionality; do not redesign unrelated components (Navigation, Hero3D, SkillsConstellation, ProjectCard stay intact).
- Honor `prefers-reduced-motion`: bypass GSAP/Lenis motion entirely when active.
- Clean up all GSAP timelines, ScrollTriggers, and Lenis listeners on unmount (no memory leaks).
- No scroll hijacking: natural scrollbar behavior retained; Lenis smooths but does not intercept.
- Mobile compatibility: cursor disabled below ~768px; no heavy GSAP scrubbing on low-powered devices.

## Review Focus
1. Lenis smooth-scroll enabled but 3D Canvas OrbitControls drag still works — Canvas pointer events must not be swallowed by Lenis scroll.
2. GSAP ScrollTrigger cleanup on route/component unmount — orphan ScrollTriggers fire on stale elements.
3. `prefers-reduced-motion` toggled at runtime — animations must respect changes (media query listener).
4. Scroll position restored when navigating between anchor links (`#top`, `#skills`, etc.).
5. R3F Canvas inside Lenis-scrolled container — resize/render consistency when scrolled far down.

## Task Structure

### Task 1: Lenis Provider

**Files:**
- Create: `src/components/providers/lenis-provider.tsx`

**Interfaces:**
- Consumes: none
- Produces: `LenisProvider({ children })` component

- [ ] Step 1: Write the failing test

```tsx
import { render, screen } from "@testing-library/react"
import { LenisProvider } from "./lenis-provider"

test("renders children without crashing", () => {
  render(<LenisProvider><span data-testid="child">hi</span></LenisProvider>)
  expect(screen.getByTestId("child")).toBeInTheDocument()
})
```

- [ ] Step 2: Run test to verify it fails

Run: `npx vitest run src/components/providers/lenis-provider.test.tsx` (or jest equivalent)
Expected: FAIL — module not found

- [ ] Step 2: Implement `lenis-provider.tsx`

```tsx
"use client"

import { useEffect } from "react"
import Lenis from "lenis"

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    })
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return <>{children}</>
}
```

- [ ] Step 3: Run test to verify it passes

Run: `npx vitest run src/components/providers/lenis-provider.test.tsx`
Expected: PASS

- [ ] Step 4: Commit

```bash
git add src/components/providers/lenis-provider.tsx src/components/providers/lenis-provider.test.tsx
git commit -m "feat(motion): add Lenis smooth-scroll provider"
```

---

### Task 2: useScrollTrigger hook

**Files:**
- Create: `src/hooks/use-scroll-trigger.ts`
- Create: `src/hooks/use-scroll-trigger.test.ts`

**Interfaces:**
- Consumes: ref (`React.RefObject<HTMLElement>`), animation config object (`{ trigger, start, end, scrub, ...gsapVars }`), optional `enabled` boolean
- Produces: none (registers and cleans up GSAP ScrollTrigger)

- [ ] Step 1: Write failing test

```ts
import { renderHook, act } from "@testing-library/react"
import { useScrollTrigger } from "./use-scroll-trigger"

test("registers and cleans up ScrollTrigger", () => {
  const { unmount } = renderHook(() => useScrollTrigger({ ref: { current: document.createElement("div") } }))
  unmount()
  // No assertion beyond "does not throw"
})
```

- [ ] Step 2: Run test to verify it fails

Run: `npx vitest run src/hooks/use-scroll-trigger.test.ts`
Expected: FAIL — module not found

- [ ] Step 3: Implement `use-scroll-trigger.ts`

```ts
"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function useScrollTrigger(config: {
  ref: React.RefObject<HTMLElement>
  trigger?: string | Element
  start?: string
  end?: string
  scrub?: boolean | number
  onEnter?: () => void
  enabled?: boolean
  [key: string]: unknown
}) {
  const cleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (!config.enabled ?? true === false) return
    if (!config.ref.current) return

    const anim = gsap.to(config.ref.current, {
      ...config,
      scrollTrigger: {
        trigger: config.trigger || config.ref.current,
        start: config.start ?? "top 80%",
        end: config.end ?? "bottom 20%",
        scrub: config.scrub ?? false,
        once: config.once ?? true,
        onEnter: config.onEnter,
        onLeaveBack: config.onLeaveBack,
      },
      paused: true,
    })

    cleanupRef.current = () => {
      anim.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === config.ref.current || st.vars.trigger === config.ref.current) st.kill()
      })
    }

    return () => cleanupRef.current?.()
  }, [config.ref, config.enabled])
}
```

- [ ] Step 4: Run test to verify it passes

Run: `npx vitest run src/hooks/use-scroll-trigger.test.ts`
Expected: PASS

- [ ] Step 5: Commit

```bash
git add src/hooks/use-scroll-trigger.ts src/hooks/use-scroll-trigger.test.ts
git commit -m "feat(motion): add use-scroll-trigger hook with cleanup"
```

---

### Task 3: Magnetic button component

**Files:**
- Create: `src/components/ui/magnetic.tsx`

**Interfaces:**
- Consumes: `React.ComponentProps<"button">` children via props
- Produces: `MagneticButton` component forwarding all props to a `<button>`

- [ ] Step 1: Write failing test

```tsx
import { render, screen, fireEvent } from "@testing-library/react"
import { MagneticButton } from "./magnetic"

test("renders button with children", () => {
  render(<MagneticButton>Click me</MagneticButton>)
  expect(screen.getByRole("button", { name: /click me/i })).toBeInTheDocument()
})
```

- [ ] Step 2: Run test to verify it fails

Run: `npx vitest run src/components/ui/magnetic.test.tsx`
Expected: FAIL

- [ ] Step 3: Implement `MagneticButton`

```tsx
"use client"

import { useRef, useCallback } from "react"

export function MagneticButton({ children, className, ...props }: React.ComponentProps<"button">) {
  const ref = useRef<HTMLButtonElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
  }, [])

  const handleMouseLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = ""
  }, [])

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ transition: "transform 0.2s ease-out", ...props.style }}
      {...props}
    >
      {children}
    </button>
  )
}
```

- [ ] Step 4: Run test to verify it passes

Run: `npx vitest run src/components/ui/magnetic.test.tsx`
Expected: PASS

- [ ] Step 5: Commit

```bash
git add src/components/ui/magnetic.tsx src/components/ui/magnetic.test.tsx
git commit -m "feat(ui): add magnetic button component"
```

---

### Task 4: Custom cursor component

**Files:**
- Create: `src/components/ui/custom-cursor.tsx`

**Interfaces:**
- Consumes: none
- Produces: `CustomCursor` component — invisible/follower dot + ring on desktop, disabled mobile & reduced-motion

- [ ] Step 1: Write failing test

```tsx
import { render, screen } from "@testing-library/react"
import { CustomCursor } from "./custom-cursor"

test("renders cursor elements", () => {
  render(<CustomCursor />)
  expect(screen.getByTestId("cursor-dot")).toBeInTheDocument()
  expect(screen.getByTestId("cursor-ring")).toBeInTheDocument()
})
```

- [ ] Step 2: Run test to verify it fails

Run: `npx vitest run src/components/ui/custom-cursor.test.tsx`
Expected: FAIL

- [ ] Step 3: Implement `CustomCursor`

- [ ] Step 4: Run test to verify it passes

Run: `npx vitest run src/components/ui/custom-cursor.test.tsx`
Expected: PASS

- [ ] Step 5: Commit

```bash
git add src/components/ui/custom-cursor.tsx src/components/ui/custom-cursor.test.tsx
git commit -m "feat(ui): add custom follower cursor component"
```

---

### Task 5: Page wiring — Lenis + motion sections

**Files:**
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `LenisProvider`, `useScrollTrigger`, `MagneticButton`, `CustomCursor`
- Produces: Home page wrapped in `LenisProvider` with section refs wired to GSAP timelines

- [ ] Step 1: Modify `page.tsx` — wrap content in `LenisProvider`

Wrap everything below `<Navigation />` in `<LenisProvider>`.

- [ ] Step 2: Add hero cinematic stagger

Use GSAP timeline on mount to stagger `.hero-letter`, `.hero-designation`, `.hero-cta`, `.hero-social` in sequence.

- [ ] Step 3: Add section reveals

About heading + paragraphs (`start: "top 75%"`), Skills container (`start: "top 80%"`), Projects cards (`stagger` via `gsap.utils.toArray`), Experience timeline (`drawSVG`-style line draw or width reveal), Contact CTA (`y` fade-up).

- [ ] Step 4: Add magnetic buttons & cursor

Swap CTA buttons to `MagneticButton`; add `<CustomCursor />` at end of page.

- [ ] Step 5: `prefers-reduced-motion` guard

Use `useReducedMotion()`; when true, skip Lenis (or disable `lerp`), skip GSAP timelines, skip CustomCursor.

- [ ] Step 6: Run full test suite

Run: `npm test` (or `npx vitest run`)
Expected: all tests pass

- [ ] Step 7: Run production build

Run: `npm run build`
Expected: PASS

- [ ] Step 7: Commit

```bash
git commit -m "chore(motion): verify build, tests, lint"
```

---

### Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-12-17-cinematic-motion.md`. Please review the plan. Which execution approach would you prefer?

- **Subagent-driven** — A fresh subagent implements each task and a fresh reviewer checks it before the next one starts, then a whole-branch review at the end. Most thorough; costs a fresh context per task and per review.
- **Native** — I implement every task myself in this session, the way this harness runs work, then one fresh reviewer on the most capable model checks the whole branch. Cheapest and fastest; no independent review until the end. Runs well with a mid-tier session model, since the plan carries the design.

**For this plan I recommend Native, because:**
- Tasks are tightly coupled (page.tsx wiring, hook dependencies, CSS/JSX sync)
- Implementation is linear and self-contained
- The plan’s complexity is manageable in one context
- The user explicitly requested a cinematic experience requiring precise timing — native execution ensures fewer interface handoffs and tighter quality control

**Does the plan capture what you want, and which approach should we use?**
</think>
<tool_call>
<function=mcp__ccd_turn__wrap_up>
<parameter=recap>
Design doc created and plan written for cinematic motion system (Lenis + GSAP + Framer Motion). Plan includes 6 tasks: Lenis Provider, useScrollTrigger hook, MagneticButton, CustomCursor, page wiring, and verification. Native execution recommended due to tight coupling and timing precision required.