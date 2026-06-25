'use client'

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="btn btn-primary"
      style={{ fontSize: '13px' }}
    >
      Print / Save PDF
    </button>
  )
}
