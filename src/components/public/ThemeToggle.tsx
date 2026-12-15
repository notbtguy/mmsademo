'use client'

import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

export function ThemeToggle({ className }: { className?: string }) {
  // Lazy initializer reads the attribute the blocking init script in the
  // layout already set, synchronously at first render — no effect/second
  // render needed, and no risk of briefly showing the wrong icon.
  const [isDark, setIsDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark',
  )

  const toggle = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light')
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Private browsing / storage disabled — theme just won't persist.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      suppressHydrationWarning
      className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-paper)] transition-colors hover:border-[var(--color-saffron)] ${className ?? ''}`}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
