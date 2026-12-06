import { profile } from '@/data/profile'
import { SECTION_IDS } from '@/data/sections'

export function HomePage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-content px-6 py-16">
        <h1 className="font-display text-hero font-bold tracking-tight">
          {profile.name}
        </h1>
      </section>
      <section id={SECTION_IDS.about} />
      <section id={SECTION_IDS.projects} />
      <section id={SECTION_IDS.setup} />
      <section id={SECTION_IDS.contact} />
    </div>
  )
}
