import HackathonProjectPage from '@/components/HackathonProjectPage'
import hackathonProjects from '@/data/hackathonProjects'
import { genPageMetadata } from 'app/seo'
import { notFound } from 'next/navigation'

export const generateStaticParams = () => hackathonProjects.map(({ id }) => ({ slug: id }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = hackathonProjects.find((item) => item.id === slug)
  if (!project) return genPageMetadata({ title: 'Хакатон не найден' })
  return genPageMetadata({ title: project.title, description: project.summary })
}

export default async function HackathonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = hackathonProjects.find((item) => item.id === slug)
  if (!project) notFound()
  return <HackathonProjectPage project={project} />
}
