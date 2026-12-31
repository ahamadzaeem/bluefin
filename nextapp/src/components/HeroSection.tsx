'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const FRAME_COUNT = 72;
const getFrameSrc = (i: number, isMobile: boolean) =>
  `/${isMobile ? 'hero_frames_mobile' : 'hero_frames'}/frame_${String(i + 1).padStart(4, '0')}.webp`;

type FrameSource = ImageBitmap | HTMLImageElement;

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(FrameSource | null)[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const lastDrawnFrameRef = useRef<number>(-1);
  const activeStepRef = useRef<number>(1);
  const rafIdRef = useRef<number | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(1);

  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);
  const bar1Ref = useRef<HTMLSpanElement>(null);
  const bar2Ref = useRef<HTMLSpanElement>(null);
  const bar3Ref = useRef<HTMLSpanElement>(null);

  const scrollToStep = (stepIdx: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const maxScroll = section.offsetHeight - window.innerHeight;
    const targets = [0, maxScroll * 0.45, maxScroll * 0.88];
    const targetY = section.offsetTop + targets[stepIdx];
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  useEffect(() => {
    // Disable scroll while loading
    document.body.style.overflow = 'hidden';

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    const isMobile = window.innerWidth <= 768;
    canvas.width = isMobile ? 540 : 1280;
    canvas.height = isMobile ? 960 : 720;

    const frames: (FrameSource | null)[] = new Array(FRAME_COUNT).fill(null);
    framesRef.current = frames;
    let isUnmounted = false;
    let loaderClosed = false;
    const startTime = Date.now();
    const MIN_LOAD_MS = 1100;

    const setLoaderProgress = (pct: number) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`;
      }
      if (progressTextRef.current) {
        progressTextRef.current.textContent = `${pct}%`;
      }
    };

    const drawFrame = (idx: number): boolean => {
      const target = frames[idx];
      if (target) {
        ctx.drawImage(target, 0, 0, canvas.width, canvas.height);
        lastDrawnFrameRef.current = idx;
        return true;
      }
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const prev = idx - offset;
        if (prev >= 0 && frames[prev]) {
          if (lastDrawnFrameRef.current !== prev) {
            ctx.drawImage(frames[prev]!, 0, 0, canvas.width, canvas.height);
            lastDrawnFrameRef.current = prev;
          }
          return true;
        }
        const next = idx + offset;
        if (next < FRAME_COUNT && frames[next]) {
          if (lastDrawnFrameRef.current !== next) {
            ctx.drawImage(frames[next]!, 0, 0, canvas.width, canvas.height);
            lastDrawnFrameRef.current = next;
          }
          return true;
        }
      }
      return false;
    };

    const finishLoading = () => {
      if (isUnmounted || loaderClosed) return;
      loaderClosed = true;
      if (!drawFrame(0)) {
        drawFrame(1);
      }
      const timeElapsed = Date.now() - startTime;
      const remainingTime = Math.max(0, MIN_LOAD_MS - timeElapsed);

      setTimeout(() => {
        if (isUnmounted) return;
        setLoaderProgress(100);
        setLoading(false);
        document.body.style.overflow = 'auto';
      }, remainingTime);
    };

    const maxWaitTimer = setTimeout(finishLoading, 6000);

    const canUseImageBitmap = typeof createImageBitmap === 'function' && typeof fetch === 'function';

    const loadSingleFrame = async (idx: number): Promise<void> => {
      if (isUnmounted) return;
      const url = getFrameSrc(idx, isMobile);
      if (canUseImageBitmap) {
        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error('fetch failed');
          const blob = await res.blob();
          const bitmap = await createImageBitmap(blob);
          if (isUnmounted) {
            bitmap.close();
            return;
          }
          frames[idx] = bitmap;
          if (idx === 0 || (idx === 1 && lastDrawnFrameRef.current === -1)) {
            drawFrame(idx);
          }
          return;
        } catch {
          // fallback to Image element below
        }
      }

      await new Promise<void>((resolve) => {
        if (isUnmounted) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        const done = () => {
          if (!isUnmounted && img.complete && img.naturalWidth > 0) {
            frames[idx] = img;
            if (idx === 0 || (idx === 1 && lastDrawnFrameRef.current === -1)) {
              drawFrame(idx);
            }
          }
          resolve();
        };
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(done);
          } else {
            done();
          }
        };
        img.onerror = () => resolve();
        img.src = url;
      });
    };

    // Load all 72 lightweight WebP frames into pre-decoded ImageBitmap memory in batches of 8
    const allIndices = Array.from({ length: FRAME_COUNT }, (_, i) => i);
    (async () => {
      let cursor = 0;
      let completed = 0;
      const workers = Array.from({ length: 8 }, async () => {
        while (!isUnmounted && cursor < FRAME_COUNT) {
          const idx = allIndices[cursor++];
          await loadSingleFrame(idx);
          completed++;
          if (!isUnmounted) {
            setLoaderProgress(Math.min(99, Math.round((completed / FRAME_COUNT) * 100)));
          }
        }
      });
      await Promise.all(workers);
      clearTimeout(maxWaitTimer);
      finishLoading();
    })();

    const updateFrameAndCopy = () => {
      rafIdRef.current = null;
      const section = sectionRef.current;
      if (!section || !canvas) return;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
      const frac = Math.max(0, Math.min(1, scrollTop / maxScroll));
      const frameIdx = Math.min(FRAME_COUNT - 1, Math.round(frac * (FRAME_COUNT - 1)));

      if (frameIdx !== lastDrawnFrameRef.current) {
        drawFrame(frameIdx);
      }

      // 3-Part Split Text interpolation
      let s1Opacity = 0;
      let s1Y = 0;
      if (frac <= 0.22) {
        s1Opacity = 1;
        s1Y = 0;
      } else if (frac < 0.30) {
        const t = (frac - 0.22) / 0.08;
        s1Opacity = 1 - t;
        s1Y = -24 * t;
      } else {
        s1Opacity = 0;
        s1Y = -24;
      }

      let s2Opacity = 0;
      let s2Y = 24;
      if (frac < 0.30) {
        s2Opacity = 0;
        s2Y = 24;
      } else if (frac < 0.38) {
        const t = (frac - 0.30) / 0.08;
        s2Opacity = t;
        s2Y = 24 * (1 - t);
      } else if (frac <= 0.57) {
        s2Opacity = 1;
        s2Y = 0;
      } else if (frac < 0.65) {
        const t = (frac - 0.57) / 0.08;
        s2Opacity = 1 - t;
        s2Y = -24 * t;
      } else {
        s2Opacity = 0;
        s2Y = -24;
      }

      let s3Opacity = 0;
      let s3Y = 28;
      if (frac < 0.65) {
        s3Opacity = 0;
        s3Y = 28;
      } else if (frac < 0.75) {
        const t = (frac - 0.65) / 0.10;
        s3Opacity = t;
        s3Y = 28 * (1 - t);
      } else {
        s3Opacity = 1;
        s3Y = 0;
      }

      const s1 = step1Ref.current;
      const s2 = step2Ref.current;
      const s3 = step3Ref.current;

      if (s1) {
        s1.style.opacity = String(s1Opacity);
        s1.style.transform = `translate3d(0, ${s1Y}px, 0)`;
        s1.style.pointerEvents = s1Opacity > 0.5 ? 'auto' : 'none';
      }
      if (s2) {
        s2.style.opacity = String(s2Opacity);
        s2.style.transform = `translate3d(0, ${s2Y}px, 0)`;
        s2.style.pointerEvents = s2Opacity > 0.5 ? 'auto' : 'none';
      }
      if (s3) {
        s3.style.opacity = String(s3Opacity);
        s3.style.transform = `translate3d(0, ${s3Y}px, 0)`;
        s3.style.pointerEvents = s3Opacity > 0.5 ? 'auto' : 'none';
      }

      // Only trigger React state update when active step actually changes
      const nextStep = frac < 0.30 ? 1 : frac < 0.65 ? 2 : 3;
      if (nextStep !== activeStepRef.current) {
        activeStepRef.current = nextStep;
        setActiveStep(nextStep);
      }

      if (bar1Ref.current) {
        bar1Ref.current.style.width = `${Math.min(100, Math.max(0, (frac / 0.30) * 100))}%`;
      }
      if (bar2Ref.current) {
        bar2Ref.current.style.width = `${Math.min(100, Math.max(0, ((frac - 0.30) / 0.35) * 100))}%`;
      }
      if (bar3Ref.current) {
        bar3Ref.current.style.width = `${Math.min(100, Math.max(0, ((frac - 0.65) / 0.35) * 100))}%`;
      }
    };

    const handleScroll = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(updateFrameAndCopy);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateFrameAndCopy();
    return () => {
      isUnmounted = true;
      clearTimeout(maxWaitTimer);
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
      frames.forEach((f) => {
        if (f && 'close' in f && typeof f.close === 'function') {
          f.close();
        }
      });
      document.body.style.overflow = 'auto';
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* Loading Overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99999,
          backgroundColor: '#011221',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: loading ? 1 : 0,
          pointerEvents: loading ? 'all' : 'none',
          transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img
          src="/assets/logo.png"
          alt="BlueFin"
          style={{
            width: '88px',
            marginBottom: '2rem',
            filter: 'brightness(0) invert(1)',
            transition: 'transform 0.6s ease',
            transform: loading ? 'scale(1)' : 'scale(1.04)',
          }}
        />
        <div style={{ width: '220px', height: '3px', backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: '999px', overflow: 'hidden' }}>
          <div
            ref={progressBarRef}
            style={{
              height: '100%',
              width: '0%',
              background: 'linear-gradient(90deg, #0284c7, #38bdf8)',
              borderRadius: '999px',
              transition: 'width 0.2s ease-out',
            }}
          />
        </div>
        <div
          style={{
            marginTop: '0.85rem',
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(186, 230, 253, 0.78)',
            fontWeight: 600,
          }}
        >
          Preparing Experience · <span ref={progressTextRef}>0%</span>
        </div>
      </div>

      <section className="hero-section" id="hero" ref={sectionRef}>
        <div className="hero-sticky-wrap">
          {/* Background Canvas — Always crisp and luminous, no blackout */}
          <div className="hero-bg-media">
            <canvas ref={canvasRef} className="hero-canvas" />
            <div className="hero-bg-overlay" />
          </div>

          {/* Stepper Navigation Pills */}
          <div className="hero-stepper-nav" aria-label="Timeline navigation">
            <button 
              type="button"
              className={`hero-stepper-btn ${activeStep === 1 ? 'active' : ''}`}
              onClick={() => scrollToStep(0)}
              aria-label="Step 1: Pristine Origin"
            >
              <span className="stepper-idx">01</span>
              <span className="stepper-text">Origin</span>
              <span className="stepper-track"><span ref={bar1Ref} id="stepper-fill-1" className="stepper-thumb" /></span>
            </button>
            <button 
              type="button"
              className={`hero-stepper-btn ${activeStep === 2 ? 'active' : ''}`}
              onClick={() => scrollToStep(1)}
              aria-label="Step 2: Molecular Distillation"
            >
              <span className="stepper-idx">02</span>
              <span className="stepper-text">Purification</span>
              <span className="stepper-track"><span ref={bar2Ref} id="stepper-fill-2" className="stepper-thumb" /></span>
            </button>
            <button 
              type="button"
              className={`hero-stepper-btn ${activeStep === 3 ? 'active' : ''}`}
              onClick={() => scrollToStep(2)}
              aria-label="Step 3: Family Wellness"
            >
              <span className="stepper-idx">03</span>
              <span className="stepper-text">Wellness</span>
              <span className="stepper-track"><span ref={bar3Ref} id="stepper-fill-3" className="stepper-thumb" /></span>
            </button>
          </div>

          {/* 3-Part Dynamic Text Container — positioned on the left, never hindering the bottle */}
          <div className="hero-container">
            {/* PART 1: ORIGIN */}
            <div className="hero-step hero-step-1" ref={step1Ref} style={{ opacity: 1, transform: 'translateY(0)' }}>
              <div className="hero-eyebrow">
                <span className="eyebrow-dot" />
                <span className="eyebrow-label-text">PRISTINE INDIAN COASTAL WATERS</span>
              </div>
              <h2 className="hero-title">
                Ocean-Fresh Coastal Catch.<br />
                <span className="cyan-line">Naturally rich in Omega-3 fatty acids.</span>
              </h2>
              <p className="hero-subtitle">
                Sustainably harvested from Indian coastal waters — featuring tropical pelagic Indian oil sardines and mackerel, naturally rich in potent Omega-3 fatty acids and free from heavy metal bio-accumulation.
              </p>
              <div className="hero-step-tags">
                <span className="step-tag">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
                  Indian Pelagic Catch
                </span>
                <span className="step-tag">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/></svg>
                  Peak Freshness Sourcing
                </span>
              </div>
            </div>

            {/* PART 2: PURIFICATION */}
            <div className="hero-step hero-step-2" ref={step2Ref} style={{ opacity: 0, transform: 'translateY(24px)', pointerEvents: 'none' }}>
              <div className="hero-eyebrow">
                <span className="eyebrow-dot" />
                <span className="eyebrow-label-text">MOLECULAR DISTILLATION</span>
              </div>
              <h2 className="hero-title">
                Triple-purified.<br />
                <span className="cyan-line">Zero fishy aftertaste.</span>
              </h2>
              <p className="hero-subtitle">
                Cold-distilled at the molecular level to remove heavy metals, mercury, and odors while locking in maximum bioavailable EPA &amp; DHA potency.
              </p>
              <div className="hero-step-tags">
                <span className="step-tag">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  Zero Fishy Burps
                </span>
              </div>
              <div style={{ marginTop: '1.25rem' }}>
                <Link
                  href="/why-bluefin"
                  className="btn btn-frosted"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.85rem 1.75rem',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    pointerEvents: 'auto'
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  Heavy Metals Tested
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </Link>
              </div>
            </div>

            {/* PART 3: FAMILY WELLNESS & ACTION */}
            <div className="hero-step hero-step-3" ref={step3Ref} style={{ opacity: 0, transform: 'translateY(28px)', pointerEvents: 'none' }}>
              <div className="hero-eyebrow">
                <span className="eyebrow-dot" />
                <span className="eyebrow-label-text">PURE OMEGA-3</span>
              </div>
              <h1 className="hero-title">
                The foundation for your family&apos;s <span className="cyan-line">wellness.</span>
              </h1>
              <p className="hero-subtitle">
                Proudly sourced from pristine Indian waters.<br />
                Expertly capsulated for maximum bio-absorption and daily vitality.
              </p>

              {/* CTAs */}
              <div className="hero-cta-group">
                <a href="#products" className="btn btn-white" id="heroShopBtn">
                  SHOP OMEGA-3
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </a>
                <a href="#difference" className="btn btn-frosted" id="heroExploreBtn">EXPLORE BLUEFIN</a>
              </div>

              {/* Feature Icons */}
              <div className="hero-features-row">
                {[
                  { label: 'Responsibly\nSourced', icon1: <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.46-3.44 6-7 6-3.56 0-7.56-2.54-8.5-6Z"/>, icon2: <path d="M2 16l4.5-4L2 8"/> },
                  { label: 'Carefully\nProcessed', icon1: <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>, icon2: <path d="M12 10a4 4 0 0 0-4 4"/> },
                  { label: 'Expertly\nCapsuled', icon1: <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/>, icon2: <path d="m8.5 8.5 7 7"/> },
                ].map((item, i) => (
                  <div key={`feature-${i}`} className="hero-feature-item">
                    <div className="feature-icon-box">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        {item.icon1}{item.icon2}
                      </svg>
                    </div>
                    <span className="feature-label">
                      {item.label.split('\n').map((l, j) => (
                        <span key={j} style={{ display: 'block' }}>{l}</span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

