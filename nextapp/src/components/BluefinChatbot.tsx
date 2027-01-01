'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { fetchContactSettings, DEFAULT_CONTACT_SETTINGS, ContactSettings } from '@/lib/cms';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  showActions?: boolean;
}

const QUICK_QUESTIONS = [
  'What is Bluefin Omega 3?',
  'Difference between 1000 mg and 500 mg?',
  'How should I take the softgels?',
  'Is Bluefin tested for heavy metals?',
  'Where can I buy Bluefin?',
];

function BluefinMascot({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="fin-mascot-svg">
      <defs>
        <linearGradient id="bluefinFishGrad" x1="12" y1="20" x2="54" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="#041829" stroke="#7dd3fc" strokeWidth="2.4" />
      <g className="fin-fish-group">
        {/* Animated Forked Tail Fin */}
        <path className="fin-tail" d="M22 32L9.5 21.5L14.8 32L9.5 42.5L22 32Z" fill="#38bdf8" />
        {/* Dorsal & Ventral Fins */}
        <path d="M29 25L25 17.5L38.5 23.8L29 25Z" fill="#7dd3fc" />
        <path d="M31 39.2L27.5 45.5L38 40.2L31 39.2Z" fill="#0ea5e9" />
        {/* Streamlined Fish Body */}
        <path
          d="M20.5 32C25.5 22.2 41.5 21.2 53.5 32C41.5 42.8 25.5 41.8 20.5 32Z"
          fill="url(#bluefinFishGrad)"
        />
        {/* Subtle Belly Highlight */}
        <path
          d="M23 33.8C28.5 39.8 40.5 40.2 50.5 33.5"
          stroke="#e0f2fe"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.75"
        />
        {/* Gill Curve */}
        <path d="M42.5 27.2C40.5 30.2 40.5 33.8 42.5 36.8" stroke="#041829" strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
        {/* Eye */}
        <circle cx="46.8" cy="30.2" r="2.2" fill="#041829" />
        <circle cx="47.4" cy="29.6" r="0.8" fill="#ffffff" />
      </g>
      {/*Rising Ocean Bubbles */}
      <circle className="fin-bubble fin-bubble-1" cx="53.5" cy="23.5" r="1.7" fill="#bae6fd" />
      <circle className="fin-bubble fin-bubble-2" cx="49.5" cy="19.5" r="1.2" fill="#e0f2fe" />
    </svg>
  );
}

