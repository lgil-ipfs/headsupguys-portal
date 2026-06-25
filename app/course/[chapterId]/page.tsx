import { currentUser } from '@clerk/nextjs/server'
import { redirect, notFound } from 'next/navigation'
import { getChapter, getPrevChapter, getNextChapter, CHAPTERS_WITH_ASSIGNMENTS } from '@/data/course'
import { getChapterSubmissions } from '@/app/actions'
import AssignmentForm from './AssignmentForm'

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ chapterId: string }>
}) {
  const { chapterId } = await params
  const user = await currentUser()
  if (!user) redirect('/sign-in')

  const chapter = getChapter(chapterId)
  if (!chapter) notFound()

  const prevChapter = getPrevChapter(chapterId)
  const nextChapter = getNextChapter(chapterId)

  // Fetch existing submissions for this chapter
  const submissions = await getChapterSubmissions(chapterId)
  const submissionMap = Object.fromEntries(
    submissions.map((s) => [s.assignment_id, s.responses])
  )

  // Is this chapter complete?
  const isComplete = chapter.assignments
    ? chapter.assignments.every((a) => !!submissionMap[a.id])
    : false

  // Overall course completion check
  const allProgress = CHAPTERS_WITH_ASSIGNMENTS
  const completedCount = allProgress.filter((ch) =>
    ch.assignments!.every((a) => submissionMap[a.id] !== undefined)
  ).length

  return (
    <main className="container" style={{ padding: '3rem 24px 5rem' }}>

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--grey-400)', marginBottom: '2.5rem' }}>
        <a href="/course" style={{ color: 'var(--blue)' }}>Course Overview</a>
        <span>/</span>
        <span style={{ color: 'var(--grey-600)' }}>
          {chapter.intro ? 'Introduction' : chapter.isClosing ? 'Closing' : `Chapter ${chapter.chapterNumber}`}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '3rem', alignItems: 'start' }}>

        {/* Main content */}
        <div>
          {/* Chapter header */}
          <div style={{ marginBottom: '3rem' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--blue)', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: '12px' }}>
              {chapter.intro ? 'Introduction' : chapter.isClosing ? 'Closing' : `Chapter ${chapter.chapterNumber} of 6`}
            </div>
            <h1 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'var(--navy)', marginBottom: '0.75rem' }}>
              {chapter.title}
            </h1>
            <p style={{ fontSize: '17px', color: 'var(--grey-600)', fontWeight: 300, fontStyle: 'italic' }}>
              {chapter.subtitle}
            </p>

            {isComplete && (
              <div style={{ marginTop: '1.5rem' }}>
                <span className="badge-complete" style={{ fontSize: '13px', padding: '6px 16px' }}>
                  ✓ Chapter Complete
                </span>
              </div>
            )}
          </div>

          {/* Chapter content */}
          <article
            className="chapter-content"
            dangerouslySetInnerHTML={{ __html: chapter.content }}
            style={{
              background: '#fff',
              border: '1px solid rgba(10,37,64,0.06)',
              borderRadius: 'var(--radius)',
              padding: '2.5rem',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '3rem',
            }}
          />

          {/* Assignments */}
          {chapter.assignments && chapter.assignments.length > 0 && (
            <section>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '22px', color: 'var(--navy)', margin: 0 }}>Assignments</h2>
                <div style={{ flex: 1, height: '1px', background: 'rgba(10,37,64,0.08)' }} />
              </div>

              <div className="info-box review" style={{ marginBottom: '2rem' }}>
                <h4>About These Assignments</h4>
                <p>There are no right or wrong answers. These assignments are graded on participation — your honest reflection is what matters. Your responses are private and saved securely.</p>
              </div>

              {chapter.assignments.map((assignment) => (
                <AssignmentForm
                  key={assignment.id}
                  assignment={assignment}
                  chapterId={chapterId}
                  existingResponses={submissionMap[assignment.id]}
                />
              ))}

              {isComplete && nextChapter && (
                <div className="info-box clinical" style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <h4>Chapter Complete!</h4>
                    <p style={{ marginBottom: 0 }}>
                      Ready to continue? The next chapter is: <strong>{nextChapter.title}</strong>
                    </p>
                  </div>
                  <a href={`/course/${nextChapter.id}`} className="btn btn-primary" style={{ flexShrink: 0 }}>
                    Next Chapter →
                  </a>
                </div>
              )}

              {isComplete && !nextChapter && (
                <div style={{
                  background: 'var(--green-pale)',
                  border: '1.5px solid rgba(30,126,74,0.25)',
                  borderRadius: 'var(--radius)',
                  padding: '2rem',
                  marginTop: '2rem',
                  textAlign: 'center',
                }}>
                  <h3 style={{ color: 'var(--green)', marginBottom: '0.75rem' }}>
                    🎉 You&apos;ve completed the course!
                  </h3>
                  <p style={{ color: '#1A4A2E', marginBottom: '1.5rem' }}>
                    All chapters and assignments are done. Your completion certificate is ready.
                  </p>
                  <a href="/certificate" className="btn btn-success">
                    View My Certificate →
                  </a>
                </div>
              )}
            </section>
          )}

          {/* Closing chapter completion */}
          {chapter.isClosing && (
            <div style={{
              background: 'var(--navy)',
              borderRadius: 'var(--radius)',
              padding: '2.5rem',
              textAlign: 'center',
              color: '#fff',
            }}>
              <h2 style={{ color: '#fff', marginBottom: '0.75rem', fontFamily: 'var(--font-display)' }}>
                HeadsUpGuys × Iberian Pacific Financial Services
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '1.5rem' }}>
                Thank you for completing this course.
              </p>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="https://headsupguys.org" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  headsupguys.org
                </a>
                <a href="https://iberianpacific.ca" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Book a Discovery Call →
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside style={{ position: 'sticky', top: 'calc(var(--nav-h) + 24px)' }}>
          {/* Chapter progress card */}
          <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--grey-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
              Course Progress
            </div>
            <div style={{ marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px', color: 'var(--grey-600)' }}>
                <span>{completedCount} of {CHAPTERS_WITH_ASSIGNMENTS.length} chapters</span>
                <span>{Math.round((completedCount / CHAPTERS_WITH_ASSIGNMENTS.length) * 100)}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${(completedCount / CHAPTERS_WITH_ASSIGNMENTS.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--grey-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
              Navigation
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {prevChapter && (
                <a href={`/course/${prevChapter.id}`} className="btn btn-secondary" style={{ fontSize: '13px', padding: '9px 16px', justifyContent: 'flex-start' }}>
                  ← {prevChapter.chapterNumber ? `Ch. ${prevChapter.chapterNumber}` : prevChapter.intro ? 'Intro' : 'Prev'}
                </a>
              )}
              <a href="/course" className="btn btn-secondary" style={{ fontSize: '13px', padding: '9px 16px', justifyContent: 'flex-start' }}>
                ⊞ Course Overview
              </a>
              {nextChapter && (
                <a href={`/course/${nextChapter.id}`} className="btn btn-secondary" style={{ fontSize: '13px', padding: '9px 16px', justifyContent: 'flex-start' }}>
                  {nextChapter.chapterNumber ? `Ch. ${nextChapter.chapterNumber}` : nextChapter.isClosing ? 'Closing' : 'Next'} →
                </a>
              )}
            </div>
          </div>

          {/* Assignment status */}
          {chapter.assignments && (
            <div className="card" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--grey-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                This Chapter
              </div>
              {chapter.assignments.map((a) => (
                <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '13px', color: 'var(--grey-600)' }}>
                  <span style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: submissionMap[a.id] ? 'var(--green)' : 'var(--grey-200)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    color: '#fff',
                    flexShrink: 0,
                  }}>
                    {submissionMap[a.id] ? '✓' : ''}
                  </span>
                  Assignment {a.id.toUpperCase()}
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}
