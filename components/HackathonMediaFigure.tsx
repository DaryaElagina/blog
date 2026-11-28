'use client'

import { useState } from 'react'
import Image from 'next/image'
import VisualLightbox from '@/components/VisualLightbox'
import type { HackathonProjectMedia } from '@/data/hackathonProjects'
import type { PortfolioDocument } from '@/data/portfolioDocuments'

export default function HackathonMediaFigure({
  item,
  gallery,
  logo = false,
}: {
  item: HackathonProjectMedia
  gallery: HackathonProjectMedia[]
  logo?: boolean
}) {
  const [open, setOpen] = useState(false)
  const images: PortfolioDocument[] = gallery.map((image) => ({
    id: image.src,
    title: image.alt,
    detail: image.caption ?? '',
    pages: [image.src],
    thumbnail: image.src,
  }))
  return (
    <figure className={logo ? 'max-w-44' : item.height > item.width ? 'max-w-sm' : 'max-w-2xl'}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Увеличить изображение: ${item.alt}`}
        className={
          logo
            ? 'inline-block max-w-full cursor-zoom-in bg-white p-2'
            : 'inline-block max-w-full cursor-zoom-in'
        }
      >
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className="block h-auto max-w-full"
        />
      </button>
      {item.caption && (
        <figcaption className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
          {item.caption}
        </figcaption>
      )}
      {open && (
        <VisualLightbox
          items={images}
          initialIndex={Math.max(
            0,
            gallery.findIndex((image) => image.src === item.src)
          )}
          onClose={() => setOpen(false)}
        />
      )}
    </figure>
  )
}
