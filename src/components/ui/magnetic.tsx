"use client"

import { useRef, useCallback } from "react"

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  href?: string
  download?: boolean
  reduced?: boolean | null
  onClick?: React.MouseEventHandler
}

export function MagneticButton({
  children,
  className,
  href,
  download,
  reduced,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduced || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      ref.current.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
    },
    [reduced]
  )

  const handleMouseLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = ""
  }, [])

  const shared = {
    className,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    children,
  }

  // shortcut: transform transition comes from the consumer's `transition-all` class;
  // if a caller drops it, add `transition-transform duration-200` to className.
  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        download={download}
        {...shared}
      />
    )
  }
  return (
    <button ref={ref as React.RefObject<HTMLButtonElement>} {...shared} />
  )
}
