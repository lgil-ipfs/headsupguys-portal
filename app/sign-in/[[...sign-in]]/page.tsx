import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cream)', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '480px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--blue)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Financial Wellness Course
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', color: 'var(--navy)', fontWeight: 600, marginBottom: '8px' }}>
            HeadsUpGuys
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--grey-600)', fontWeight: 300 }}>
            Sign in to access your course
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <SignIn />
        </div>
        <div style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '13px', color: 'var(--grey-400)' }}>
          <span>HeadsUpGuys × </span>
          <a href="https://iberianpacific.ca" style={{ color: 'var(--blue)' }}>Iberian Pacific Financial Services</a>
        </div>
      </div>
    </main>
  )
}
