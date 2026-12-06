import { About } from '@/components/home/About'
import { Contact } from '@/components/home/Contact'
import { Hero } from '@/components/home/Hero'
import { Projects } from '@/components/home/Projects'
import { SetupTeaser } from '@/components/home/SetupTeaser'
import { HomeFooter } from '@/components/layout/HomeFooter'

export function HomePage() {
  return (
    <div>
      <Hero />
      <About />
      <Projects />
      <SetupTeaser />
      <Contact />
      <HomeFooter />
    </div>
  )
}
