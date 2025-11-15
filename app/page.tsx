import Hero from '@/components/Hero/Hero'
import ForWho from '@/components/ForWho/ForWho'
import HowItWorks from '@/components/HowItWorks/HowItWorks'
import Differentials from '@/components/Differentials/Differentials'
import Results from '@/components/Results/Results'
import Clients from '@/components/Clients/Clients'
import Security from '@/components/Security/Security'
import WhereWeAre from '@/components/WhereWeAre/WhereWeAre'
import HowToHire from '@/components/HowToHire/HowToHire'
import Contact from '@/components/Contact/Contact'
import Footer from '@/components/Footer/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <ForWho />
      <HowItWorks />
      <Differentials />
      <Results />
      <Clients />
      <Security />
      <WhereWeAre />
      <HowToHire />
      <Contact />
      <Footer />
    </main>
  )
}
