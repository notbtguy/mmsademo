/**
 * Decorative, fixed, blurred gradient blobs behind all page content —
 * purely visual, no semantic meaning, hidden from assistive tech.
 */
export function GlowOrbs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="animate-float-blob absolute rounded-full opacity-20 blur-[130px]"
        style={{ width: 420, height: 420, background: 'var(--color-saffron)', top: '5%', left: '-8%' }}
      />
      <div
        className="animate-float-blob absolute rounded-full opacity-20 blur-[130px]"
        style={{ width: 520, height: 520, background: '#2845d8', bottom: '-10%', right: '-10%', animationDelay: '-5s' }}
      />
    </div>
  )
}
