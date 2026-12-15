export function Marquee({ phrases }: { phrases: string[] }) {
  if (phrases.length === 0) return null

  const line = phrases.join(' ✦ ') + ' ✦ '
  const doubled = line + line

  return (
    <div
      aria-hidden="true"
      className="relative z-10 -my-2 -mx-[2vw] overflow-hidden whitespace-nowrap bg-[var(--color-saffron)] py-4"
      style={{ transform: 'rotate(-1.2deg)' }}
    >
      <div className="animate-marquee inline-block font-[var(--font-heading)] text-lg font-extrabold text-[#1a0d00] sm:text-xl md:text-2xl">
        {doubled}
      </div>
    </div>
  )
}
