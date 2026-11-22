import type { Metadata } from 'next'
import { pageMeta } from "@/lib/seo";
import { Suspense } from 'react'
import QuotePageContent from './QuotePageContent'

export const metadata: Metadata = pageMeta({
  title: 'Get a Free Moving or Cleaning Quote in 30 Minutes',
  description: 'Get a free, upfront quote for moving, cleaning, or both from our trained Canadian team. 3-minute form, reply in about 30 minutes, no commitment.',
  path: '/get-a-quote',
})

export default function GetAQuotePage() {
  return (
    // QuotePageContent reads ?service=&from=&to=&size= from the hero card
    <Suspense fallback={<div className="min-h-screen mesh-bg" />}>
      <QuotePageContent />
    </Suspense>
  )
}
