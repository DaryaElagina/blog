import DocumentCarousel from '@/components/DocumentCarousel'
import { educationDocuments } from '@/data/portfolioDocuments'

export default function EducationDocuments() {
  return (
    <section className="not-prose mt-14 border-t border-gray-200 pt-10 dark:border-gray-700">
      <h2 className="font-pixel-grid mb-4 text-3xl leading-tight tracking-tight sm:text-4xl">
        Образование и профессиональное развитие
      </h2>
      <p className="mb-6 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
        Диплом о профессиональной переподготовке и сертификаты по аналитике, статистике и смежным
        направлениям.
      </p>
      <DocumentCarousel items={educationDocuments} />
    </section>
  )
}
