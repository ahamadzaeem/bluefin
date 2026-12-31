'use client';
import { useState } from 'react';
import { submitReview, ReviewItem } from '@/lib/cms';

interface ReviewModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  onSubmitted?: (review: ReviewItem) => void;
}

export default function ReviewModal({
  open,
  onClose,
  title = 'Share Your BlueFin Experience',
  subtitle = 'Tell others how BlueFin Omega-3 supports your daily routine.',
  onSubmitted,
}: ReviewModalProps) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [variant, setVariant] = useState('1000 mg');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const created = await submitReview({
        reviewer_name: name,
        location,
        product_variant: variant,
        rating,
        comment,
      });
      setSuccess(true);
      setName('');
      setLocation('');
      setComment('');
      setRating(5);
      window.dispatchEvent(new Event('bluefin-reviews-updated'));
      onSubmitted?.(created);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1300);
    } catch (err: any) {
      setError(err.message || 'Could not submit review right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.78rem 0.95rem',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    fontSize: '0.92rem',
    color: '#072136',
    background: '#f8fafc',
    outline: 'none',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        background: 'rgba(4, 18, 32, 0.78)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '500px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: '#ffffff',
          borderRadius: '22px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '1.25rem 1.5rem',
            background: '#072136',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', color: '#38bdf8', textTransform: 'uppercase' }}>
              CUSTOMER REVIEW
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', marginTop: '0.15rem' }}>
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close review modal"
            style={{
              background: 'rgba(255,255,255,0.14)',
              color: '#ffffff',
              border: 'none',
              width: '34px',
              height: '34px',
              borderRadius: '999px',
              cursor: 'pointer',
              fontSize: '1rem',
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.5 }}>{subtitle}</p>

          {success && (
            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#065f46', padding: '0.75rem 1rem', borderRadius: '10px', fontSize: '0.88rem', fontWeight: 600 }}>
              Thank you! Your review has been published.
            </div>
          )}

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '0.75rem 1rem', borderRadius: '10px', fontSize: '0.86rem', fontWeight: 600 }}>
              {error}
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#072136', marginBottom: '0.35rem' }}>
              Your Rating
            </label>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0.15rem',
                    fontSize: '1.65rem',
                    lineHeight: 1,
                    color: star <= rating ? '#f59e0b' : '#cbd5e1',
                  }}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: '0.85rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#072136', marginBottom: '0.35rem' }}>
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Arjun M."
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#072136', marginBottom: '0.35rem' }}>
                City / State
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Kochi, Kerala"
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#072136', marginBottom: '0.35rem' }}>
              Product Strength
            </label>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {['1000 mg', '500 mg'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setVariant(opt)}
                  style={{
                    flex: 1,
                    padding: '0.6rem',
                    borderRadius: '10px',
                    border: variant === opt ? '1px solid #0284c7' : '1px solid #cbd5e1',
                    background: variant === opt ? '#e0f2fe' : '#f8fafc',
                    color: variant === opt ? '#0369a1' : '#475569',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                  }}
                >
                  Bluefin {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#072136', marginBottom: '0.35rem' }}>
              Your Review
            </label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with BlueFin Omega 3..."
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-navy-pill"
            style={{ width: '100%', padding: '0.9rem', fontSize: '0.9rem', marginTop: '0.25rem' }}
          >
            {submitting ? 'Submitting Review...' : 'Submit Review'}
          </button>
        </form>
      </div>
    </div>
  );
}
