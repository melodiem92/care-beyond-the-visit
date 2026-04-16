import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import SectionTitle from '../components/SectionTitle'
import CardGrid from '../components/CardGrid'
import CTASection from '../components/CTASection'
import BlogCard from '../components/BlogCard'
import EventCard from '../components/EventCard'
import { services, blogPosts, events } from '../data'

const signs = [
  {
    title: 'You need clearer guidance',
    description: 'Families often need help understanding what hospice is, when it may be appropriate, and what to expect.'
  },
  {
    title: 'You are navigating a difficult transition',
    description: 'Serious illness can bring emotional, practical, and care-related decisions that feel overwhelming.'
  },
  {
    title: 'You want support with next steps',
    description: 'Compassionate guidance can help families move forward with more confidence, clarity, and peace.'
  }
]

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Understanding your options"
            title="You do not have to figure this out alone"
            text="Care Beyond the Visit is designed to offer calm, compassionate support through hospice education, family guidance, and helpful next-step resources."
          />
          <CardGrid items={signs} />
        </div>
      </section>

      <section className="section alt-section">
        <div className="container">
          <SectionTitle
            eyebrow="Support"
            title="Resources centered on clarity, comfort, and compassion"
          />
          <CardGrid items={services.slice(0, 3)} />
          <div className="center-top-gap">
            <Link to="/services" className="button button-secondary">
              View Support Services
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-column-grid">
          <div>
            <SectionTitle
              eyebrow="Latest guidance"
              title="Education and blog updates"
            />
            <div className="stack">
              {blogPosts.slice(0, 2).map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          <div>
            <SectionTitle
              eyebrow="Community support"
              title="Events and family outreach"
            />
            <div className="stack">
              {events.slice(0, 2).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure what kind of support may be needed right now?"
        text="Use the screener as a gentle starting point, or contact us directly for support and guidance."
        buttonLabel="Start the Screener"
        buttonTo="/screener"
      />
    </>
  )
}