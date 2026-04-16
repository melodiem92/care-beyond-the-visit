import SectionTitle from '../components/SectionTitle'
import CardGrid from '../components/CardGrid'
import CTASection from '../components/CTASection'
import { services } from '../data'

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <SectionTitle
            eyebrow="Services"
            title="Hospice support services"
            text="Services vary by patient need and care plan, but hospice support often includes the following areas."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CardGrid items={services} />
        </div>
      </section>

      <CTASection
        title="Need help understanding which services may fit your family’s needs?"
        text="Contact us for guidance and support."
      />
    </>
  )
}