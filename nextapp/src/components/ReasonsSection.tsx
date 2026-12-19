const reasons = [
  {
    num: '01',
    title: 'Omega-3 Rich',
    desc: 'High-quality EPA & DHA for full body & heart support.',
    icon: (
      <>
        <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.46-3.44 6-7 6-3.56 0-7.56-2.54-8.5-6Z" />
        <path d="M2 16l4.5-4L2 8" />
        <circle cx="17.5" cy="11.5" r="1" fill="currentColor" />
      </>
    )
  },
  {
    num: '02',
    title: 'Responsibly Sourced',
    desc: 'From clean, sustainable Indian coastal marine sources.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8" />
        <path d="M3.6 15h16.8" />
        <path d="M11.5 3a17 17 0 0 0 0 18" />
        <path d="M12.5 3a17 17 0 0 1 0 18" />
      </>
    )
  },
  {
    num: '03',
    title: 'Carefully Processed',
    desc: 'Every step ensures exceptional purity, freshness, and potency.',
    icon: (
      <>
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        <path d="M12 10a4 4 0 0 0-4 4" />
      </>
    )
  },
  {
    num: '04',
    title: 'Expertly Capsuled',
    desc: 'Designed for simple, odor-free, everyday family wellness.',
    icon: (
      <>
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
        <path d="m8.5 8.5 7 7" />
      </>
    )
  },
  {
    num: '05',
    title: 'Purity Tested',
    desc: 'Third-party lab verified for heavy metals and oxidation.',
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </>
    )
  },
];

export default function ReasonsSection() {
  return (
    <section
      className="reasons-section"
      id="why-bluefin"
      style={{
        background: 'linear-gradient(135deg, #030f1c 0%, #072136 48%, #0a365c 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />
      <div className="reasons-container">
        <div className="section-header text-center">
          <div className="section-eyebrow">WHY CHOOSE BLUEFIN</div>
          <h2 className="section-title text-white">Five reasons. A healthier you.</h2>
        </div>
        <div className="reasons-grid">
          {reasons.map((r) => (
            <div key={r.num} className="reason-column">
              <div className="reason-top-row">
                <span className="reason-num">{r.num}</span>
                <div className="reason-icon-wrap">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {r.icon}
                  </svg>
                </div>
              </div>
              <h3 className="reason-title">{r.title}</h3>
              <p className="reason-desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
