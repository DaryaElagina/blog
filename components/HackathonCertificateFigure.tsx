'use client'

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react'
import VisualLightbox from '@/components/VisualLightbox'
import type { PortfolioDocument } from '@/data/portfolioDocuments'

export default function HackathonCertificateFigure({ item }: { item: PortfolioDocument }) {
  const [open, setOpen] = useState(false)

  return (
    <figure className="mt-9 max-w-xs">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Увеличить документ: ${item.title}`}
        className="inline-block max-w-full cursor-zoom-in"
      >
        <img
          src={item.pages[0]}
          alt={item.title}
          loading="lazy"
          className="block h-auto max-w-full"
        />
      </button>
      <figcaption className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
        {item.title} · {item.detail}
      </figcaption>
      {open && <VisualLightbox items={[item]} initialIndex={0} onClose={() => setOpen(false)} />}
    </figure>
  )
}
