import type { Metadata } from 'next'
import { pageMeta } from "@/lib/seo";
import AboutPageContent from './AboutPageContent'

export const metadata: Metadata = pageMeta({
  title: 'About Us: Canadian Moving & Cleaning Company',
  description: 'MOVEZY is a Canadian moving and cleaning company with its own trained, background-checked movers and cleaners. Learn who we are and how we work.',
  path: '/about',
})

export default function AboutPage() {
  return <AboutPageContent />
}
