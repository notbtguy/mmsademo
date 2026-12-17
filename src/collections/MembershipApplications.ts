import type { CollectionConfig } from 'payload'
import { isMembershipAdmin, denyAll } from '../access/roles'
import { createAuditAfterChangeHook } from '../hooks/auditLog'
import { enforceApplicationDuplicateCheck, generateApplicationReferenceNumber, handleApprovalAutomation, validateStatusTransition } from '../hooks/membershipWorkflow'

export const MembershipApplications: CollectionConfig = {
  slug: 'membership-applications',
  admin: {
    useAsTitle: 'referenceNumber',
    defaultColumns: ['referenceNumber', 'fullName', 'membershipCategory', 'status', 'createdAt'],
    group: 'Membership',
  },
  access: {
    read: isMembershipAdmin,
    // Public submissions go through app/api/public/membership/apply only —
    // the raw collection endpoint never accepts anonymous creates.
    create: denyAll,
    update: isMembershipAdmin,
    delete: denyAll,
  },
  fields: [
    {
      name: 'referenceNumber',
      type: 'text',
      unique: true,
      index: true,
      admin: { readOnly: true, description: 'Auto-generated on submission.' },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'submitted',
      options: [
        { label: 'Submitted', value: 'submitted' },
        { label: 'Under Review', value: 'under_review' },
        { label: 'More Information Required', value: 'more_info_required' },
        { label: 'Approved', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
      ],
    },

    // ── Personal information ──────────────────────────────────────
    { name: 'fullName', type: 'text', required: true },
    { name: 'dateOfBirth', type: 'date' },
    { name: 'gender', type: 'select', options: ['Male', 'Female', 'Other', 'Prefer not to say'] },
    { name: 'mobileNumber', type: 'text', required: true },
    { name: 'email', type: 'email', required: true, index: true },
    { name: 'residentialAddress', type: 'textarea' },
    { name: 'state', type: 'text' },
    { name: 'district', type: 'text', index: true },
    { name: 'city', type: 'text' },
    { name: 'pinCode', type: 'text' },

    // ── Professional information ────────────────────────────────────
    { name: 'medicalQualification', type: 'text', required: true },
    { name: 'specialization', type: 'text' },
    { name: 'medicalCouncil', type: 'text', required: true },
    { name: 'medicalRegistrationNumber', type: 'text', required: false, index: true },
    { name: 'registrationDate', type: 'date' },
    { name: 'yearsOfExperience', type: 'number' },
    { name: 'currentDesignation', type: 'text' },

    // ── Practice information ────────────────────────────────────────
    { name: 'practiceInstitution', type: 'text', admin: { description: 'Hospital / clinic / institution.' } },
    { name: 'practiceType', type: 'select', options: ['Government', 'Private', 'Academic', 'Other'] },
    { name: 'workAddress', type: 'textarea' },
    { name: 'workDistrict', type: 'text' },
    { name: 'workCity', type: 'text' },

    // ── Membership information ───────────────────────────────────────
    { name: 'membershipCategory', type: 'relationship', relationTo: 'membership-categories', required: true },
    { name: 'additionalInformation', type: 'textarea', admin: { description: 'Free-form answer to any configurable eligibility questions.' } },

    // ── Documents ────────────────────────────────────────────────────
    { name: 'documents', type: 'relationship', relationTo: 'membership-documents', hasMany: true },

    // ── Declaration and consent ──────────────────────────────────────
    { name: 'accuracyDeclaration', type: 'checkbox', required: true, defaultValue: false },
    { name: 'privacyAcknowledgement', type: 'checkbox', required: true, defaultValue: false },
    { name: 'consentToProcessing', type: 'checkbox', required: true, defaultValue: false },

    // ── Admin review fields ───────────────────────────────────────────
    { name: 'reviewedBy', type: 'relationship', relationTo: 'users', admin: { position: 'sidebar' } },
    { name: 'reviewedAt', type: 'date', admin: { position: 'sidebar', readOnly: true } },
    { name: 'rejectionReason', type: 'textarea', admin: { position: 'sidebar' } },
    { name: 'adminNotes', type: 'textarea', admin: { position: 'sidebar', description: 'Internal notes — not visible to the applicant.' } },
    {
      name: 'resultingMember',
      type: 'relationship',
      relationTo: 'members',
      admin: { position: 'sidebar', readOnly: true, description: 'Member record created on approval.' },
    },
  ],
  hooks: {
    beforeValidate: [enforceApplicationDuplicateCheck],
    beforeChange: [generateApplicationReferenceNumber, validateStatusTransition],
    afterChange: [handleApprovalAutomation, createAuditAfterChangeHook('membership-applications')],
  },
  timestamps: true,
}
