import CTASection from '../components/CTASection'
import SectionTitle from '../components/SectionTitle'

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container narrow">
          <SectionTitle
            eyebrow="About hospice"
            title="What hospice means"
            text="Hospice focuses on comfort, dignity, quality of life, and support for both patients and families."
          />
        </div>
      </section>

      <section className="section">
        <div className="container narrow prose">
          <p>
            Hospice care is centered on comfort and support when someone is facing a serious illness and the focus turns toward quality of life.
          </p>
          <p>
            Hospice is not about giving up. It is about surrounding patients and families with compassionate care, clear guidance, and support that honors their goals and wishes.
          </p>
          <p>
            Depending on the care plan, hospice may include nursing support, emotional support, help for caregivers, and education about what to expect.
          </p>
        </div>
      </section>

      <CTASection
        title="Have questions about whether hospice may be appropriate?"
        text="A conversation with the team can help clarify next steps."
      />
    </>
  )
}