import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  preferredContact: 'Phone',
  message: ''
}

export default function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log('Inquiry submitted:', form)
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <>
      <section className="page-hero">
        <div className="container narrow">
          <SectionTitle
            eyebrow="Contact"
            title="We are here to help"
            text="Tell us a little about your situation and a member of the team can follow up."
          />
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="notice-box">
            <strong>Important:</strong> This demo form currently logs submissions in the browser console only. Replace with a secure intake workflow before collecting real patient information.
          </div>

          {submitted && (
            <div className="success-box">
              Thank you. Your request has been submitted.
            </div>
          )}

          <form className="form-card" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>

            <label>
              Phone
              <input name="phone" value={form.phone} onChange={handleChange} required />
            </label>

            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </label>

            <label>
              Preferred Contact Method
              <select name="preferredContact" value={form.preferredContact} onChange={handleChange}>
                <option>Phone</option>
                <option>Email</option>
              </select>
            </label>

            <label>
              How can we help?
              <textarea
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>

            <button className="button button-primary" type="submit">
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>
    </>
  )
}