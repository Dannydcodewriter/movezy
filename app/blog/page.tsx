import type { Metadata } from 'next'
import { pageMeta } from "@/lib/seo";
import BlogPageContent from './BlogPageContent'

export const metadata: Metadata = pageMeta({
  title: 'Moving & Cleaning Tips',
  description: 'Moving and cleaning guides, city tips, and money-saving advice from MOVEZY.',
  path: '/blog',
  // Sample articles only for now: hidden from Google until real posts exist
  noindex: true,
})

export default function BlogPage() {
  return <BlogPageContent />
}
