import type { Metadata } from 'next'
import { pageMeta } from "@/lib/seo";
import ServicesPageContent from './ServicesPageContent'

export const metadata: Metadata = pageMeta({
  title: 'Moving & Cleaning Services in Canada',
  description: 'Residential, commercial and long-distance moving, packing and storage, plus move-in/move-out, deep, house, office and post-renovation cleaning. One in-house team, free quotes.',
  path: '/services',
})

export default function ServicesPage() {
  return <ServicesPageContent />
}
