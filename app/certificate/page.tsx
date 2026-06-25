import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { getUserProgress } from '@/app/actions'
import { CHAPTERS_WITH_ASSIGNMENTS, TOTAL_ASSIGNMENTS } from '@/data/course'
import PrintButton from './PrintButton'

export default async function CertificatePage() {
  const user = await currentUser()
  if (!user) redirect('/sign-in')

  const progress = await getUserProgress()
  const completedSet = new Set(progress.map((r) => `${r.chapter_id}:${r.assignment_id}`))

  const completedChapters = CHAPTERS_WITH_ASSIGNMENTS.filter((ch) =>
    ch.assignments!.every((a) => completedSet.has(`${ch.id}:${a.id}`))
  ).length

  const isCourseComplete = completedChapters === CHAPTERS_WITH_ASSIGNMENTS.length
  const progressPercent = Math.round((progress.length / TOTAL_ASSIGNMENTS) * 100)

  const firstName = user.firstName || ''
  const lastName = user.lastName || ''
  const fullName = [firstName, lastName].filter(Boolean).join(' ') || user.emailAddresses[0].emailAddress.split('@')[0]

  const completionDate = isCourseComplete
    ? new Date(
        Math.max(...progress.map((r) => new Date(r.submitted_at).getTime()))
      ).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
    : null

  if (!isCourseComplete) {
    return (
      <main className="container" style={{ padding: '5rem 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '520px', margin: '0 auto' }}>
          <div style={{ fontSize: '48px', marginBottom: '1.5rem' }}>📋</div>
          <h1 style={{ fontSize: '2rem', color: 'var(--navy)', marginBottom: '1rem' }}>
            Course Not Yet Complete
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--grey-600)', marginBottom: '2rem', lineHeight: 1.7 }}>
            You&apos;ve completed <strong>{completedChapters} of {CHAPTERS_WITH_ASSIGNMENTS.length} chapters</strong> ({progressPercent}%).
            Finish all remaining assignments to unlock your certificate.
          </p>

          <div className="progress-bar" style={{ marginBottom: '2rem', maxWidth: '360px', margin: '0 auto 2rem' }}>
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>

          <a href="/course" className="btn btn-primary">
            Continue Course →
          </a>
        </div>
      </main>
    )
  }

  return (
    <main style={{ padding: '4rem 24px' }}>
      {/* Print button */}
      <div className="container no-print" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
        <a href="/course" className="btn btn-secondary" style={{ fontSize: '13px' }}>
          ← Back to Course
        </a>
        <PrintButton />
      </div>

      {/* Certificate */}
      <div
        className="certificate-card"
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: '#fff',
          border: '1px solid rgba(10,37,64,0.08)',
          borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow-md)',
          overflow: 'hidden',
        }}
      >
        {/* Certificate header band */}
        <div style={{
          background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%)',
          padding: '3rem 3.5rem 2.5rem',
          textAlign: 'center',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(27,108,200,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(27,108,200,0.1) 0%, transparent 40%)',
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Certificate of Completion
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '26px', color: '#fff', fontWeight: 600 }}>HeadsUpGuys</span>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '20px' }}>×</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '26px', color: '#fff', fontWeight: 600 }}>Iberian Pacific</span>
            </div>
          </div>
        </div>

        {/* Certificate body */}
        <div style={{ padding: '3.5rem', textAlign: 'center' }}>
          <p style={{ fontSize: '16px', color: 'var(--grey-600)', fontStyle: 'italic', marginBottom: '1.5rem' }}>
            This is to certify that
          </p>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            color: 'var(--navy)',
            fontWeight: 400,
            fontStyle: 'italic',
            marginBottom: '1.5rem',
            borderBottom: '2px solid var(--blue)',
            paddingBottom: '1.5rem',
            display: 'inline-block',
          }}>
            {fullName}
          </h2>

          <p style={{ fontSize: '16px', color: 'var(--grey-600)', marginBottom: '0.75rem' }}>
            has successfully completed
          </p>

          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.75rem',
            color: 'var(--navy)',
            marginBottom: '0.5rem',
            fontWeight: 600,
          }}>
            Financial Literacy for Mental Wellness
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--grey-600)', fontStyle: 'italic', marginBottom: '2rem' }}>
            A Course on Money, Stress, and Taking Back Control
          </p>

          {/* Stats */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
            padding: '1.5rem',
            background: 'var(--grey-100)',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '2.5rem',
            flexWrap: 'wrap',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--blue)' }}>6</div>
              <div style={{ fontSize: '12px', color: 'var(--grey-600)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>Chapters</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--blue)' }}>12</div>
              <div style={{ fontSize: '12px', color: 'var(--grey-600)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>Assignments</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--green)' }}>100%</div>
              <div style={{ fontSize: '12px', color: 'var(--grey-600)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>Complete</div>
            </div>
          </div>

          {/* Signatories */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '5rem', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '120px',
                height: '1px',
                background: 'var(--navy)',
                marginBottom: '8px',
                display: 'inline-block',
              }} />
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--navy)' }}>HeadsUpGuys</div>
              <div style={{ fontSize: '11px', color: 'var(--grey-400)', letterSpacing: '0.06em' }}>Mental Wellness</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '120px',
                height: '1px',
                background: 'var(--navy)',
                marginBottom: '8px',
                display: 'inline-block',
              }} />
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--navy)' }}>Iberian Pacific</div>
              <div style={{ fontSize: '11px', color: 'var(--grey-400)', letterSpacing: '0.06em' }}>Financial Services</div>
            </div>
          </div>

          {/* Completion date */}
          <div style={{ marginTop: '2.5rem', fontSize: '13px', color: 'var(--grey-400)' }}>
            Completed on <strong style={{ color: 'var(--grey-600)' }}>{completionDate}</strong>
          </div>
        </div>

        {/* Certificate footer */}
        <div style={{
          borderTop: '1px solid var(--grey-200)',
          padding: '1.25rem 3.5rem',
          background: 'var(--grey-100)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          fontSize: '12px',
          color: 'var(--grey-400)',
        }}>
          <span>headsupguys.org | iberianpacific.ca</span>
          <span>Financial Literacy for Mental Wellness · {new Date().getFullYear()}</span>
        </div>
      </div>
    </main>
  )
}
