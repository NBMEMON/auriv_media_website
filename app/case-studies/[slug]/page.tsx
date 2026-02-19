import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { caseStudies } from '@/data/case-studies'
import { CaseStudyContent } from './case-study-content'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const study = caseStudies.find((s) => s.slug === slug)

  if (!study) {
    return { title: 'Case Study Not Found' }
  }

  return {
    title: `${study.clientName} — Case Study`,
    description: study.clientOverview,
    openGraph: {
      title: `${study.clientName} — Case Study | Auriv Media`,
      description: study.clientOverview,
    },
  }
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const study = caseStudies.find((s) => s.slug === slug)

  if (!study) {
    notFound()
  }

  return <CaseStudyContent study={study} />
}
