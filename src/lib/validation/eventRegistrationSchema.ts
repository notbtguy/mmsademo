import { z } from 'zod'

export const eventRegistrationSchema = z.object({
  fullName: z.string().trim().min(2).max(150),
  mobile: z.string().trim().min(6).max(20),
  email: z.string().trim().email().max(180),
  qualification: z.string().trim().max(150).optional().or(z.literal('')),
  medicalRegistrationNumber: z.string().trim().max(100).optional().or(z.literal('')),
  institution: z.string().trim().max(200).optional().or(z.literal('')),
  city: z.string().trim().max(100).optional().or(z.literal('')),
  district: z.string().trim().max(100).optional().or(z.literal('')),
  additionalInformation: z.string().trim().max(1000).optional().or(z.literal('')),
  captchaToken: z.string().optional(),
})

export type EventRegistrationInput = z.infer<typeof eventRegistrationSchema>
