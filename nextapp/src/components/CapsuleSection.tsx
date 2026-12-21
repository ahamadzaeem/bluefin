export default function CapsuleSection() {
  return (
    <section className="capsule-section" id="difference">
      <div className="capsule-container">
        {/* Full-bleed background image */}
        <img 
          src="/assets/section2_bg.png" 
          alt="BlueFin Capsule Background" 
          className="capsule-bg-img"
        />

        {/* SVG Overlay for exact vector lines, dots, and gold icon circles */}
        <svg 
          viewBox="0 0 1672 941" 
          className="capsule-svg-overlay"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            {/* Glow filters for lines and dots */}
            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* 1. LEFT LINE: 120 mg DHA -> Capsule */}
          <line 
            x1="239" y1="450" x2="680" y2="650" 
            stroke="#d4af50" 
            strokeWidth="1.8" 
            filter="url(#goldGlow)"
          />
          <circle cx="680" cy="650" r="4" fill="#ffffff" />
          <circle cx="680" cy="650" r="8.5" stroke="#d4af50" strokeWidth="1.2" fill="none" opacity="0.9" />

          {/* 2. RIGHT LINE: 180 mg EPA -> Capsule */}
          <line 
            x1="1418" y1="450" x2="992" y2="650" 
            stroke="#d4af50" 
            strokeWidth="1.8" 
            filter="url(#goldGlow)"
          />
          <circle cx="992" cy="650" r="4" fill="#ffffff" />
          <circle cx="992" cy="650" r="8.5" stroke="#d4af50" strokeWidth="1.2" fill="none" opacity="0.9" />

          {/* ICON CIRCLES */}

          {/* Left Circle (Heart with ECG Pulse Wave - 180 mg EPA) */}
          <circle cx="211" cy="450" r="28" stroke="#d4af50" strokeWidth="1.5" fill="rgba(4, 15, 28, 0.4)" />
          <g transform="translate(196, 435)">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#d4af50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              <path d="M3.2 12h3.5l1.8-3 2.5 6 1.8-3h4.5" />
            </svg>
          </g>

          {/* Right Circle (Brain - 120 mg DHA) */}
          <circle cx="1446" cy="450" r="28" stroke="#d4af50" strokeWidth="1.5" fill="rgba(4, 15, 28, 0.4)" />
          <g transform="translate(1431, 435)">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#d4af50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
              <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
              <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
            </svg>
          </g>
        </svg>

        {/* HTML Text Overlay Layer */}
        <div className="capsule-text-layer">
          {/* Header */}
          <div className="capsule-header-center">
            <span className="capsule-eyebrow-text">T H E &nbsp; G O O D N E S S &nbsp; W I T H I N</span>
            <h2 className="capsule-title-text">
              What goes inside<br />every 1000 mg BlueFin capsule.
            </h2>
          </div>

          {/* Left Text (180 mg EPA) */}
          <div className="capsule-card-text bl-card" style={{ top: '50%' }}>
            <div className="card-val">180 mg</div>
            <div className="card-ttl">EPA</div>
            <p className="card-desc">Supports cardiovascular arterial elasticity and healthy cellular response.</p>
          </div>

          {/* Right Text (120 mg DHA) */}
          <div className="capsule-card-text tr-card" style={{ top: '50%' }}>
            <div className="card-val">120 mg</div>
            <div className="card-ttl">DHA</div>
            <p className="card-desc">Supports brain neuroplasticity, memory recall and cognitive sharpness.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
