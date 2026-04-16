export default function EventCard({ event }) {
  return (
    <article className="card event-card">
      <p className="card-meta">{event.date} • {event.time}</p>
      <h3>{event.title}</h3>
      <p><strong>Location:</strong> {event.location}</p>
      <p>{event.description}</p>
      <button className="button button-secondary" type="button">
        Learn More
      </button>
    </article>
  )
}