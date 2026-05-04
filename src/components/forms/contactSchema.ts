import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email'),
  company: z.string().max(100).optional(),
  projectType: z.enum(['saas', 'web3', 'mvp', 'ai', 'it', 'other']),
  budget: z.enum(['<5k', '5k-15k', '15k-50k', '50k+', 'unsure']),
  timeline: z.enum(['asap', '1m', '3m', '6m', 'flexible']),
  message: z.string().min(20, 'Please provide at least 20 characters').max(2000),
  // Honeypot — must remain empty for human submissions
  website: z.string().max(0).optional(),
})

export type ContactInput = z.infer<typeof contactSchema>
