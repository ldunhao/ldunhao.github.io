export type JobId = 'betha' | 'owse'

export interface ExperienceEntry {
  id: JobId
  company: string
  chips: readonly string[]
}

export const experience: readonly ExperienceEntry[] = [
  {
    id: 'betha',
    company: 'Betha Sistemas',
    chips: [
      'Java',
      'Spring Boot',
      'AWS',
      'Kubernetes',
      'Kafka',
      'Terraform',
      'MongoDB',
      'PostgreSQL',
      'Redis',
    ],
  },
  {
    id: 'owse',
    company: 'OWSE — Objects Web & Software Engineering',
    chips: [
      'Java',
      'Spring Boot',
      'Oracle',
      'ActiveMQ',
      'Vue.js',
      'TypeScript',
      'Groovy',
    ],
  },
] as const
