import { z } from 'zod'
import { services } from '../data/services'
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter at least 2 characters.')
    .max(100, 'Please use 100 characters or fewer.'),
  email: z.email('Please enter a valid email address.').max(254),
  company: z.string().trim().max(150, 'Please use 150 characters or fewer.').optional(),
  service: z.enum([...services.map((item) => item.slug), 'not-sure'], {
    error: 'Please choose a service.',
  }),
  description: z
    .string()
    .trim()
    .min(20, 'Tell us a little more — at least 20 characters.')
    .max(5000, 'Please keep your description under 5,000 characters.'),
})
