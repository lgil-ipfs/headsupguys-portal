import { currentUser } from '@clerk/nextjs/server'
import { UserButton } from '@clerk/nextjs'
import { redirect } from 'next/navigation'

export default async function CourseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await currentUser()
  if (!user) redirect('/sign-in')

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      {/* Top bar */}
      <div style={{
        background: 'var(--navy)',
        color: 'rgba(255,255,255,0.85)',
        fontSize: '13px',
        height: 'var(--nav-top-h)',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ fontWeight: 500, letterSpacing: '0.03em' }}>
            Financial Wellness Course
          </div>
          <div style={{ display: 'flex', gap: '20px', fontWeight: 600 }}>
            <a href="https://headsupguys.org" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>HeadsUpGuys</a>
            <a href="https://iberianpacific.ca" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>Iberian Pacific</a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header style={{
        background: 'var(--navy-mid)',
        height: 'var(--nav-h)',
        display: 'flex',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <a href="/course" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              background: 'var(--blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              fontWeight: 700,
              color: '#fff',
              fontFamily: 'var(--font-display)',
            }}>H</div>
            <span style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '20px', fontWeight: 600, letterSpacing: '0.02em' }}>
              HeadsUpGuys
            </span>
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <nav style={{ display: 'flex', gap: '24px', color: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: 500 }}>
              <a href="/course" style={{ color: 'rgba(255,255,255,0.8)' }}>Course Overview</a>
              <a href="/certificate" style={{ color: 'rgba(255,255,255,0.8)' }}>My Certificate</a>
            </nav>
            <div style={{ paddingLeft: '14px', borderLeft: '1px solid rgba(255,255,255,0.12)' }}>
              <UserButton />
            </div>
          </div>
        </div>
      </header>

      {children}

      {/* Footer */}
      <footer style={{ background: 'var(--navy)', color: 'rgba(255,255,255,0.55)', padding: '3rem 0', borderTop: '3px solid var(--blue)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '18px', fontWeight: 600 }}>HeadsUpGuys</span>
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>×</span>
              <span style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '18px', fontWeight: 600 }}>Iberian Pacific</span>
            </div>
            <div style={{ display: 'flex', gap: '24px', fontSize: '13px' }}>
              <a href="https://headsupguys.org" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>headsupguys.org</a>
              <a href="https://iberianpacific.ca" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>iberianpacific.ca</a>
            </div>
          </div>
          <div style={{ fontSize: '12px', lineHeight: 1.8 }}>
            <p>This course is educational in nature and does not constitute financial or mental health advice. Please consult qualified professionals for personalized guidance.</p>
            <p style={{ marginTop: '0.75rem' }}>&copy; {new Date().getFullYear()} Iberian Pacific Financial Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
