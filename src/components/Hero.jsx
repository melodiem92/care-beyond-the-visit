import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Hospice education & family guidance</p>
          <h1>Support, clarity, and compassion beyond the visit</h1>
          <p className="hero-text">
            We help individuals and families better understand hospice, navigate difficult moments, and take the next step with confidence and care.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="button button-primary">
              Request Support
            </Link>
            <Link to="/screener" className="button button-secondary">
              Take the Screener
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <h3>How we help families</h3>
          <ul>
            <li>Clear hospice education</li>
            <li>Family guidance and support</li>
            <li>Help understanding next steps</li>
            <li>Compassion-centered resources</li>
          </ul>
        </div>
      </div>
    </section>
  )
}