export function PageHero({ title, description }: { title: string; description?: string }) {
  return (
    <div className="relative border-b border-[var(--color-line)] bg-[var(--color-navy)]">
      <div className="mx-auto max-w-6xl px-[6vw] py-20">
        <h1 className="text-4xl font-extrabold text-[var(--color-paper)] md:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg text-[var(--color-mute)]">{description}</p>}
      </div>
    </div>
  )
}