function CapsuleSwimmingFish() {
  return (
    <svg width="42" height="26" viewBox="8 15 48 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="capsuleFishBodyGrad" x1="12" y1="20" x2="54" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      {/* Animated Forked Tail Fin */}
      <path className="fin-tail" d="M22 32L9.5 21.5L14.8 32L9.5 42.5L22 32Z" fill="#0ea5e9" />
      {/* Dorsal & Ventral Fins */}
      <path d="M29 25L25 17.5L38.5 23.8L29 25Z" fill="#38bdf8" />
      <path d="M31 39.2L27.5 45.5L38 40.2L31 39.2Z" fill="#0369a1" />
      {/* Streamlined Fish Body */}
      <path
        d="M20.5 32C25.5 22.2 41.5 21.2 53.5 32C41.5 42.8 25.5 41.8 20.5 32Z"
        fill="url(#capsuleFishBodyGrad)"
      />
      {/* Belly Highlight */}
      <path
        d="M23 33.8C28.5 39.8 40.5 40.2 50.5 33.5"
        stroke="#bae6fd"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Gill Curve */}
      <path d="M42.5 27.2C40.5 30.2 40.5 33.8 42.5 36.8" stroke="#041829" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
      {/* Eye */}
      <circle cx="46.8" cy="30.2" r="2" fill="#041829" />
      <circle cx="47.4" cy="29.6" r="0.75" fill="#ffffff" />
      {/* Trailing Micro Bubble */}
      <circle cx="54.2" cy="24" r="1.3" fill="#0284c7" opacity="0.65" />
    </svg>
  );
}

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function BluefinChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [contact, setContact] = useState<ContactSettings>(DEFAULT_CONTACT_SETTINGS);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Hi! I am Fin, your BlueFin wellness assistant. Ask me anything about Bluefin Omega 3 Fish Oil 1000 mg, 500 mg, dosage, purity, or pharmacies.',
      showActions: false,
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadContact = () => fetchContactSettings().then(setContact);
    loadContact();
    window.addEventListener('bluefin-contact-updated', loadContact);
    return () => window.removeEventListener('bluefin-contact-updated', loadContact);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const careNumber = contact.phone?.trim() || contact.whatsapp?.trim() || '';
  const cleanPhone = (val: string) => val.replace(/[^+\d]/g, '');

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const priorHistory = messages.slice(1).slice(-6).map((m) => ({
      sender: m.sender,
      text: m.text,
    }));
    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    const controller = new AbortController();
    const clientTimeout = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: priorHistory,
        }),
        signal: controller.signal,
      });
      clearTimeout(clientTimeout);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const replyText =
        data?.reply ||
        'Bluefin Omega 3 Fish Oil is available in 1000 mg and 500 mg strengths, third-party tested for purity with zero fishy aftertaste.';
      setMessages((prev) => [...prev, { sender: 'bot', text: replyText, showActions: true }]);
    } catch {
      clearTimeout(clientTimeout);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'Bluefin Omega 3 Fish Oil is available in 1000 mg (EPA 180 mg / DHA 120 mg) and 500 mg (EPA 90 mg / DHA 60 mg), molecularly purified for zero fishy aftertaste.',
          showActions: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div style={{ position: 'fixed', bottom: '1.25rem', right: '1.25rem', zIndex: 1200 }}>
      {open && (
        <div
          style={{
            width: '365px',
            maxWidth: 'calc(100vw - 1.5rem)',
            background: '#ffffff',
            borderRadius: '20px',
            boxShadow: '0 22px 55px rgba(7, 33, 54, 0.28)',
            border: '1px solid #e2e8f0',
            overflow: 'hidden',
            marginBottom: '0.75rem',
            display: 'flex',
            flexDirection: 'column',
            height: '530px',
            maxHeight: 'calc(100vh - 6.5rem)',
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #072136, #0b2d49)',
              color: '#ffffff',
              padding: '0.95rem 1.15rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <BluefinMascot size={36} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Fin · BlueFin Assistant</div>
                <div style={{ fontSize: '0.72rem', color: '#38bdf8' }}>Ask anything about BlueFin Omega-3</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: 'none',
                color: '#ffffff',
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '1rem',
              }}
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            style={{
              padding: '1rem',
              overflowY: 'auto',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.8rem',
              background: '#f8fafc',
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '90%',
                  background: m.sender === 'user' ? '#072136' : '#ffffff',
                  color: m.sender === 'user' ? '#ffffff' : '#334155',
                  padding: '0.75rem 0.95rem',
                  borderRadius: '14px',
                  fontSize: '0.84rem',
                  lineHeight: 1.55,
                  border: m.sender === 'bot' ? '1px solid #e2e8f0' : 'none',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                }}
              >
                <div style={{ whiteSpace: 'pre-wrap' }}>
                  {m.sender === 'bot' ? renderFormattedText(m.text) : m.text}
                </div>

                {/* Customer Care & Shop Link right after every bot answer */}
                {m.sender === 'bot' && m.showActions && (
                  <div
                    style={{
                      marginTop: '0.7rem',
                      paddingTop: '0.65rem',
                      borderTop: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                      fontSize: '0.77rem',
                    }}
                  >
                    <div style={{ color: '#475569' }}>
                      Contact Customer Care for more info:{' '}
                      {careNumber ? (
                        <a
                          href={`tel:${cleanPhone(careNumber)}`}
                          style={{ color: '#0284c7', fontWeight: 700, textDecoration: 'none' }}
                        >
                          {careNumber}
                        </a>
                      ) : (
                        <Link
                          href="/contact"
                          onClick={() => setOpen(false)}
                          style={{ color: '#0284c7', fontWeight: 700, textDecoration: 'none' }}
                        >
                          {contact.support_email || 'Customer Care'}
                        </Link>
                      )}
                    </div>
                    <Link
                      href="/shop"
                      onClick={() => setOpen(false)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        alignSelf: 'flex-start',
                        background: '#072136',
                        color: '#ffffff',
                        padding: '0.4rem 0.85rem',
                        borderRadius: '999px',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                      }}
                    >
                      You can also shop from this link →
                    </Link>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  background: '#ffffff',
                  color: '#64748b',
                  padding: '0.65rem 0.9rem',
                  borderRadius: '14px',
                  fontSize: '0.82rem',
                  border: '1px solid #e2e8f0',
                }}
              >
                Fin is typing...
              </div>
            )}
          </div>

          {/* Quick Questions */}
          <div
            style={{
              padding: '0.6rem 0.85rem',
              background: '#ffffff',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              gap: '0.4rem',
              overflowX: 'auto',
              flexShrink: 0,
            }}
          >
            {QUICK_QUESTIONS.map((q, i) => (
              <button
                key={i}
                type="button"
                disabled={loading}
                onClick={() => sendQuestion(q)}
                style={{
                  background: '#f0f9ff',
                  color: '#0369a1',
                  border: '1px solid rgba(2, 132, 199, 0.25)',
                  borderRadius: '999px',
                  padding: '0.32rem 0.7rem',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleFormSubmit}
            style={{
              padding: '0.65rem 0.85rem',
              background: '#ffffff',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              gap: '0.5rem',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about 1000 mg, 500 mg, dosage..."
              disabled={loading}
              style={{
                flex: 1,
                padding: '0.6rem 0.85rem',
                borderRadius: '999px',
                border: '1px solid #cbd5e1',
                fontSize: '0.84rem',
                color: '#072136',
                background: '#f8fafc',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              style={{
                background: '#0284c7',
                color: '#ffffff',
                border: 'none',
                borderRadius: '999px',
                padding: '0.6rem 0.95rem',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                opacity: loading || !input.trim() ? 0.55 : 1,
              }}
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Aquarium Capsule Trigger */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open Bluefin Assistant"
        className={`ask-fin-trigger ${open ? 'is-open' : ''}`}
      >
        {/* Underwater Aquarium Layer (Clipped to Capsule) */}
        <span className="ask-fin-aquarium" aria-hidden="true">
          <span className="ask-fin-caustic-glow" />
          <span className="ask-fin-swimmer">
            <CapsuleSwimmingFish />
          </span>
          <span className="ask-fin-shimmer-bar" />
        </span>

        {/* Soft Contrast Halo so "Ask Fin" text is never hindered */}
        <span className="ask-fin-text-shield" aria-hidden="true" />

        {/* Foreground Crisp Label */}
        <span className="ask-fin-content">
          <span className="ask-fin-live-dot" aria-hidden="true" />
          <span className="ask-fin-label">Ask Fin</span>
        </span>
      </button>
    </div>
  );
}
