import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from '@/components/Link'
import HackathonCertificateFigure from '@/components/HackathonCertificateFigure'
import HackathonMediaFigure from '@/components/HackathonMediaFigure'
import { documentForHackathon } from '@/data/portfolioDocuments'
import type {
  HackathonProject,
  HackathonProjectMedia,
  HackathonStorySection,
} from '@/data/hackathonProjects'

function EditorialSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-gray-200 py-9 dark:border-gray-700">
      <h2 className="font-pixel-grid mb-5 text-2xl leading-tight tracking-tight sm:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-5 text-base leading-8 text-gray-700 sm:text-lg dark:text-gray-300">
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  )
}

function MediaFigures({
  items,
  gallery,
}: {
  items: HackathonProjectMedia[]
  gallery: HackathonProjectMedia[]
}) {
  if (items.length === 0) return null

  return (
    <div className="mt-8 space-y-9">
      {items.map((item) => (
        <HackathonMediaFigure key={item.src} item={item} gallery={gallery} />
      ))}
    </div>
  )
}

export default function HackathonProjectPage({ project }: { project: HackathonProject }) {
  const mediaFor = (placement: HackathonProjectMedia['placement']) =>
    project.media?.filter((item) => item.placement === placement) ?? []
  const imageGallery = project.media?.filter((item) => item.placement !== 'logo') ?? []
  const storySections: HackathonStorySection[] = project.storySections ?? [
    { title: 'Постановка задачи', paragraphs: project.task },
    { title: 'Решение команды', paragraphs: project.concept, mediaPlacement: 'concept' },
    { title: 'Команда', showMembers: true, mediaPlacement: 'team' },
    { title: 'Мой вклад', paragraphs: project.contribution ?? [] },
    { title: 'Что было реализовано', showFeatures: true, mediaPlacement: 'features' },
    { title: 'Результат участия', showOutcome: true, showDocument: true, mediaPlacement: 'result' },
  ]

  return (
    <div className="py-10 sm:py-16">
      <nav aria-label="Путь по сайту" className="mb-9 text-sm text-gray-500 dark:text-gray-400">
        <Link href="/hackathons/" className="hover:text-primary-600 dark:hover:text-primary-400">
          Хакатоны
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span aria-current="page">{project.title}</span>
      </nav>

      <header className="border-b border-gray-200 pb-9 dark:border-gray-700">
        <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="text-primary-600 dark:text-primary-400 font-medium tracking-[0.16em] uppercase">
            {project.event}
          </span>
          <span className="text-gray-500 dark:text-gray-400">{project.team}</span>
          {(project.prize || project.finalist) && (
            <span className="border-primary-500 text-primary-700 dark:text-primary-300 border-l-2 pl-3 font-semibold">
              {project.result}
            </span>
          )}
        </div>
        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10">
          <div>
            <h1 className="font-pixel-grid max-w-4xl text-4xl leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.7rem]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl dark:text-gray-300">
              {project.summary}
            </p>
          </div>
          <span className="font-pixel-grid text-primary-600 dark:text-primary-400 text-5xl leading-none md:text-6xl">
            {project.year}
          </span>
        </div>
      </header>

      <div className="grid gap-10 pt-9 xl:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] xl:gap-12">
        <aside className="text-sm leading-7 text-gray-600 dark:text-gray-400">
          {mediaFor('logo').map((item) => (
            <div key={item.src} className="border-b border-gray-200 pb-6 dark:border-gray-700">
              <HackathonMediaFigure item={item} gallery={[item]} logo />
            </div>
          ))}
          <div className="border-b border-gray-200 pb-6 dark:border-gray-700">
            <h2 className="mb-2 font-medium tracking-wide text-gray-900 uppercase dark:text-gray-100">
              Моя роль
            </h2>
            <p>{project.role}</p>
          </div>
          <div className="border-b border-gray-200 py-6 dark:border-gray-700">
            <h2 className="mb-3 font-medium tracking-wide text-gray-900 uppercase dark:text-gray-100">
              Постановщик задачи
            </h2>
            <div
              className={
                project.taskSetter.logoOnDark
                  ? 'mb-3 inline-flex max-w-full items-center bg-[#281546] px-3 py-2'
                  : 'mb-3 inline-flex max-w-full items-center'
              }
            >
              <Image
                src={project.taskSetter.logo}
                alt={`Логотип: ${project.taskSetter.name}`}
                width={project.taskSetter.logoWidth}
                height={project.taskSetter.logoHeight}
                className="h-auto max-h-20 w-auto max-w-full object-contain"
              />
            </div>
            <p className="font-medium text-gray-900 dark:text-gray-100">
              {project.taskSetter.name}
            </p>
            <p className="mt-1">{project.taskSetter.sphere}</p>
          </div>
          <div className="border-b border-gray-200 py-6 dark:border-gray-700">
            <h2 className="mb-2 font-medium tracking-wide text-gray-900 uppercase dark:text-gray-100">
              Результат
            </h2>
            <p
              className={
                project.prize || project.finalist
                  ? 'font-pixel-grid text-primary-600 dark:text-primary-400 text-2xl leading-tight'
                  : ''
              }
            >
              {project.result}
            </p>
          </div>
          <div className="border-b border-gray-200 py-6 dark:border-gray-700">
            <h2 className="mb-2 font-medium tracking-wide text-gray-900 uppercase dark:text-gray-100">
              Технологии команды
            </h2>
            <ul>
              {project.stack.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          {project.links.length > 0 && (
            <div className="border-b border-gray-200 py-6 dark:border-gray-700">
              <h2 className="mb-2 font-medium tracking-wide text-gray-900 uppercase dark:text-gray-100">
                Материалы
              </h2>
              <ul className="space-y-2">
                {project.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      {item.label} ↗
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link
            href="/hackathons/"
            className="text-primary-600 dark:text-primary-400 mt-6 inline-block hover:underline"
          >
            Все хакатоны
          </Link>
        </aside>

        <div className="max-w-[72ch] min-w-0">
          {storySections.map((section) => (
            <EditorialSection key={section.title} title={section.title}>
              {section.paragraphs && <Paragraphs items={section.paragraphs} />}
              {section.bullets && (
                <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-8 text-gray-700 sm:text-lg dark:text-gray-300">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {section.conclusion && (
                <p className="mt-5 text-base leading-8 text-gray-700 sm:text-lg dark:text-gray-300">
                  {section.conclusion}
                </p>
              )}
              {section.showMembers && (
                <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {project.members.map((member) => (
                    <li
                      key={member.name}
                      className="border-l-2 border-gray-200 pl-4 dark:border-gray-700"
                    >
                      <p className="text-base font-medium text-gray-900 dark:text-gray-100">
                        {member.name}
                        {member.captain && (
                          <span className="text-primary-600 dark:text-primary-400 ml-2 text-sm font-normal">
                            капитан
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{member.role}</p>
                    </li>
                  ))}
                </ul>
              )}
              {section.showFeatures && (
                <ul className="space-y-4 text-base leading-8 text-gray-700 sm:text-lg dark:text-gray-300">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="border-primary-200 dark:border-primary-800 border-l-2 pl-5"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
              {section.showOutcome && (
                <p className="text-base leading-8 text-gray-700 sm:text-lg dark:text-gray-300">
                  {project.outcome}
                </p>
              )}
              {section.mediaPlacement && (
                <MediaFigures items={mediaFor(section.mediaPlacement)} gallery={imageGallery} />
              )}
              {section.showDocument && (
                <>
                  {documentForHackathon(project.id).map((item) => (
                    <HackathonCertificateFigure key={item.id} item={item} />
                  ))}
                </>
              )}
            </EditorialSection>
          ))}
        </div>
      </div>
    </div>
  )
}
