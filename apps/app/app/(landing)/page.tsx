import type { JSX } from 'react'
import HeroSection from './components/sections/Hero/HeroSection'
import BenefitsSection from './components/sections/Benefits/BenefitsSection'

export default function LandingPage(): JSX.Element {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
    </>
  )
}
