import { Hero } from '@/components/site/Hero'
import { Stats } from '@/components/site/Stats'
import { Reel } from '@/components/site/Reel'
import { About } from '@/components/site/About'
import { Services } from '@/components/site/Services'
import { Process } from '@/components/site/Process'
import { Apps } from '@/components/site/Apps'
import { AiSection } from '@/components/site/AiSection'
import { Founder } from '@/components/site/Founder'
import { Contact } from '@/components/site/Contact'

export default function Home() {
  return (
    <>
      <Reel />
      <Hero />
      <Stats />
      <About />
      <Founder />
      <Services />
      <Process />
      <Apps />
      <AiSection />
      <Contact />
    </>
  )
}
