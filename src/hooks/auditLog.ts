import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

const diff = (
  previous: Record<string, unknown> | undefined,
  next: Record<string, unknown>,
): Record<string, { from: unknown; to: unknown }> => {
  const changed: Record<string, { from: unknown; to: unknown }> = {}
  if (!previous) return changed
  for (const key of Object.keys(next)) {
    if (key === 'updatedAt') continue
    const before = previous[key]
    const after = next[key]
    if (JSON.stringify(before) !== JSON.stringify(after)) {
      changed[key] = { from: before, to: after }
    }
  }
  return changed
}

const extractIp = (headers: Headers | undefined): string | undefined => {
  if (!headers) return undefined
  return headers.get('x-forwarded-for') ?? headers.get('x-real-ip') ?? undefined
}

/**
 * Writes an immutable row to audit-logs for every create/update on the
 * given collection. Audit writes are fire-and-log: a failure here must
 * never roll back or block the primary operation, so every call is
 * wrapped in try/catch with a stderr fallback.
 */
export const createAuditAfterChangeHook = (collectionSlug: string): CollectionAfterChangeHook =>
  async ({ doc, previousDoc, operation, req }) => {
    try {
      if (operation !== 'create' && operation !== 'update') return doc
      await req.payload.create({
        collection: 'audit-logs',
        data: {
          collectionSlug,
          documentId: String(doc.id),
          action: operation,
          performedBy: req.user?.id,
          performedByEmail: req.user?.email,
          ipAddress: extractIp(req.headers),
          changes: operation === 'update' ? diff(previousDoc, doc) : undefined,
        },
        overrideAccess: true,
        req,
      })
    } catch (err) {
      console.error(`[audit-log] failed to record ${operation} on ${collectionSlug}:`, err)
    }
    return doc
  }

export const createAuditAfterDeleteHook = (collectionSlug: string): CollectionAfterDeleteHook =>
  async ({ doc, req }) => {
    try {
      await req.payload.create({
        collection: 'audit-logs',
        data: {
          collectionSlug,
          documentId: String(doc.id),
          action: 'delete',
          performedBy: req.user?.id,
          performedByEmail: req.user?.email,
          ipAddress: extractIp(req.headers),
        },
        overrideAccess: true,
        req,
      })
    } catch (err) {
      console.error(`[audit-log] failed to record delete on ${collectionSlug}:`, err)
    }
    return doc
  }
