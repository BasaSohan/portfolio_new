"use client"

import { useEffect, useRef } from "react"

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!isDesktop || reduced) return

    let x = 0
    let y = 0

    const handleMouseMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
    }

    const handleMouseLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0"
      if (ringRef.current) ringRef.current.style.opacity = "0"
    }
    const handleMouseEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1"
      if (ringRef.current) ringRef.current.style.opacity = "1"
    }
    const handleMouseDown = () => {
      if (dotRef.current) dotRef.current.style.transform = "scale(0.7) translate(-50%, -50%)"
      if (ringRef.current) ringRef.current.style.transform = "scale(0.7) translate(-50%, -50%)"
    }
    const handleMouseUp = () => {
      if (dotRef.current) dotRef.current.style.transform = "scale(1) translate(-50%, -50%)"
      if (ringRef.current) ringRef.current.style.transform = "scale(1) translate(-50%, -50%)"
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)
    window.addEventListener("mouseenter", handleMouseEnter)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)

    document.body.style.cursor = "none"

    function loop() {
      if (dotRef.current) dotRef.current.style.left = `${x}px`
      if (dotRef.current) dotRef.current.style.top = `${y}px`
      if (ringRef.current) ringRef.current.style.left = `${x}px`
      if (ringRef.current) ringRef.current.style.top = `${y}px`
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      window.removeEventListener("mouseenter", handleMouseEnter)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      document.body.style.cursor = ""
    }
  }, [])

  return (
    <>
      <div
        data-testid="cursor-dot"
        className="fixed z-[9999] pointer-events-none rounded-full bg-accent w-2 h-2 translate-x-[-50%] translate-y-[-50%]"
        ref={dotRef}
      />
      <div
        data-testid="cursor-ring"
        className="fixed z-[9999] pointer-events-none rounded-full border border-accent/50 w-12 h-12 translate-x-[-50%] translate-y-[-50%]"
        ref={ringRef}
      />
    </>
  )
}