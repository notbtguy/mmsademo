/**
 * In-process, per-IP token-bucket rate limiter for public write routes.
 *
 * Known limitation (documented, accepted for v1): state lives in a
 * module-level Map, so it resets on container restart and is not
 * shared across horizontally-scaled replicas. If this app is ever run
 * with more than one instance, move this to a shared store (e.g.
 * Redis) at that time — not needed for a single-container deployment.
 */

type Bucket = { count: number; windowStart: number }

const buckets = new Map<string, Bucket>()

const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000
const maxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 5

// Periodically drop stale buckets so this Map can't grow unbounded
// under sustained traffic from many distinct IPs.
let lastSweep = Date.now()
const sweepStaleBuckets = (now: number) => {
  if (now - lastSweep < windowMs) return
  lastSweep = now
  for (const [key, bucket] of buckets) {
    if (now - bucket.windowStart > windowMs) buckets.delete(key)
  }
}

export const checkRateLimit = (
  key: string,
): { allowed: boolean; remaining: number; retryAfterMs: number } => {
  const now = Date.now()
  sweepStaleBuckets(now)

  const bucket = buckets.get(key)

  if (!bucket || now - bucket.windowStart > windowMs) {
    buckets.set(key, { count: 1, windowStart: now })
    return { allowed: true, remaining: maxRequests - 1, retryAfterMs: 0 }
  }

  if (bucket.count >= maxRequests) {
    return { allowed: false, remaining: 0, retryAfterMs: windowMs - (now - bucket.windowStart) }
  }

  bucket.count += 1
  return { allowed: true, remaining: maxRequests - bucket.count, retryAfterMs: 0 }
}

export const getClientIp = (headers: Headers): string => {
  const forwarded = headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return headers.get('x-real-ip') ?? 'unknown'
}
