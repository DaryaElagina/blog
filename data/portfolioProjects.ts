import projectProfiles from './projectProfiles'

const portfolioProjects = [
  ...projectProfiles.map(({ id, title, summary }) => ({ id, title, description: summary })),
  {
    id: 'hackathons',
    title: 'Хакатоны',
    description: 'Шесть лет и семь хакатонов с командой: задачи, моя роль и результаты участия.',
  },
  {
    id: 'guides',
    title: 'Практические руководства',
    description: 'Заметки и будущие пошаговые материалы о работе с данными и создании дашбордов.',
  },
]

export default portfolioProjects
