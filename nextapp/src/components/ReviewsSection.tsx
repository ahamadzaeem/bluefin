'use client';
import { useState, useEffect } from 'react';
import { fetchReviews, DUMMY_REVIEWS, ReviewItem } from '@/lib/cms';
import ReviewModal from './ReviewModal';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>(DUMMY_REVIEWS);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const load = () => fetchReviews().then(setReviews);
    load();
    window.addEventListener('bluefin-reviews-updated', load);
    return () => window.removeEventListener('bluefin-reviews-updated', load);
  }, []);

  const trackItems = [...reviews, ...reviews];

  return (
    <section
      id="reviews"
      style={{
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
        padding: '5.5rem 0',
        overflow: 'hidden',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0',
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.25rem', textAlign: 'center', marginBottom: '3rem' }}>
        <div className="section-eyebrow" style={{ color: '#0284c7', letterSpacing: '0.16em' }}>
          CUSTOMER STORIES
        </div>
        <h2 className="section-title" style={{ color: '#072136', marginBottom: '0.75rem' }}>
          Trusted by families across India.
        </h2>
        <p className="section-subtitle" style={{ marginBottom: '1.75rem' }}>
          Real experiences from people making BlueFin Omega-3 part of their daily routine.
        </p>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="btn btn-navy-pill"
          style={{ padding: '0.8rem 1.85rem', fontSize: '0.84rem' }}
        >
          + ADD YOUR REVIEW
        </button>
      </div>

      {/* Train Motion Marquee Moving to the Right */}
      <div className="reviews-marquee-wrap">
        <div className="reviews-marquee-track">
          {trackItems.map((rev, idx) => (
            <article
              key={`${rev.id}-${idx}`}
              className="review-marquee-card"
              style={{
                width: '340px',
                flexShrink: 0,
                background: '#ffffff',
                borderRadius: '20px',
                padding: '1.75rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 28px rgba(7, 33, 54, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <div style={{ color: '#f59e0b', fontSize: '1rem', letterSpacing: '0.1em' }} aria-label={`${rev.rating} out of 5 stars`}>
                    {'★'.repeat(rev.rating)}
                    <span style={{ color: '#e2e8f0' }}>{'★'.repeat(Math.max(0, 5 - rev.rating))}</span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '999px',
                      background: rev.product_variant.includes('500') ? '#fff7ed' : '#f0f9ff',
                      color: rev.product_variant.includes('500') ? '#ea580c' : '#0369a1',
                      border: `1px solid ${rev.product_variant.includes('500') ? '#fed7aa' : '#bae6fd'}`,
                    }}
                  >
                    {rev.product_variant}
                  </span>
                </div>

                <p style={{ fontSize: '0.93rem', color: '#334155', lineHeight: 1.65 }}>
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div style={{ paddingTop: '0.85rem', borderTop: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#072136' }}>{rev.reviewer_name}</div>
                  {rev.location && (
                    <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{rev.location}</div>
                  )}
                </div>
                <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#047857' }}>✓ Verified</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ReviewModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
