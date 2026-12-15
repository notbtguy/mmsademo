import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(5000),
  captchaToken: z.string().optional(),
})

export type ContactInput = z.infer<typeof contactSchema>
