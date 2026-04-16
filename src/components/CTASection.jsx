import { Link } from 'react-router-dom'

export default function CTASection({
  title,
  text,
  buttonLabel = 'Contact Us',
  buttonTo = '/contact'
}) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link to={buttonTo} className="button button-primary">
          {buttonLabel}
        </Link>
      </div>
    </section>
  )
}