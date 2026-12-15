import { getPayloadClient } from '@/lib/payload'

export async function AnnouncementBar() {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings' })
  const bar = settings.announcementBar

  if (!bar?.enabled || !bar.text) return null

  const content = bar.linkUrl ? (
    <a href={bar.linkUrl} className="underline underline-offset-2 hover:no-underline">
      {bar.text}
    </a>
  ) : (
    bar.text
  )

  return (
    <div className="bg-[var(--color-saffron)] py-2 text-center text-sm font-semibold text-[#1a0d00]">
      <div className="mx-auto max-w-6xl px-4">{content}</div>
    </div>
  )
}
