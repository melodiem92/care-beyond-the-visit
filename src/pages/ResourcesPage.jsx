import CTASection from '../components/CTASection'
import SectionTitle from '../components/SectionTitle'
import { resources } from '../data'

export default function ResourcesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <SectionTitle
            eyebrow="Family resources"
            title="Resources for families and caregivers"
            text="Simple educational tools to help families understand care options and prepare for important conversations."
          />
        </div>
      </section>

      <section className="section">
        <div className="container resource-list">
          {resources.map((item) => (
            <div className="resource-item" key={item}>
              <h3>{item}</h3>
              <p>
                This resource can be offered as a PDF, blog article, checklist, or email follow-up item.
              </p>
              <button className="button button-secondary" type="button">
                Download Resource
              </button>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="Want help choosing the right information for your family?"
        text="Speak with our team for more guidance."
      />
    </>
  )
}