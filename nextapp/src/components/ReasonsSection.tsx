'use client';
import { useState, useEffect } from 'react';

const reasons = [
  {
    num: '01',
    title: 'Omega-3 Rich',
    desc: 'High-quality EPA & DHA for full body, heart, and cognitive support.',
    stat: '180 mg EPA · 120 mg DHA',
    accent: '#38bdf8',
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
    desc: 'From clean, sustainable Indian coastal pelagic marine waters.',
    stat: 'Wild Pelagic Catch',
    accent: '#0ea5e9',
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
    desc: 'Molecularly distilled for exceptional purity, freshness, and potency.',
    stat: 'Triple-Purified Oil',
    accent: '#22d3ee',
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
    desc: 'Smooth, odor-free softgels designed for everyday family wellness.',
    stat: '1000 mg & 500 mg',
    accent: '#f59e0b',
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
    desc: 'Third-party lab verified for heavy metals and oxidation safety.',
    stat: 'Batch Lab Verified',
    accent: '#10b981',
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </>
    )
  },
];

export default function ReasonsSection() {
  const [highlighted, setHighlighted] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    if (hovered !== null) return;
    const timer = setInterval(() => {
      setHighlighted((prev) => (prev + 1) % reasons.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [hovered]);

  const activeIdx = hovered !== null ? hovered : highlighted;

  return (
    <section
      className="reasons-section"
      id="why-bluefin"
      style={{
        background: 'linear-gradient(135deg, #030e1a 0%, #072136 50%, #093254 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: '6.5rem 1.5rem'
      }}
    >
      <style>{`
        @keyframes bfFloatOrb {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.45; }
          50% { transform: translate(-25px, 20px) scale(1.12); opacity: 0.7; }
        }
        @keyframes bfPulseRing {
          0% { transform: scale(0.92); opacity: 0.7; }
          100% { transform: scale(1.42); opacity: 0; }
        }
        .bf-reasons-5grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 1.15rem;
          position: relative;
        }
        @media (max-width: 1120px) {
          .bf-reasons-5grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (max-width: 720px) {
          .bf-reasons-5grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Ambient Floating Glow */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-5%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${reasons[activeIdx].accent}26 0%, transparent 70%)`,
          filter: 'blur(65px)',
          transition: 'background 0.8s ease',
          animation: 'bfFloatOrb 10s ease-in-out infinite',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '1320px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div
            style={{
              display: 'inline-block',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: '#38bdf8',
              textTransform: 'uppercase',
              marginBottom: '0.75rem'
            }}
          >
            WHY CHOOSE BLUEFIN
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.025em',
              lineHeight: 1.15
            }}
          >
            Five reasons. A healthier you.
          </h2>
        </div>

        {/* All 5 Cards Visible Together in One Unified Animated Row */}
        <div className="bf-reasons-5grid">
          {reasons.map((r, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={r.num}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: isActive
                    ? 'linear-gradient(165deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.04) 100%)'
                    : 'rgba(255, 255, 255, 0.035)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  borderRadius: '22px',
                  padding: '2rem 1.45rem 1.65rem',
                  border: isActive
                    ? `1px solid ${r.accent}88`
                    : '1px solid rgba(255, 255, 255, 0.09)',
                  boxShadow: isActive
                    ? `0 20px 45px rgba(0, 0, 0, 0.35), 0 0 28px ${r.accent}22`
                    : '0 8px 24px rgba(0, 0, 0, 0.16)',
                  transform: isActive ? 'translateY(-8px)' : 'translateY(0)',
                  transition: 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'default'
                }}
              >
                {/* Top Row: Number & Pulsing Icon Orb */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.65rem' }}>
                  <span
                    style={{
                      fontSize: '1.35rem',
                      fontWeight: 800,
                      color: isActive ? r.accent : 'rgba(255,255,255,0.28)',
                      transition: 'color 0.35s ease',
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {r.num}
                  </span>

                  <div style={{ position: 'relative', width: '48px', height: '48px' }}>
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '14px',
                          border: `1.5px solid ${r.accent}`,
                          animation: 'bfPulseRing 2s ease-out infinite'
                        }}
                      />
                    )}
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        borderRadius: '14px',
                        background: isActive ? `${r.accent}28` : 'rgba(255,255,255,0.06)',
                        border: `1px solid ${isActive ? `${r.accent}80` : 'rgba(255,255,255,0.12)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isActive ? r.accent : 'rgba(255,255,255,0.8)',
                        transition: 'all 0.35s ease'
                      }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        {r.icon}
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    marginBottom: '0.65rem',
                    lineHeight: 1.3
                  }}
                >
                  {r.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: '0.86rem',
                    color: 'rgba(226, 232, 240, 0.78)',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem'
                  }}
                >
                  {r.desc}
                </p>

                {/* Bottom Proof Pill */}
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '0.9rem',
                    borderTop: '1px solid rgba(255,255,255,0.08)',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    color: isActive ? r.accent : 'rgba(255,255,255,0.55)',
                    transition: 'color 0.35s ease'
                  }}
                >
                  {r.stat}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
