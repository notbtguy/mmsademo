import { RichText } from '@payloadcms/richtext-lexical/react'
import { cn } from '@/lib/utils'

type RichTextData = React.ComponentProps<typeof RichText>['data']

export function RichTextRenderer({
  data,
  className,
}: {
  data: RichTextData | null | undefined
  className?: string
}) {
  if (!data) return null

  return (
    <div
      className={cn('prose max-w-none prose-headings:font-[var(--font-heading)]', className)}
    >
      <RichText data={data} />
    </div>
  )
}
