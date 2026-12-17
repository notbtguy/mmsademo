import Image from 'next/image'
import { cn } from '@/lib/utils'

const initialsOf = (name: string): string =>
  name
    .replace(/^\[DEMO\]\s*/, '')
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()

/**
 * Circular logo badge with a spinning conic-gradient ring, matching the
 * reference site's emblem treatment. Falls back to the association's
 * initials when no logo has been uploaded through the CMS yet.
 */
export function LogoMark({
  logoUrl,
  name,
  size = 44,
  ring = true,
}: {
  logoUrl?: string | null
  name: string
  size?: number
  ring?: boolean
}) {
  return (
    <span
      className={cn(
        'relative inline-flex flex-shrink-0 items-center justify-center overflow-hidden rounded-full',
        ring && 'animate-spin-slow p-[3px]',
      )}
      style={
        ring
          ? {
              width: size,
              height: size,
              backgroundImage: 'conic-gradient(var(--color-saffron), var(--color-gold), #3b5bff, var(--color-saffron))',
            }
          : { width: size, height: size }
      }
    >
      <span
        className={cn(
          'flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[var(--color-navy)]',
          ring && 'animate-spin-slow-counter',
        )}
      >
        {logoUrl ? (
          // Served through this site's own /_next/image endpoint, so the
          // browser never has to reach the storage host directly.
          <Image src={logoUrl} alt={name} width={size} height={size} className="h-full w-full object-cover" />
        ) : (
          <span className="font-[var(--font-heading)] font-extrabold text-[var(--color-paper)]" style={{ fontSize: size * 0.32 }}>
            {initialsOf(name)}
          </span>
        )}
      </span>
    </span>
  )
}
