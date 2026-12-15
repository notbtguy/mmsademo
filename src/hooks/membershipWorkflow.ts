import type { CollectionBeforeChangeHook, CollectionBeforeValidateHook, CollectionAfterChangeHook } from 'payload'
import { generateMembershipNumber, generateReferenceNumber } from '../lib/referenceNumber'

const NON_TERMINAL_STATUSES = ['submitted', 'under_review', 'more_info_required']

/**
 * Blocks a new application if the same email or medical registration
 * number already has a non-terminal application pending, or if an
 * Active member already exists with that registration number.
 * Runs only on create — editing an existing application never
 * re-triggers this check against itself.
 */
export const enforceApplicationDuplicateCheck: CollectionBeforeValidateHook = async ({
  data,
  operation,
  req,
}) => {
  if (operation !== 'create' || !data) return data

  const email = data.email as string | undefined
  const regNumber = data.medicalRegistrationNumber as string | undefined

  if (email || regNumber) {
    const orConditions = []
    if (email) orConditions.push({ email: { equals: email } })
    if (regNumber) orConditions.push({ medicalRegistrationNumber: { equals: regNumber } })

    const existing = await req.payload.find({
      collection: 'membership-applications',
      where: {
        and: [{ status: { in: NON_TERMINAL_STATUSES } }, { or: orConditions }],
      },
      limit: 1,
      req,
    })

    if (existing.docs.length > 0) {
      const existingRef = existing.docs[0].referenceNumber
      throw new Error(
        `An application with this email or medical registration number is already under review (Ref: ${existingRef}).`,
      )
    }
  }

  if (regNumber) {
    const existingMember = await req.payload.find({
      collection: 'members',
      where: { and: [{ medicalRegistrationNumber: { equals: regNumber } }, { status: { equals: 'active' } }] },
      limit: 1,
      req,
    })

    if (existingMember.docs.length > 0) {
      throw new Error('An active member already exists with this medical registration number.')
    }
  }

  return data
}

/** Assigns a unique reference number on creation only. */
export const generateApplicationReferenceNumber: CollectionBeforeChangeHook = async ({
  data,
  operation,
  req,
}) => {
  if (operation === 'create' && !data.referenceNumber) {
    data.referenceNumber = await generateReferenceNumber(req.payload, 'MEM')
  }
  return data
}

/**
 * On any admin-driven status change, stamps who reviewed it and when.
 * Also requires a rejection reason when moving into "rejected".
 */
export const validateStatusTransition: CollectionBeforeChangeHook = async ({
  data,
  originalDoc,
  operation,
  req,
}) => {
  if (operation !== 'update' || !originalDoc) return data

  const statusChanged = data.status && data.status !== originalDoc.status

  if (statusChanged && req.user) {
    data.reviewedBy = req.user.id
    data.reviewedAt = new Date().toISOString()
  }

  if (data.status === 'rejected' && !data.rejectionReason && !originalDoc.rejectionReason) {
    throw new Error('A rejection reason is required when rejecting an application.')
  }

  return data
}

/**
 * When an application transitions into "Approved" for the first time,
 * creates the corresponding Members record (generating a membership
 * number) and links it back — but never creates a Users record or
 * issues any login credential. Idempotent: skipped if a member record
 * already exists for this application.
 */
export const handleApprovalAutomation: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  operation,
  req,
}) => {
  if (operation !== 'update') return doc
  if (doc.status !== 'approved') return doc
  if (previousDoc?.status === 'approved') return doc // already processed
  if (doc.resultingMember) return doc // idempotency guard

  const membershipNumber = await generateMembershipNumber(req.payload)

  const member = await req.payload.create({
    collection: 'members',
    data: {
      membershipNumber,
      fullName: doc.fullName,
      email: doc.email,
      mobileNumber: doc.mobileNumber,
      medicalRegistrationNumber: doc.medicalRegistrationNumber,
      membershipCategory: typeof doc.membershipCategory === 'object' ? doc.membershipCategory?.id : doc.membershipCategory,
      status: 'active',
      joinedDate: new Date().toISOString(),
      sourceApplication: doc.id,
    },
    overrideAccess: true,
    req,
  })

  const updated = await req.payload.update({
    collection: 'membership-applications',
    id: doc.id,
    data: { resultingMember: member.id },
    overrideAccess: true,
    req,
  })

  // Return the post-automation doc so the immediate API/admin-UI response
  // reflects resultingMember right away, rather than only after a refetch.
  return updated
}
