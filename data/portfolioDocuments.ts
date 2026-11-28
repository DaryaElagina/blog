export type PortfolioDocument = {
  id: string
  title: string
  detail: string
  pages: string[]
  thumbnail: string
}

const root = '/static/images/documents'

function document(id: string, title: string, detail: string, pageCount = 1): PortfolioDocument {
  return {
    id,
    title,
    detail,
    pages: Array.from({ length: pageCount }, (_, index) => `${root}/${id}-${index + 1}.webp`),
    thumbnail: `${root}/${id}-1-thumb.webp`,
  }
}

export const hackathonDocuments = [
  document('lct-2021-second-place', 'ЛЦТ — второе место', '2021'),
  document('lct-2022-finalist', 'ЛЦТ — финалист', '2022'),
  document('mch-2022-finalist', 'Moscow City Hack — финалист', '2022'),
  document('lct-2023-third-place', 'ЛЦТ — третье место', '2023'),
  document('lct-2024-finalist', 'ЛЦТ — топ-10', '2024'),
  document('lct-2025-prize', 'ЛЦТ — призёр', '2025'),
  document('lct-2026-participant', 'ЛЦТ — участник', '2026'),
]

export const educationDocuments = [
  document(
    'data-science-retraining',
    'Специалист по Data Science',
    'Яндекс Практикум · 300 часов',
    2
  ),
  document('sber-studre-internship', 'Виртуальная стажировка Data Science', 'Сбер × STUDRE'),
  document('netology-sql', 'SQL и работа с базами данных', 'Нетология'),
  document('netology-data-visualization', 'Визуализация данных', 'Нетология'),
  document('stepik-statistics-1', 'Основы статистики · часть 1', 'Stepik'),
  document('stepik-statistics-2', 'Основы статистики · часть 2', 'Stepik'),
  document('stepik-statistics-3', 'Основы статистики · часть 3', 'Stepik'),
  document('ab-week', 'A/B Week', 'Школа анализа данных'),
  document('stepik-internet-marketing', 'Основы интернет-маркетинга', 'Stepik'),
  document('mimo-web-development', 'Web Development', 'Mimo'),
]

export function documentForHackathon(id: string): PortfolioDocument[] {
  const documentId: Record<string, string> = {
    'lct-2021-incognito': 'lct-2021-second-place',
    'lct-2022-production-niches': 'lct-2022-finalist',
    'mch-2022-news': 'mch-2022-finalist',
    'lct-2023-cost-calculator': 'lct-2023-third-place',
    'lct-2024-fitness': 'lct-2024-finalist',
    'lct-2025-arkhip': 'lct-2025-prize',
    'lct-2026-repo-health': 'lct-2026-participant',
  }
  return hackathonDocuments.filter((item) => item.id === documentId[id])
}
