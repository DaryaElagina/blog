import Image from 'next/image'
import Link from '@/components/Link'
import hackathonMedia from '@/data/hackathonMedia'
import hackathonProjects from '@/data/hackathonProjects'
import DocumentCarousel from '@/components/DocumentCarousel'
import { hackathonDocuments } from '@/data/portfolioDocuments'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Хакатоны',
  description: 'Шесть лет, семь хакатонов и история команды от Sila_Vetra до IronBee.',
})

export default function Hackathons() {
  return (
    <div className="py-10 sm:py-16">
      <header className="border-b border-gray-200 pb-10 sm:pb-14 dark:border-gray-700">
        <p className="text-primary-600 dark:text-primary-400 mb-4 text-sm font-medium tracking-[0.18em] uppercase">
          Команда и задачи
        </p>
        <h1 className="font-pixel-grid text-5xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Хакатоны
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl dark:text-gray-300">
          С 2021 года мы возвращаемся к задачам, для которых за короткое время нужно понять
          предметную область, собрать решение и объяснить его другим. Здесь собрана история семи
          проектов команды.
        </p>
      </header>

      <section
        aria-labelledby="team-story"
        className="grid gap-8 border-b border-gray-200 py-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-12 dark:border-gray-700"
      >
        <div>
          <p className="text-primary-600 dark:text-primary-400 text-sm font-medium tracking-[0.16em] uppercase">
            История команды
          </p>
          <h2 id="team-story" className="font-pixel-grid mt-3 text-3xl leading-tight sm:text-4xl">
            От Sila_Vetra до IronBee
          </h2>
          {hackathonMedia.teamLogo && (
            <Image
              src={hackathonMedia.teamLogo.src}
              alt={hackathonMedia.teamLogo.alt}
              width={240}
              height={120}
              className="mt-7 h-auto max-h-24 w-auto"
            />
          )}
        </div>
        <div className="min-w-0">
          <div className="max-w-[70ch] space-y-5 text-base leading-8 text-gray-700 sm:text-lg dark:text-gray-300">
            <p>
              Мы начали участвовать в хакатонах в 2021 году, когда жили в Иннополисе. Название
              Sila_Vetra появилось благодаря его ветреной погоде. После переезда в Казань команда
              стала IronBee — нам понравилось созвучие с R&apos;n&apos;B.
            </p>
            <p>
              Мы с Тарасом остаёмся в команде с первого года. Состав участников менялся, как и темы
              задач: от обезличивания документов до расчётов для производства и анализа
              репозиториев. Моей постоянной зоной ответственности были аналитическая работа,
              сопроводительная документация и подготовка презентаций.
            </p>
          </div>
        </div>
        {hackathonMedia.teamPhoto && (
          <figure className="mt-2 min-w-0 md:col-span-2">
            <Image
              src={hackathonMedia.teamPhoto.src}
              alt={hackathonMedia.teamPhoto.alt}
              width={2560}
              height={1707}
              className="h-auto w-full"
              priority
            />
            {hackathonMedia.teamPhoto.caption && (
              <figcaption className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
                {hackathonMedia.teamPhoto.caption}
              </figcaption>
            )}
          </figure>
        )}
      </section>

      <section
        aria-label="Участие и результаты"
        className="grid grid-cols-2 gap-x-5 gap-y-8 border-b border-gray-200 py-10 sm:grid-cols-4 dark:border-gray-700"
      >
        {[
          { value: '6', label: 'лет участия' },
          { value: '7', label: 'хакатонов' },
          { value: '6', label: 'финалов' },
          { value: '3', label: 'призовых места' },
        ].map((item) => (
          <div key={item.label} className="min-w-0">
            <p className="font-pixel-grid text-primary-600 dark:text-primary-400 text-5xl leading-none sm:text-6xl">
              {item.value}
            </p>
            <p className="mt-3 text-sm leading-5 text-gray-600 sm:text-base dark:text-gray-400">
              {item.label}
            </p>
          </div>
        ))}
      </section>

      <section aria-labelledby="hackathon-timeline" className="pt-12 sm:pt-16">
        <div className="mb-9 flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="hackathon-timeline"
            className="font-pixel-grid text-3xl tracking-tight sm:text-4xl"
          >
            По годам
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">От новых проектов к первым</p>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700">
          {hackathonProjects.map((project) => (
            <article
              key={project.id}
              className="grid gap-4 border-b border-gray-200 py-9 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] sm:gap-9 sm:py-11 dark:border-gray-700"
            >
              <div className="flex items-baseline gap-3 sm:block">
                <span className="font-pixel-grid text-4xl leading-none tracking-tight text-gray-400 sm:text-5xl dark:text-gray-500">
                  {project.year}
                </span>
                <span className="text-sm text-gray-500 sm:mt-3 sm:block dark:text-gray-400">
                  {project.team}
                </span>
              </div>
              <div
                className={
                  project.prize || project.finalist
                    ? 'border-primary-500 dark:border-primary-400 min-w-0 border-l-2 pl-5'
                    : 'min-w-0'
                }
              >
                <div
                  className={
                    project.timelineMedia
                      ? 'grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,13rem)] lg:items-start'
                      : ''
                  }
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                      <span className="text-gray-500 dark:text-gray-400">{project.event}</span>
                      <span
                        className={
                          project.prize || project.finalist
                            ? 'text-primary-600 dark:text-primary-400 text-base font-semibold'
                            : 'text-gray-600 dark:text-gray-300'
                        }
                      >
                        {project.result}
                      </span>
                    </div>
                    <h3 className="font-pixel-grid mt-3 text-2xl leading-tight tracking-tight sm:text-3xl">
                      <Link
                        href={`/hackathons/${project.id}/`}
                        className="hover:text-primary-600 dark:hover:text-primary-400"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-3 max-w-[70ch] text-base leading-7 text-gray-600 dark:text-gray-300">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                      <span className="text-gray-500 dark:text-gray-400">
                        Моя роль: {project.role}
                      </span>
                      <Link
                        href={`/hackathons/${project.id}/`}
                        className="text-primary-600 dark:text-primary-400 font-medium hover:underline"
                      >
                        О проекте →
                      </Link>
                    </div>
                  </div>
                  {project.timelineMedia && (
                    <figure className="min-w-0">
                      <Image
                        src={project.timelineMedia.src}
                        alt={project.timelineMedia.alt}
                        width={520}
                        height={360}
                        className="h-auto w-full"
                      />
                      {project.timelineMedia.caption && (
                        <figcaption className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                          {project.timelineMedia.caption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section
        aria-labelledby="hackathon-documents"
        className="border-t border-gray-200 pt-12 sm:pt-16 dark:border-gray-700"
      >
        <h2
          id="hackathon-documents"
          className="font-pixel-grid mb-4 text-3xl tracking-tight sm:text-4xl"
        >
          Дипломы и сертификаты
        </h2>
        <p className="mb-8 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
          Документы об участии и результатах команды за шесть лет.
        </p>
        <DocumentCarousel items={hackathonDocuments} />
      </section>
    </div>
  )
}
