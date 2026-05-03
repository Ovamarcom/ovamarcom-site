export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
  avatarUrl?: string
}

// TODO: REPLACE WITH REAL TESTIMONIALS
export const testimonials: Testimonial[] = [
  {
    quote: 'They shipped our MVP in five weeks. We had paying users in the sixth.',
    name: 'Sarah K.',
    role: 'CEO',
    company: 'Stealth startup', // TODO: REPLACE WITH REAL COMPANY NAME
  },
]
