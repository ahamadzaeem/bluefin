'use client';
import { useState, useEffect } from 'react';

const reasons = [
  {
    num: '01',
    title: 'Omega-3 Rich',
    tagline: 'Standardized 18/12 Ratio',
    desc: 'High-quality EPA & DHA for full body, heart, brain, and eye support — formulated to deliver meaningful daily Omega-3 nutrition in every softgel.',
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
    tagline: 'Indian Coastal Pelagic Catch',
    desc: 'Harvested from clean, sustainable Indian coastal marine waters — small pelagic sardines and mackerel chosen naturally for freshness and low toxin load.',
    stat: 'Wild-Caught Pelagic Fish',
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
    tagline: 'Molecular Distillation',
    desc: 'Every step preserves exceptional purity, freshness, and potency — removing impurities and oxidation while locking in delicate marine fatty acids.',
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
    tagline: 'Zero Fishy Aftertaste',
    desc: 'Designed for simple, odor-free, everyday family wellness — smooth easy-to-swallow softgels sealed fresh with natural Vitamin E antioxidant protection.',
    stat: '1000 mg & 500 mg Options',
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
    tagline: 'Independent Lab Verification',
    desc: 'Third-party lab verified for heavy metals and oxidation — ensuring every batch meets strict safety and quality standards before it reaches your family.',
    stat: 'Batch-by-Batch Verified',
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
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % reasons.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = reasons[active];

  return (
    <section
      className="reasons-section"
      id="why-bluefin"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        background: 'linear-gradient(135deg, #030e1a 0%, #072136 50%, #093254 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: '6.5rem 1.5rem'
      }}
    >
      {/* Inline keyframes for smooth unique animations */}
      <style>{`
        @keyframes bfFloatOrb {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.45; }
          50% { transform: translate(-25px, 20px) scale(1.12); opacity: 0.7; }
        }
        @keyframes bfPulseRing {
          0% { transform: scale(0.92); opacity: 0.65; }
          100% { transform: scale(1.38); opacity: 0; }
        }
        @keyframes bfSlideIn {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes bfProgressFill {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>

      {/* Ambient Floating Orbs */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-5%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${current.accent}26 0%, transparent 70%)`,
          filter: 'blur(65px)',
          transition: 'background 0.7s ease',
          animation: 'bfFloatOrb 10s ease-in-out infinite',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-8%',
          width: '440px',
          height: '440px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.14) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '1220px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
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

        {/* Interactive Split Showcase */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center'
          }}
        >
          {/* LEFT: Interactive Step Pipeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {reasons.map((r, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={r.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.1rem',
                    padding: '1.1rem 1.35rem',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    background: isActive
                      ? 'rgba(255, 255, 255, 0.09)'
                      : 'rgba(255, 255, 255, 0.025)',
                    border: isActive
                      ? `1px solid ${r.accent}88`
                      : '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: isActive ? `0 12px 32px rgba(0, 0, 0, 0.28)` : 'none',
                    transform: isActive ? 'translateX(6px)' : 'translateX(0)',
                    transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {/* Number + Icon */}
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: isActive ? r.accent : 'rgba(255,255,255,0.4)',
                      letterSpacing: '0.06em',
                      minWidth: '24px'
                    }}
                  >
                    {r.num}
                  </span>

                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      background: isActive ? `${r.accent}24` : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${isActive ? `${r.accent}66` : 'rgba(255,255,255,0.08)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isActive ? r.accent : 'rgba(255,255,255,0.65)',
                      flexShrink: 0,
                      transition: 'all 0.35s ease'
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {r.icon}
                    </svg>
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: '1rem',
                        fontWeight: isActive ? 700 : 500,
                        color: isActive ? '#ffffff' : 'rgba(255,255,255,0.72)',
                        transition: 'color 0.25s ease'
                      }}
                    >
                      {r.title}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: isActive ? 'rgba(226,232,240,0.85)' : 'rgba(148,163,184,0.6)' }}>
                      {r.tagline}
                    </div>
                  </div>

                  {/* Animated Auto-Progress Bar along bottom of active item */}
                  {isActive && !paused && (
                    <div
                      key={`bar-${active}`}
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        height: '2.5px',
                        background: r.accent,
                        animation: 'bfProgressFill 4.5s linear forwards'
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT: Active Spotlight Card */}
          <div
            key={current.num}
            style={{
              background: 'linear-gradient(155deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.025) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: `1px solid ${current.accent}45`,
              borderRadius: '28px',
              padding: 'clamp(2.25rem, 4vw, 3.25rem)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
              position: 'relative',
              overflow: 'hidden',
              animation: 'bfSlideIn 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {/* Large Watermark Number */}
            <div
              style={{
                position: 'absolute',
                top: '-10px',
                right: '24px',
                fontSize: '7.5rem',
                fontWeight: 800,
                color: 'rgba(255,255,255,0.035)',
                lineHeight: 1,
                userSelect: 'none',
                pointerEvents: 'none'
              }}
            >
              {current.num}
            </div>

            {/* Animated Pulsing Icon Orb */}
            <div style={{ position: 'relative', width: '82px', height: '82px', marginBottom: '2rem' }}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '24px',
                  border: `1.5px solid ${current.accent}`,
                  animation: 'bfPulseRing 2.2s ease-out infinite'
                }}
              />
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  borderRadius: '24px',
                  background: `linear-gradient(135deg, ${current.accent}35, ${current.accent}12)`,
                  border: `1px solid ${current.accent}80`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: current.accent,
                  boxShadow: `0 10px 30px ${current.accent}30`
                }}
              >
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  {current.icon}
                </svg>
              </div>
            </div>

            {/* Tagline Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 0.9rem',
                borderRadius: '999px',
                background: `${current.accent}20`,
                border: `1px solid ${current.accent}55`,
                color: current.accent,
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '1rem'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: current.accent }} />
              {current.tagline}
            </div>

            <h3
              style={{
                fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '-0.02em',
                marginBottom: '1rem',
                lineHeight: 1.2
              }}
            >
              {current.title}
            </h3>

            <p
              style={{
                fontSize: '1.02rem',
                color: 'rgba(226, 232, 240, 0.88)',
                lineHeight: 1.72,
                marginBottom: '2rem',
                maxWidth: '480px'
              }}
            >
              {current.desc}
            </p>

            {/* Bottom Proof Strip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '1.25rem',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                flexWrap: 'wrap',
                gap: '0.75rem'
              }}
            >
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#ffffff' }}>
                {current.stat}
              </div>

              <div style={{ display: 'flex', gap: '0.4rem' }}>
                {reasons.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Show reason ${i + 1}`}
                    onClick={() => setActive(i)}
                    style={{
                      width: i === active ? '22px' : '8px',
                      height: '8px',
                      borderRadius: '999px',
                      border: 'none',
                      cursor: 'pointer',
                      background: i === active ? current.accent : 'rgba(255,255,255,0.22)',
                      transition: 'all 0.3s ease'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
