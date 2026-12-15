import type { Payload } from 'payload'

/**
 * Atomically increments (creating if absent) a named counter and returns
 * the new value. Uses a raw UPSERT + RETURNING against Payload's
 * underlying Postgres pool so concurrent requests can never read-then-write
 * the same stale count — Postgres serializes the row-level update.
 */
export const nextCounterValue = async (payload: Payload, key: string): Promise<number> => {
  const pool = (payload.db as unknown as { pool: { query: (sql: string, params: unknown[]) => Promise<{ rows: Array<{ value: number }> }> } }).pool

  const result = await pool.query(
    `INSERT INTO counters (key, value, created_at, updated_at)
     VALUES ($1, 1, now(), now())
     ON CONFLICT (key)
     DO UPDATE SET value = counters.value + 1, updated_at = now()
     RETURNING value`,
    [key],
  )

  return result.rows[0].value
}

const pad = (num: number, width: number): string => String(num).padStart(width, '0')

/**
 * Generates a human-readable reference number of the form
 * `{SHORT_CODE}-{SEGMENT}-{YEAR}-{sequential}`, e.g. `MSMA-MEM-2026-000147`.
 * The counter key is scoped per segment+year so each year's sequence
 * restarts cleanly and stays legible to non-technical admins.
 */
export const generateReferenceNumber = async (
  payload: Payload,
  segment: 'MEM' | 'EVT',
): Promise<string> => {
  const shortCode = process.env.ASSOCIATION_SHORT_CODE || 'ASSOC'
  const year = new Date().getFullYear()
  const counterKey = `${segment}-${year}`
  const value = await nextCounterValue(payload, counterKey)
  return `${shortCode}-${segment}-${year}-${pad(value, 6)}`
}

/**
 * Generates a membership number of the form `{SHORT_CODE}-{sequential}`,
 * not year-scoped since membership numbers must remain stable for the
 * lifetime of the member, independent of when they joined.
 */
export const generateMembershipNumber = async (payload: Payload): Promise<string> => {
  const shortCode = process.env.ASSOCIATION_SHORT_CODE || 'ASSOC'
  const value = await nextCounterValue(payload, 'MEMBER_NUMBER')
  return `${shortCode}-${pad(value, 6)}`
}
