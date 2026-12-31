'use client';
import { useState } from 'react';
import PharmacyLocatorModal from './PharmacyLocatorModal';

export default function FindUsSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="find-us-section" id="where-to-find">
      <div className="find-us-background">
        <img src="/assets/kerala_scenic.jpg" alt="Kerala backwaters" className="find-us-bg-img" />
        <div className="find-us-overlay" />
      </div>
      <div className="find-us-container">
        <div className="find-us-left">
          <div className="section-eyebrow text-blue">WHERE TO FIND US</div>
          <h2 className="find-us-title">BlueFin is closer<br />than you think.</h2>
          <p className="find-us-subtitle">Available at your neighbourhood pharmacies across India and on Amazon.</p>
          <div className="find-us-cta-row">
            <button className="btn btn-white-pill" onClick={() => setModalOpen(true)}>
              SHOW THE PHARMACY
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
            <a href="https://www.amazon.in" target="_blank" rel="noopener noreferrer" className="btn btn-navy-pill">
              SHOP ON AMAZON
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
              </svg>
            </a>
          </div>
          <div className="find-us-badges-row" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                background: '#ffffff',
                color: '#072136',
                padding: '0.7rem 1.25rem',
                borderRadius: '14px',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.16)'
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: '#10b981',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>
                </svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#072136' }}>Pharmacies</span>
                <span style={{ fontSize: '0.75rem', color: '#475569' }}>Across India</span>
              </div>
            </div>

            <div
              style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#ffffff',
                padding: '0.65rem 1.4rem 0.5rem',
                borderRadius: '14px',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.16)',
                minWidth: '132px'
              }}
            >
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1 }}>
                amazon
              </span>
              <svg width="68" height="14" viewBox="0 0 70 16" fill="none" style={{ marginTop: '-1px' }}>
                <path d="M6 5C22 14 48 14 63 5" stroke="#FF9900" strokeWidth="2.8" strokeLinecap="round"/>
                <path d="M59 2L65 5.5L60.5 11" stroke="#FF9900" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <PharmacyLocatorModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
