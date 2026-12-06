export const SECTION_IDS = {
  about: 'about',
  projects: 'projects',
  setup: 'dev-setup',
  contact: 'contact',
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]
