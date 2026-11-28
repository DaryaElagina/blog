'use client'

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from 'react'
import VisualLightbox from '@/components/VisualLightbox'
import type { PortfolioDocument } from '@/data/portfolioDocuments'

export default function DocumentCarousel({ items }: { items: PortfolioDocument[] }) {
  const rail = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  if (items.length === 0) return null

  return (
    <div className="not-prose min-w-0">
      <div className="mb-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => rail.current?.scrollBy({ left: -320, behavior: 'smooth' })}
          aria-label="Листать документы влево"
          className="hover:text-primary-600 dark:hover:text-primary-400 border-b border-gray-300 px-3 py-1 text-xl dark:border-gray-600"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => rail.current?.scrollBy({ left: 320, behavior: 'smooth' })}
          aria-label="Листать документы вправо"
          className="hover:text-primary-600 dark:hover:text-primary-400 border-b border-gray-300 px-3 py-1 text-xl dark:border-gray-600"
        >
          →
        </button>
      </div>
      <div
        ref={rail}
        tabIndex={0}
        aria-label="Документы. Используйте стрелки влево и вправо для прокрутки"
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            rail.current?.scrollBy({
              left: event.key === 'ArrowLeft' ? -320 : 320,
              behavior: 'smooth',
            })
          }
        }}
        className="document-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-scroll pb-4"
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            className="group w-44 shrink-0 snap-start text-left sm:w-52"
            aria-label={`Открыть документ: ${item.title}`}
          >
            <span className="flex h-56 items-center justify-center overflow-hidden bg-gray-100 p-2 dark:bg-gray-800">
              <img
                src={item.thumbnail}
                alt=""
                loading="lazy"
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </span>
            <span className="mt-3 block text-sm leading-5 font-medium text-gray-900 dark:text-gray-100">
              {item.title}
            </span>
            <span className="mt-1 block text-xs leading-5 text-gray-500 dark:text-gray-400">
              {item.detail}
              {item.pages.length > 1 && ` · ${item.pages.length} страницы`}
            </span>
          </button>
        ))}
      </div>
      {active !== null && (
        <VisualLightbox items={items} initialIndex={active} onClose={() => setActive(null)} />
      )}
    </div>
  )
}
