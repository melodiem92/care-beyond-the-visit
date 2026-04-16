import { useMemo, useState } from 'react'
import SectionTitle from '../components/SectionTitle'

const questions = [
  'Has your loved one had repeated hospital visits, ER visits, or serious infections in recent months?',
  'Has your loved one become noticeably weaker or more dependent on others for daily care?',
  'Has there been significant weight loss, reduced appetite, or increasing fatigue?',
  'Is your loved one spending more time in bed, sleeping more, or becoming less active?',
  'Has a doctor ever mentioned hospice, comfort-focused care, or declining condition?',
  'Are pain or symptoms becoming harder to manage?',
  'Is the family looking for more support, guidance, or help caring for a loved one at home?'
]

const scoreMap = {
  yes: 2,
  unsure: 1,
  no: 0
}

export default function ScreenerPage() {
  const [answers, setAnswers] = useState(Array(questions.length).fill(''))
  const [submitted, setSubmitted] = useState(false)

  const score = useMemo(() => {
    return answers.reduce((total, answer) => total + (scoreMap[answer] || 0), 0)
  }, [answers])

  const result = useMemo(() => {
    if (!submitted) return null
    if (score >= 10) {
      return {
        heading: 'A hospice consultation may be helpful soon',
        text:
          'Based on your responses, it may be helpful to speak with a care team soon. This is not a diagnosis or eligibility determination, but it suggests that a conversation may be worthwhile.'
      }
    }
    if (score >= 6) {
      return {
        heading: 'A care conversation may be helpful',
        text:
          'Your answers suggest it may be useful to talk through available support options and whether hospice may be appropriate.'
      }
    }
    return {
      heading: 'More information may be helpful at this stage',
      text:
        'Based on your responses, hospice may not be the next step right now, but learning more and speaking with a team can still be useful.'
    }
  }, [score, submitted])

  function updateAnswer(index, value) {
    const next = [...answers]
    next[index] = value
    setAnswers(next)
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <section className="page-hero">
        <div className="container narrow">
          <SectionTitle
            eyebrow="Eligibility screener"
            title="Could a hospice consultation be helpful?"
            text="This screener is for general guidance only. It does not diagnose, approve, or determine eligibility for hospice services."
          />
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          {submitted && result && (
            <div className="result-box">
              <p className="eyebrow">Your result</p>
              <h3>{result.heading}</h3>
              <p>{result.text}</p>
              <p><strong>Score:</strong> {score}</p>
              <a href="#/contact" className="button button-primary">
                Request a Conversation
              </a>
            </div>
          )}

          <form className="form-card" onSubmit={handleSubmit}>
            {questions.map((question, index) => (
              <fieldset key={question} className="question-block">
                <legend>{index + 1}. {question}</legend>

                <label>
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value="yes"
                    checked={answers[index] === 'yes'}
                    onChange={(e) => updateAnswer(index, e.target.value)}
                  />
                  Yes
                </label>

                <label>
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value="unsure"
                    checked={answers[index] === 'unsure'}
                    onChange={(e) => updateAnswer(index, e.target.value)}
                  />
                  Not sure
                </label>

                <label>
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value="no"
                    checked={answers[index] === 'no'}
                    onChange={(e) => updateAnswer(index, e.target.value)}
                  />
                  No
                </label>
              </fieldset>
            ))}

            <button className="button button-primary" type="submit">
              See My Result
            </button>
          </form>
        </div>
      </section>
    </>
  )
}