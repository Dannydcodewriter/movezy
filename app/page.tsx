import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import ServiceMarquee from '@/components/sections/ServiceMarquee'
import WhyUsSection from '@/components/sections/WhyUsSection'
import ServicesSection from '@/components/sections/ServicesSection'
import MoveCleanSection from '@/components/sections/MoveCleanSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import StatsSection from '@/components/sections/StatsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FaqSection from '@/components/sections/FaqSection'
import AreasSection from '@/components/sections/AreasSection'
import CtaSection from '@/components/sections/CtaSection'
import { pageMeta } from '@/lib/seo'
import { homeFaqs } from '@/lib/faqs'

export const metadata: Metadata = pageMeta({
  title: 'Movers & Cleaners in Canada | Free Quote in 30 Min | MOVEZY',
  description:
    'MOVEZY is a Canadian moving and cleaning company with its own trained movers and cleaners. Home and office moves, move-out cleaning, deep cleaning and more. Get a free upfront quote in 30 minutes.',
  path: '/',
  absoluteTitle: true,
})

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceMarquee />
      <ServicesSection />
      <MoveCleanSection />
      <WhyUsSection />
      <StatsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <AreasSection />
      <FaqSection faqs={homeFaqs} title="Moving & Cleaning Questions, Answered" className="bg-slate-50" />
      <CtaSection />
    </>
  )
}
