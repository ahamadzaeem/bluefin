'use client';
import { useState } from 'react';
import Link from 'next/link';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  link?: { label: string; href: string };
}

const FAQ_ANSWERS: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: 'What is Bluefin Omega 3?',
    a: 'Bluefin Omega 3 Fish Oil is a pure, molecularly distilled marine Omega-3 supplement sourced from sustainably caught Indian coastal pelagic fish (sardines & mackerel), formulated for heart, brain, joint, and eye wellness.',
    link: { label: 'Explore Why Bluefin →', href: '/why-bluefin' }
  },
  {
    q: 'Difference between 1000 mg and 500 mg?',
    a: 'Bluefin Omega 3 Fish Oil 1000 mg (Blue Label) provides EPA 180 mg & DHA 120 mg per softgel (60 softgels, 2-month supply) for adults. Bluefin Omega 3 Fish Oil 500 mg (Orange Label) provides EPA 90 mg & DHA 60 mg in an easy-to-swallow mini softgel (60 softgels, 1-month supply) ideal for teenagers (12+) and seniors.',
    link: { label: 'Compare Both in Shop →', href: '/shop' }
  },
  {
    q: 'What are EPA and DHA?',
    a: 'EPA (Eicosapentaenoic Acid) supports cardiovascular arterial elasticity and healthy inflammation response, while DHA (Docosahexaenoic Acid) is a structural lipid for brain neuroplasticity, memory, and retinal comfort.',
    link: { label: 'View Wellness Benefits →', href: '/wellness' }
  },
  {
    q: 'How should I take the softgels?',
    a: 'Take 1 softgel daily with water, preferably after a meal. Swallow whole without chewing. For specific medical conditions or pregnancy, please consult a qualified healthcare professional.',
    link: { label: 'Read Dosage Guide →', href: '/wellness' }
  },
  {
    q: 'Where can I purchase Bluefin?',
    a: 'You can order directly on our website with Express Delivery across Kerala, or find Bluefin at registered pharmacies across Kerala.',
    link: { label: 'Go to Shop →', href: '/shop' }
  }
];

function BluefinMascot({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="30" fill="#072136" stroke="#38bdf8" strokeWidth="2.5" />
      <path d="M16 35c4-11 16-16 27-12 5 2 8 6 9 10-4 2-8 1-11-1-3 5-9 8-16 7-4 0-7-2-9-4Z" fill="#38bdf8" />
      <path d="M12 37l6-4-2 7-4-3Z" fill="#0284c7" />
      <circle cx="42" cy="29" r="2.2" fill="#072136" />
      <circle cx="42.6" cy="28.4" r="0.8" fill="#ffffff" />
      <path d="M36 35c2 1.5 5 1.5 7 0" stroke="#072136" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function BluefinChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Hi! I am Fin, your Bluefin wellness assistant. Ask me anything about Bluefin Omega 3 Fish Oil 1000 mg or 500 mg.'
    }
  ]);

  const handleSelectQuestion = (item: typeof FAQ_ANSWERS[0]) => {
    setMessages(prev => [
      ...prev,
      { sender: 'user', text: item.q },
      { sender: 'bot', text: item.a, link: item.link }
    ]);
  };

  return (
    <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 1200 }}>
      {open && (
        <div
          style={{
            width: '340px',
            maxWidth: 'calc(100vw - 2rem)',
            background: '#ffffff',
            borderRadius: '20px',
            boxShadow: '0 20px 50px rgba(7, 33, 54, 0.25)',
            border: '1px solid #e2e8f0',
            overflow: 'hidden',
            marginBottom: '0.85rem',
            display: 'flex',
            flexDirection: 'column',
            maxHeight: '500px'
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #072136, #0b2d49)',
              color: '#ffffff',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <BluefinMascot size={36} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Fin · Bluefin Assistant</div>
                <div style={{ fontSize: '0.72rem', color: '#38bdf8' }}>Online · Product & Dosage Guide</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: '#ffffff',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                cursor: 'pointer',
                fontWeight: 700
              }}
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div style={{ padding: '1rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem', background: '#f8fafc' }}>
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '88%',
                  background: m.sender === 'user' ? '#072136' : '#ffffff',
                  color: m.sender === 'user' ? '#ffffff' : '#334155',
                  padding: '0.7rem 0.9rem',
                  borderRadius: '14px',
                  fontSize: '0.83rem',
                  lineHeight: 1.5,
                  border: m.sender === 'bot' ? '1px solid #e2e8f0' : 'none',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
                }}
              >
                <div>{m.text}</div>
                {m.link && (
                  <Link
                    href={m.link.href}
                    onClick={() => setOpen(false)}
                    style={{
                      display: 'inline-block',
                      marginTop: '0.45rem',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#0284c7',
                      textDecoration: 'none'
                    }}
                  >
                    {m.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Quick FAQ Chips */}
          <div style={{ padding: '0.75rem 1rem', background: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              Quick Questions
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {FAQ_ANSWERS.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectQuestion(item)}
                  style={{
                    background: '#f0f9ff',
                    color: '#0369a1',
                    border: '1px solid rgba(2, 132, 199, 0.25)',
                    borderRadius: '999px',
                    padding: '0.35rem 0.7rem',
                    fontSize: '0.73rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  {item.q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Floating Mascot Trigger */}
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-label="Open Bluefin Assistant"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          background: '#072136',
          color: '#ffffff',
          border: '2px solid #38bdf8',
          borderRadius: '999px',
          padding: '0.45rem 1rem 0.45rem 0.45rem',
          boxShadow: '0 10px 28px rgba(7, 33, 54, 0.35)',
          cursor: 'pointer',
          marginLeft: 'auto'
        }}
      >
        <BluefinMascot size={38} />
        <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>Ask Fin</span>
      </button>
    </div>
  );
}
