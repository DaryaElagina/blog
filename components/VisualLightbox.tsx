'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { PortfolioDocument } from '@/data/portfolioDocuments'

export default function VisualLightbox({
  items,
  initialIndex,
  onClose,
}: {
  items: PortfolioDocument[]
  initialIndex: number
  onClose: () => void
}) {
  const [active, setActive] = useState(initialIndex)
  const [page, setPage] = useState(0)
  const [zoom, setZoom] = useState(1)
  const touchStart = useRef<number | null>(null)

  function move(direction: number) {
    const nextPage = page + direction
    if (nextPage >= 0 && nextPage < items[active].pages.length) {
      setPage(nextPage)
    } else {
      const next = (active + direction + items.length) % items.length
      setActive(next)
      setPage(direction > 0 ? 0 : items[next].pages.length - 1)
    }
    setZoom(1)
  }

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') move(1)
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === '+' || event.key === '=') setZoom((value) => Math.min(3, value + 0.5))
      if (event.key === '-') setZoom((value) => Math.max(1, value - 0.5))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Просмотр: ${items[active].title}`}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white"
      onClick={onClose}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const distance = event.changedTouches[0].clientX - touchStart.current
        if (Math.abs(distance) > 70) move(distance < 0 ? 1 : -1)
        touchStart.current = null
      }}
    >
      <div
        className="flex shrink-0 flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div>
          <p className="text-sm font-medium">{items[active].title}</p>
          <p className="text-xs text-gray-300">
            {items[active].detail} · {page + 1} / {items[active].pages.length}
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <button
            type="button"
            onClick={() => setZoom((value) => Math.max(1, value - 0.5))}
            aria-label="Уменьшить"
            disabled={zoom === 1}
          >
            −
          </button>
          <span aria-live="polite">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((value) => Math.min(3, value + 0.5))}
            aria-label="Увеличить"
            disabled={zoom === 3}
          >
            +
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр"
            className="ml-3 text-2xl leading-none"
          >
            ×
          </button>
        </div>
      </div>
      <div
        className="flex min-h-0 flex-1 items-center gap-2 px-2 pb-4 sm:gap-4 sm:px-4"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Предыдущая страница или изображение"
          className="shrink-0 px-2 py-5 text-2xl"
        >
          ‹
        </button>
        <div
          className={
            zoom === 1
              ? 'flex h-full min-w-0 flex-1 items-center justify-center overflow-auto'
              : 'h-full min-w-0 flex-1 overflow-auto'
          }
          key={`${active}-${page}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <img
            src={items[active].pages[page]}
            alt={`${items[active].title}, страница ${page + 1}`}
            className="mx-auto h-auto object-contain"
            style={{
              maxWidth: zoom === 1 ? '100%' : 'none',
              maxHeight: zoom === 1 ? '100%' : 'none',
              width: zoom === 1 ? 'auto' : `${zoom * 100}%`,
            }}
          />
        </div>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Следующая страница или изображение"
          className="shrink-0 px-2 py-5 text-2xl"
        >
          ›
        </button>
      </div>
    </div>,
    document.body
  )
}
