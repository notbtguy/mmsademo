import { z } from 'zod'

export const membershipApplicationSchema = z.object({
  // Personal
  fullName: z.string().trim().min(2).max(150),
  dateOfBirth: z.string().optional().or(z.literal('')),
  gender: z.enum(['Male', 'Female', 'Other', 'Prefer not to say']).optional().or(z.literal('')),
  mobileNumber: z.string().trim().min(6).max(20),
  email: z.string().trim().email().max(180),
  residentialAddress: z.string().trim().max(500).optional().or(z.literal('')),
  state: z.string().trim().max(100).optional().or(z.literal('')),
  district: z.string().trim().max(100).optional().or(z.literal('')),
  city: z.string().trim().max(100).optional().or(z.literal('')),
  pinCode: z.string().trim().max(12).optional().or(z.literal('')),

  // Professional
  medicalQualification: z.string().trim().min(2).max(150),
  specialization: z.string().trim().max(150).optional().or(z.literal('')),
  medicalCouncil: z.string().trim().min(2).max(150),
  medicalRegistrationNumber: z.string().trim().pipe(z.union([z.literal(''), z.string().min(2).max(100)])).optional(),
  registrationDate: z.string().optional().or(z.literal('')),
  yearsOfExperience: z.coerce.number().min(0).max(80).optional(),
  currentDesignation: z.string().trim().max(150).optional().or(z.literal('')),

  // Practice
  practiceInstitution: z.string().trim().max(200).optional().or(z.literal('')),
  practiceType: z.enum(['Government', 'Private', 'Academic', 'Other']).optional().or(z.literal('')),
  workAddress: z.string().trim().max(500).optional().or(z.literal('')),
  workDistrict: z.string().trim().max(100).optional().or(z.literal('')),
  workCity: z.string().trim().max(100).optional().or(z.literal('')),

  // Membership
  membershipCategory: z.string().trim().min(1, 'Please select a membership category.'),
  additionalInformation: z.string().trim().max(2000).optional().or(z.literal('')),

  // Declaration & consent — all three must be explicitly accepted
  accuracyDeclaration: z.literal('true'),
  privacyAcknowledgement: z.literal('true'),
  consentToProcessing: z.literal('true'),

  captchaToken: z.string().optional(),
})

export type MembershipApplicationInput = z.infer<typeof membershipApplicationSchema>
