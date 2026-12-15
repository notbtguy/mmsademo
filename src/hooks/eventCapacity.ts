import type { CollectionBeforeChangeHook, CollectionBeforeValidateHook, CollectionAfterChangeHook } from 'payload'
import { generateReferenceNumber } from '../lib/referenceNumber'

type Pool = { query: (sql: string, params?: unknown[]) => Promise<{ rows: unknown[] }> }

const getPool = (payload: { db: unknown }): Pool =>
  (payload.db as unknown as { pool: Pool }).pool

/**
 * Blocks a duplicate registration for the same event+email, and rejects
 * registrations submitted after the deadline or while registration is
 * closed. Runs only on create.
 */
export const enforceRegistrationWindow: CollectionBeforeValidateHook = async ({ data, operation, req }) => {
  if (operation !== 'create' || !data) return data

  const eventId = typeof data.event === 'object' ? data.event?.id : data.event
  if (!eventId) return data

  const event = await req.payload.findByID({ collection: 'events', id: eventId, req })

  if (event.status !== 'published') {
    throw new Error('This event is not currently open for registration.')
  }
  if (event.isRegistrationOpen === false) {
    throw new Error('Registration for this event is closed.')
  }
  if (event.registrationDeadline && new Date() > new Date(event.registrationDeadline)) {
    throw new Error('The registration deadline for this event has passed.')
  }

  if (data.email) {
    const existing = await req.payload.find({
      collection: 'event-registrations',
      where: {
        and: [
          { event: { equals: eventId } },
          { email: { equals: data.email } },
          { status: { not_equals: 'cancelled' } },
        ],
      },
      limit: 1,
      req,
    })

    if (existing.docs.length > 0) {
      throw new Error(
        `You have already registered for this event (Ref: ${existing.docs[0].referenceNumber}).`,
      )
    }
  }

  return data
}

/**
 * Assigns a reference number and determines Confirmed vs Waitlisted
 * status based on current capacity. The count-then-decide step is
 * wrapped in a Postgres advisory lock keyed by the event ID so two
 * near-simultaneous submissions can never both be confirmed past
 * capacity — the second submission's lock acquisition waits for the
 * first to finish and release before it reads the (now updated) count.
 */
export const assignRegistrationStatus: CollectionBeforeChangeHook = async ({ data, operation, req }) => {
  if (operation !== 'create') return data

  data.referenceNumber = await generateReferenceNumber(req.payload, 'EVT')

  const eventId = typeof data.event === 'object' ? data.event?.id : data.event
  const event = await req.payload.findByID({ collection: 'events', id: eventId, req })

  if (!event.capacity) {
    data.status = 'confirmed'
    return data
  }

  const pool = getPool(req.payload)
  // hashtext() produces a stable 32-bit hash of the event's UUID string,
  // used as the advisory lock key so concurrent registrations for
  // *different* events never contend with each other.
  await pool.query('SELECT pg_advisory_xact_lock(hashtext($1))', [String(eventId)])

  const confirmedCount = await req.payload.count({
    collection: 'event-registrations',
    where: { and: [{ event: { equals: eventId } }, { status: { equals: 'confirmed' } }] },
    req,
  })

  if (confirmedCount.totalDocs < event.capacity) {
    data.status = 'confirmed'
  } else {
    const waitlistCount = await req.payload.count({
      collection: 'event-registrations',
      where: { and: [{ event: { equals: eventId } }, { status: { equals: 'waitlisted' } }] },
      req,
    })
    data.status = 'waitlisted'
    data.waitlistPosition = waitlistCount.totalDocs + 1
  }

  return data
}

/**
 * When a Confirmed registration is cancelled, automatically promotes
 * the earliest Waitlisted registration for that event to Confirmed.
 */
export const promoteWaitlistOnCancellation: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  operation,
  req,
}) => {
  if (operation !== 'update') return doc
  if (doc.status !== 'cancelled' || previousDoc?.status !== 'confirmed') return doc

  const eventId = typeof doc.event === 'object' ? doc.event?.id : doc.event

  const nextInLine = await req.payload.find({
    collection: 'event-registrations',
    where: { and: [{ event: { equals: eventId } }, { status: { equals: 'waitlisted' } }] },
    sort: 'waitlistPosition',
    limit: 1,
    req,
  })

  if (nextInLine.docs.length > 0) {
    await req.payload.update({
      collection: 'event-registrations',
      id: nextInLine.docs[0].id,
      data: { status: 'confirmed', waitlistPosition: null },
      overrideAccess: true,
      req,
    })
  }

  return doc
}
