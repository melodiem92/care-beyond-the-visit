import SectionTitle from '../components/SectionTitle'
import EventCard from '../components/EventCard'
import CTASection from '../components/CTASection'
import { events } from '../data'

export default function EventsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <SectionTitle
            eyebrow="Events"
            title="Community events and family education"
            text="Use this page for workshops, information sessions, support events, and community outreach."
          />
        </div>
      </section>

      <section className="section">
        <div className="container card-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <CTASection
        title="Want to stay informed about future events?"
        text="Use the contact form to request updates or event information."
      />
    </>
  )
}