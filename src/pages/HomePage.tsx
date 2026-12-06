import { Hero } from '@/components/home/Hero'
import { SECTION_IDS } from '@/data/sections'

export function HomePage() {
  return (
    <div>
      <Hero />
      <section id={SECTION_IDS.about} />
      <section id={SECTION_IDS.projects} />
      <section id={SECTION_IDS.setup} />
      <section id={SECTION_IDS.contact} />
    </div>
  )
}
