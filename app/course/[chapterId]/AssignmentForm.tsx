'use client'

import { useState, useTransition } from 'react'
import { submitAssignment } from '@/app/actions'
import type { Assignment } from '@/data/course'

interface Props {
  assignment: Assignment
  chapterId: string
  existingResponses?: Record<string, string>
}

export default function AssignmentForm({ assignment, chapterId, existingResponses }: Props) {
  const [isPending, startTransition] = useTransition()
  const [responses, setResponses] = useState<Record<string, string>>(existingResponses ?? {})
  const [submitted, setSubmitted] = useState(!!existingResponses && Object.keys(existingResponses).length > 0)
  const [error, setError] = useState<string | null>(null)

  const isComplete = assignment.questions.every((_, i) => (responses[String(i)] ?? '').trim().length > 0)

  function handleChange(index: number, value: string) {
    setResponses((prev) => ({ ...prev, [String(index)]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    startTransition(async () => {
      const result = await submitAssignment(chapterId, assignment.id, responses)
      if (result.error) {
        setError(result.error)
      } else {
        setSubmitted(true)
      }
    })
  }

  return (
    <div style={{
      background: submitted ? 'var(--green-pale)' : 'var(--blue-pale)',
      border: `1.5px solid ${submitted ? 'rgba(30,126,74,0.2)' : 'rgba(27,108,200,0.15)'}`,
      borderRadius: 'var(--radius)',
      padding: '2rem',
      marginBottom: '1.5rem',
    }}>
      {/* Assignment header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 700, color: submitted ? 'var(--green)' : 'var(--blue)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>
            {assignment.tag}
          </div>
          <h3 style={{ fontSize: '18px', color: 'var(--navy)', margin: 0, fontFamily: 'var(--font-display)' }}>
            {assignment.title}
          </h3>
        </div>
        {submitted && (
          <span className="badge-complete">✓ Submitted</span>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {assignment.questions.map((question, i) => (
            <div key={i}>
              <label style={{
                display: 'block',
                fontSize: '15px',
                fontWeight: 500,
                color: 'var(--navy)',
                marginBottom: '8px',
                lineHeight: 1.5,
              }}>
                <span style={{ color: 'var(--blue)', fontWeight: 700, marginRight: '6px' }}>
                  {i + 1}.
                </span>
                {question}
              </label>
              <textarea
                className="answer-textarea"
                value={responses[String(i)] ?? ''}
                onChange={(e) => handleChange(i, e.target.value)}
                placeholder="Write your response here..."
                rows={4}
                disabled={submitted}
                style={{ opacity: submitted ? 0.75 : 1 }}
              />
            </div>
          ))}
        </div>

        {error && (
          <p style={{ fontSize: '14px', color: '#c0392b', marginTop: '1rem', fontWeight: 500 }}>
            {error}
          </p>
        )}

        {!submitted && (
          <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!isComplete || isPending}
            >
              {isPending ? 'Saving…' : 'Submit Assignment'}
            </button>
            {!isComplete && (
              <span style={{ fontSize: '13px', color: 'var(--grey-600)' }}>
                Answer all questions to submit.
              </span>
            )}
          </div>
        )}

        {submitted && (
          <p style={{ fontSize: '14px', color: 'var(--green)', fontWeight: 600, marginTop: '1.25rem' }}>
            Your responses have been saved. You can review them above.
          </p>
        )}
      </form>
    </div>
  )
}
