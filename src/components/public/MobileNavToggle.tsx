'use client'

import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function MobileNavToggle({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm text-[var(--color-paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open && (
        <div
          id="mobile-nav-menu"
          className="absolute inset-x-0 top-full border-t border-[var(--color-line)] bg-[var(--color-ink)]/97 backdrop-blur-xl shadow-md"
        >
          {children}
        </div>
      )}
    </div>
  )
}
