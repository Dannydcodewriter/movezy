import type { Metadata } from 'next'
import { pageMeta } from "@/lib/seo";
import ReviewsPageContent from './ReviewsPageContent'

export const metadata: Metadata = pageMeta({
  title: 'Customer Reviews: Moving & Cleaning',
  description: 'Read verified reviews from real MOVEZY moving and cleaning customers across Canada, then get your own free quote in 30 minutes.',
  path: '/reviews',
})

export default function ReviewsPage() {
  return <ReviewsPageContent />
}
