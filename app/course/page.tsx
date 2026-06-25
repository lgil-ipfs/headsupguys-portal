import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { COURSE_CHAPTERS, CHAPTERS_WITH_ASSIGNMENTS, TOTAL_ASSIGNMENTS } from '@/data/course'
import { getUserProgress } from '@/app/actions'

export default async function CoursePage() {
  const user = await currentUser()
  if (!user) redirect('/sign-in')

  const firstName = user.firstName || user.emailAddresses[0].emailAddress.split('@')[0]
  const progress = await getUserProgress()

  // Build a set of completed assignment keys: "chapterId:assignmentId"
  const completedSet = new Set(progress.map((r) => `${r.chapter_id}:${r.assignment_id}`))

  // Count completed chapters (all assignments in a chapter submitted)
  const completedChapters = CHAPTERS_WITH_ASSIGNMENTS.filter((ch) =>
    ch.assignments!.every((a) => completedSet.has(`${ch.id}:${a.id}`))
  ).length

  const completedAssignments = progress.length
  const progressPercent = Math.round((completedAssignments / TOTAL_ASSIGNMENTS) * 100)
  const isCourseComplete = completedChapters === CHAPTERS_WITH_ASSIGNMENTS.length

  return (
    <main className="container" style={{ padding: '4rem 24px' }}>

      {/* Welcome */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--blue)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg, var(--blue), transparent)' }}></span>
          Financial Wellness Program
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--navy)', marginBottom: '1rem', fontWeight: 700 }}>
          Welcome back, <span style={{ fontStyle: 'italic', fontWeight: 400 }}>{firstName}.</span>
        </h1>
        <p style={{ fontSize: '17px', color: 'var(--grey-600)', maxWidth: '620px', lineHeight: 1.7, fontWeight: 300, marginBottom: '2.5rem' }}>
          This course is your guide to understanding money, stress, and how to take back control — at your own pace, in a safe space.
        </p>

        {/* Progress summary */}
        <div className="card" style={{ padding: '2rem', maxWidth: '560px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--grey-600)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                Your Progress
              </div>
              <div style={{ fontSize: '28px', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy)' }}>
                {completedChapters} <span style={{ fontSize: '16px', fontWeight: 400, color: 'var(--grey-600)' }}>of {CHAPTERS_WITH_ASSIGNMENTS.length} chapters</span>
              </div>
            </div>
            {isCourseComplete ? (
              <a href="/certificate" className="btn btn-success" style={{ fontSize: '13px', padding: '10px 20px' }}>
                View Certificate →
              </a>
            ) : (
              <div style={{ fontSize: '32px', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--blue)' }}>
                {progressPercent}%
              </div>
            )}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          {isCourseComplete && (
            <p style={{ fontSize: '14px', color: 'var(--green)', fontWeight: 600, marginTop: '1rem' }}>
              🎉 Congratulations — you have completed the full course!
            </p>
          )}
        </div>
      </section>

      {/* Chapter list */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '24px', color: 'var(--navy)', margin: 0 }}>Course Chapters</h2>
          <div style={{ flex: 1, height: '1px', background: 'rgba(10,37,64,0.1)' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {COURSE_CHAPTERS.map((chapter, index) => {
            const hasAssignments = chapter.assignments && chapter.assignments.length > 0
            const chapterComplete = hasAssignments
              ? chapter.assignments!.every((a) => completedSet.has(`${chapter.id}:${a.id}`))
              : null

            return (
              <a
                key={chapter.id}
                href={`/course/${chapter.id}`}
                className="card"
                style={{
                  padding: '1.75rem 2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  textDecoration: 'none',
                  borderLeft: chapterComplete ? '4px solid var(--green)' : chapter.intro || chapter.isClosing ? '4px solid var(--blue)' : '4px solid var(--grey-200)',
                }}
              >
                {/* Chapter number */}
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: chapterComplete ? 'var(--green-pale)' : chapter.intro || chapter.isClosing ? 'var(--blue-pale)' : 'var(--grey-100)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '18px',
                  fontWeight: 700,
                  fontFamily: 'var(--font-display)',
                  color: chapterComplete ? 'var(--green)' : chapter.intro || chapter.isClosing ? 'var(--blue)' : 'var(--grey-400)',
                }}>
                  {chapterComplete ? '✓' : chapter.chapterNumber ?? (chapter.intro ? '○' : '✦')}
                </div>

                {/* Title */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--grey-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>
                    {chapter.intro ? 'Introduction' : chapter.isClosing ? 'Closing' : `Chapter ${chapter.chapterNumber}`}
                  </div>
                  <h3 style={{ fontSize: '18px', color: 'var(--navy)', margin: '0 0 4px', fontWeight: 600 }}>
                    {chapter.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--grey-600)', margin: 0, fontFamily: 'var(--font-body)' }}>
                    {chapter.subtitle}
                  </p>
                </div>

                {/* Status */}
                <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  {hasAssignments && (
                    chapterComplete ? (
                      <span className="badge-complete">✓ Complete</span>
                    ) : (
                      <span className="badge-pending">
                        {chapter.assignments!.filter((a) => completedSet.has(`${chapter.id}:${a.id}`)).length} / {chapter.assignments!.length} done
                      </span>
                    )
                  )}
                  <span style={{ fontSize: '18px', color: 'var(--blue)', opacity: 0.5 }}>→</span>
                </div>
              </a>
            )
          })}
        </div>
      </section>

    </main>
  )
}
