import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>Care Beyond the Visit</h3>
          <p>
            Hospice education, family guidance, and compassionate support.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <ul className="footer-links">
            <li><Link to="/about">About Hospice</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/resources">Resources</Link></li>
            <li><Link to="/blog">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4>Take Action</h4>
          <ul className="footer-links">
            <li><Link to="/screener">Eligibility Screener</Link></li>
            <li><Link to="/refer">Refer a Patient</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          Support. Clarity. Compassion.
        </p>
      </div>
    </footer>
  )
}