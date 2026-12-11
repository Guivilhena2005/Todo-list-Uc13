
import { LandingBenefits } from '../components/LandingBenefits'
import { LandingCTA } from '../components/LandingCTA'
import { LandingFeatures } from '../components/LandingFeatures'
import { LandingFooter } from '../components/LandingFooter'
import { LandingHero } from '../components/LandingHero'

function LandingPage() {
  return (
    <>
      <LandingHero />
      <LandingFeatures />
      <LandingBenefits />
      <LandingCTA />
      <LandingFooter />
    </>
  )
}

export { LandingPage }
