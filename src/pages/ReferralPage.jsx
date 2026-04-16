import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'

const initialForm = {
  referrerName: '',
  organization: '',
  phone: '',
  email: '',
  patientName: '',
  relationship: '',
  city: '',
  notes: ''
}

export default function ReferralPage() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log('Referral submitted:', form)
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <>
      <section className="page-hero">
        <div className="container narrow">
          <SectionTitle
            eyebrow="Referral"
            title="Refer a patient"
            text="Use this form for referral requests or follow-up from your team."
          />
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="notice-box">
            <strong>Important:</strong> This demo form is not a secure healthcare intake system. Replace it with a secure process before collecting protected or sensitive health information.
          </div>

          {submitted && (
            <div className="success-box">
              Referral request submitted successfully.
            </div>
          )}

          <form className="form-card" onSubmit={handleSubmit}>
            <label>
              Referrer Name
              <input name="referrerName" value={form.referrerName} onChange={handleChange} required />
            </label>

            <label>
              Organization
              <input name="organization" value={form.organization} onChange={handleChange} />
            </label>

            <label>
              Phone
              <input name="phone" value={form.phone} onChange={handleChange} required />
            </label>

            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} />
            </label>

            <label>
              Patient Name
              <input name="patientName" value={form.patientName} onChange={handleChange} required />
            </label>

            <label>
              Relationship to Patient
              <input name="relationship" value={form.relationship} onChange={handleChange} />
            </label>

            <label>
              City
              <input name="city" value={form.city} onChange={handleChange} />
            </label>

            <label>
              Notes
              <textarea name="notes" rows="6" value={form.notes} onChange={handleChange} />
            </label>

            <button className="button button-primary" type="submit">
              Submit Referral
            </button>
          </form>
        </div>
      </section>
    </>
  )
}