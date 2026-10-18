export const site = {
  name: 'Dimarketo',
  description:
    'An independent digital agency connecting thoughtful design, purposeful technology, and strategic marketing.',
  url: import.meta.env.VITE_SITE_URL || '',
}
export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
]
export const process = [
  {
    title: 'Discover',
    text: 'We ask the right questions. Your business, your audience, and what success actually looks like.',
  },
  {
    title: 'Define',
    text: 'A clear direction, a focused scope, and a shared roadmap. Everyone knows where we’re going.',
  },
  {
    title: 'Create',
    text: 'Strategy becomes design and working software. You stay close through meaningful feedback.',
  },
  {
    title: 'Evolve',
    text: 'Launch is a beginning. We help you maintain, measure, and refine what comes next.',
  },
]
export const principles = [
  {
    title: 'Strategy before pixels.',
    text: 'Every design decision starts with a business purpose. We connect the beautiful with the useful.',
  },
  {
    title: 'Built for the long run.',
    text: 'Clear architecture, accessible experiences, and maintainable code that your business can grow with.',
  },
  {
    title: 'Your goals. Our focus.',
    text: 'Direct communication, a transparent scope, and thoughtful collaboration from first conversation to handover.',
  },
]
