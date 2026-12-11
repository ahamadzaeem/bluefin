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

          {/* 1. TOP-LEFT MAIN LINE (1000 mg PURE FISH OIL) - Points directly to capsule */}
          <line 
            x1="239" y1="308" x2="680" y2="640" 
            stroke="#d4af50" 
            strokeWidth="2" 
            filter="url(#goldGlow)"
          />
          {/* Glowing precision dot at capsule surface */}
          <circle cx="680" cy="640" r="4" fill="#ffffff" />
          <circle cx="680" cy="640" r="8.5" stroke="#d4af50" strokeWidth="1.2" fill="none" opacity="0.9" />

          {/* BRANCH 1: 1000 mg -> 120 mg DHA (vertical branch on left) */}
          <line 
            x1="211" y1="336" x2="211" y2="544" 
            stroke="#d4af50" 
            strokeWidth="1.5" 
            strokeDasharray="4 4"
            opacity="0.75"
          />

          {/* BRANCH 2: 1000 mg -> 180 mg EPA (internal capsule branch) */}
          <line 
            x1="680" y1="640" x2="992" y2="640" 
            stroke="#d4af50" 
            strokeWidth="1.5" 
            strokeDasharray="4 4"
            opacity="0.7"
          />

          {/* 2. BOTTOM-LEFT LINE (120 mg DHA) */}
          <line 
            x1="239" y1="572" x2="715" y2="700" 
            stroke="#d4af50" 
            strokeWidth="1.5" 
            filter="url(#goldGlow)"
          />
          {/* Glowing precision dot at capsule surface */}
          <circle cx="715" cy="700" r="3.5" fill="#ffffff" />
          <circle cx="715" cy="700" r="7.5" stroke="#d4af50" strokeWidth="1" fill="none" opacity="0.8" />

          {/* 3. TOP-RIGHT LINE (180 mg EPA) - Points directly to right upper apex of capsule */}
          <line 
            x1="1418" y1="299" x2="992" y2="640" 
            stroke="#d4af50" 
            strokeWidth="1.5" 
            filter="url(#goldGlow)"
          />
          {/* Glowing precision dot at capsule surface */}
          <circle cx="992" cy="640" r="3.5" fill="#ffffff" />
          <circle cx="992" cy="640" r="7.5" stroke="#d4af50" strokeWidth="1" fill="none" opacity="0.8" />

          {/* ICON CIRCLES */}

          {/* TL Circle (Fish) */}
          <circle cx="211" cy="308" r="28" stroke="#d4af50" strokeWidth="1.5" fill="rgba(4, 15, 28, 0.4)" />
          <g transform="translate(196, 293)">
            {/* Redesigned Pelagic Fish Vector */}
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#d4af50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.46-3.44 6-7 6-3.56 0-7.56-2.54-8.5-6Z" />
              <path d="M2 16l4.5-4L2 8" />
              <circle cx="17.5" cy="11.5" r="1" fill="#d4af50" />
            </svg>
          </g>

          {/* BL Circle (Brain) */}
          <circle cx="211" cy="572" r="28" stroke="#d4af50" strokeWidth="1.5" fill="rgba(4, 15, 28, 0.4)" />
          <g transform="translate(196, 557)">
            {/* Redesigned Anatomical Brain Vector */}
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#d4af50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
              <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
              <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
            </svg>
          </g>

          {/* TR Circle (Heart with ECG Pulse Wave) */}
          <circle cx="1446" cy="299" r="28" stroke="#d4af50" strokeWidth="1.5" fill="rgba(4, 15, 28, 0.4)" />
          <g transform="translate(1431, 284)">
            {/* Heart + ECG Pulse Waveform Vector */}
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#d4af50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              <path d="M3.2 12h3.5l1.8-3 2.5 6 1.8-3h4.5" />
            </svg>
          </g>
        </svg>

        {/* HTML Text Overlay Layer */}
        <div className="capsule-text-layer">
          {/* Header */}
          <div className="capsule-header-center">
            <span className="capsule-eyebrow-text">T H E &nbsp; G O O D N E S S &nbsp; W I T H I N</span>
            <h2 className="capsule-title-text">
              What goes inside<br />every BlueFin capsule.
            </h2>
          </div>

          {/* Top Left Text */}
          <div className="capsule-card-text tl-card">
            <div className="card-val">1000 mg</div>
            <div className="card-ttl">PURE FISH OIL</div>
            <p className="card-desc">Sustainably sourced from Indian pelagic catch (18/12 gold ratio).</p>
          </div>

          {/* Bottom Left Text */}
          <div className="capsule-card-text bl-card">
            <div className="card-val">120 mg</div>
            <div className="card-ttl">DHA</div>
            <p className="card-desc">Supports brain neuroplasticity, memory recall and cognitive sharpness.</p>
          </div>

          {/* Top Right Text */}
          <div className="capsule-card-text tr-card">
            <div className="card-val">180 mg</div>
            <div className="card-ttl">EPA</div>
            <p className="card-desc">Supports cardiovascular arterial elasticity and healthy cellular response.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
