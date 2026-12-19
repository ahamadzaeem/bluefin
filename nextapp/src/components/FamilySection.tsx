import Link from 'next/link';

export default function FamilySection() {
  return (
    <section className="family-section" id="family">
      <div className="family-image-container">
        <img src="/assets/family_wellness.jpg" alt="Multigenerational Indian family enjoying golden sunlight outdoors" className="family-bg-img" />
        <div className="family-gradient-overlay" />
        <div className="family-content-box" style={{ maxWidth: '620px' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.16em', color: '#38bdf8', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
            EVERY STAGE OF LIFE
          </div>
          <h2 className="family-title">Wellness that<br />belongs in every<br />generation.</h2>
          <p className="family-subtitle" style={{ marginBottom: '1.75rem' }}>
            One simple daily habit. Formulated in two gentle, easy-to-swallow strengths so every member of your family gets the right Omega-3 support.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '0.85rem',
              marginBottom: '2rem'
            }}
          >
            {[
              { group: 'Teens (12+)', detail: '500 mg · Focus & Growth' },
              { group: 'Active Adults', detail: '1000 mg · Heart & Brain' },
              { group: 'Seniors', detail: 'Joint & Mobility Care' }
            ].map((item) => (
              <div
                key={item.group}
                style={{
                  background: 'rgba(7, 33, 54, 0.62)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '14px',
                  padding: '0.85rem 1rem',
                  color: '#ffffff',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.18)'
                }}
              >
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.2rem' }}>{item.group}</div>
                <div style={{ fontSize: '0.75rem', color: '#bae6fd' }}>{item.detail}</div>
              </div>
            ))}
          </div>

          <Link href="/why-bluefin" className="btn btn-frosted-light">
            WHY BLUEFIN
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
