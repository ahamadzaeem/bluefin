'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { fetchContactSettings, DEFAULT_CONTACT_SETTINGS, ContactSettings } from '@/lib/cms';

export default function ContactPage() {
  const [contact, setContact] = useState<ContactSettings>(DEFAULT_CONTACT_SETTINGS);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    fetchContactSettings().then(setContact);
  }, []);

  const cleanPhone = (val: string) => val.replace(/[^+\d]/g, '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetEmail = contact.support_email || contact.email || 'support@bluefinwellness.com';
    const mailtoSubject = encodeURIComponent(subject || `BlueFin Inquiry from ${name}`);
    const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const contactCards = [
    contact.email && {
      label: 'Primary Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
    contact.support_email && contact.support_email !== contact.email && {
      label: 'Customer Support',
      value: contact.support_email,
      href: `mailto:${contact.support_email}`,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
    },
    contact.phone && {
      label: 'Phone',
      value: contact.phone,
      href: `tel:${cleanPhone(contact.phone)}`,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
    contact.whatsapp && {
      label: 'WhatsApp',
      value: contact.whatsapp,
      href:
        contact.whatsapp.trim().startsWith('http://') || contact.whatsapp.trim().startsWith('https://')
          ? contact.whatsapp.trim()
          : `https://wa.me/${cleanPhone(contact.whatsapp).replace(/^\+/, '')}`,
      external: true,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      ),
    },
    contact.address && {
      label: 'Office Address',
      value: contact.address,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ].filter(Boolean) as Array<{
    label: string;
    value: string;
    href?: string;
    external?: boolean;
    icon: React.ReactNode;
  }>;

  const socialChannels = [
    contact.instagram_url && {
      name: 'Instagram',
      href: contact.instagram_url,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    contact.facebook_url && {
      name: 'Facebook',
      href: contact.facebook_url,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    contact.linkedin_url && {
      name: 'LinkedIn',
      href: contact.linkedin_url,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    contact.youtube_url && {
      name: 'YouTube',
      href: contact.youtube_url,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      ),
    },
  ].filter(Boolean) as Array<{ name: string; href: string; icon: React.ReactNode }>;

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.85rem 1rem',
    borderRadius: '12px',
    border: '1px solid #cbd5e1',
    fontSize: '0.94rem',
    color: '#072136',
    background: '#f8fafc',
    outline: 'none',
  };

  return (
    <>
      <Header />

      <main>
        {/* HERO BANNER */}
        <section className="subpage-hero-wrapper" style={{ minHeight: '460px', textAlign: 'center' }}>
          <img
            src="/assets/hero_faq.jpg"
            alt="Contact BlueFin Wellness"
            className="subpage-hero-bg"
            style={{ opacity: 0.42 }}
          />
          <div
            className="subpage-hero-overlay"
            style={{ background: 'linear-gradient(180deg, rgba(4, 18, 32, 0.78) 0%, rgba(7, 33, 54, 0.94) 100%)' }}
          />
          <div className="subpage-hero-content" style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center' }}>
            <div className="subpage-eyebrow" style={{ letterSpacing: '0.16em' }}>
              WE ARE HERE TO HELP
            </div>
            <h1 className="subpage-title" style={{ margin: '0 auto 1.25rem', maxWidth: '760px' }}>
              Get in Touch with BlueFin
            </h1>
            <p className="subpage-subtitle" style={{ margin: '0 auto', maxWidth: '600px' }}>
              Have questions about BlueFin Omega 3 Fish Oil, dosage, pharmacy availability, or wholesale inquiries? Reach out through any channel below.
            </p>
          </div>
        </section>

        {/* CONTACT DETAILS + INQUIRY FORM */}
        <section className="subpage-content" style={{ background: '#f8fafc', padding: '5.5rem 1.5rem' }}>
          <div className="subpage-container" style={{ maxWidth: '1140px', margin: '0 auto' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
                gap: '2.5rem',
                alignItems: 'start',
              }}
            >
              {/* Left Column: Direct Contact Channels */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <div className="section-eyebrow" style={{ letterSpacing: '0.15em', color: '#0284c7', marginBottom: '0.4rem' }}>
                    DIRECT CHANNELS
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: '#072136', marginBottom: '0.6rem' }}>
                    Contact Information
                  </h2>
                  <p style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.65 }}>
                    Connect directly with our team for product guidance, pharmacy partnerships, or order support.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                  {contactCards.map((item) => {
                    const inner = (
                      <div
                        style={{
                          background: '#ffffff',
                          borderRadius: '16px',
                          padding: '1.35rem 1.5rem',
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 4px 18px rgba(7, 33, 54, 0.04)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1.1rem',
                        }}
                      >
                        <div
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.12), rgba(56, 189, 248, 0.06))',
                            border: '1px solid rgba(2, 132, 199, 0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {item.icon}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748b', marginBottom: '0.2rem' }}>
                            {item.label}
                          </div>
                          <div style={{ fontSize: '1rem', fontWeight: 600, color: '#072136', wordBreak: 'break-word' }}>
                            {item.value}
                          </div>
                        </div>
                      </div>
                    );

                    if (!item.href) return <div key={item.label}>{inner}</div>;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        style={{ textDecoration: 'none' }}
                      >
                        {inner}
                      </a>
                    );
                  })}
                </div>

                {socialChannels.length > 0 && (
                  <div style={{ marginTop: '0.75rem' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b', marginBottom: '0.75rem' }}>
                      Follow BlueFin
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      {socialChannels.map((soc) => (
                        <a
                          key={soc.name}
                          href={soc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.6rem 1.1rem',
                            borderRadius: '999px',
                            background: '#ffffff',
                            border: '1px solid #cbd5e1',
                            color: '#072136',
                            fontSize: '0.84rem',
                            fontWeight: 600,
                            textDecoration: 'none',
                          }}
                        >
                          {soc.icon}
                          {soc.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Message Form */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: '22px',
                  padding: '2.5rem',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 30px rgba(7, 33, 54, 0.05)',
                }}
              >
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', color: '#072136', marginBottom: '0.4rem' }}>
                  Send Us a Message
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.75rem' }}>
                  Fill out the form below and our team will get back to you promptly.
                </p>

                {sent && (
                  <div
                    style={{
                      padding: '0.9rem 1.15rem',
                      borderRadius: '12px',
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      color: '#065f46',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      marginBottom: '1.25rem',
                    }}
                  >
                    Your email client has been opened with your message. Thank you for reaching out to BlueFin!
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#072136', marginBottom: '0.4rem' }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#072136', marginBottom: '0.4rem' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#072136', marginBottom: '0.4rem' }}>
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Product inquiry, pharmacy partnership, order help..."
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#072136', marginBottom: '0.4rem' }}>
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you?"
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>

                  <button type="submit" className="btn btn-navy-pill" style={{ padding: '0.95rem 2rem', fontSize: '0.92rem', marginTop: '0.4rem' }}>
                    Send Message →
                  </button>
                </form>

                <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #f1f5f9', fontSize: '0.84rem', color: '#64748b' }}>
                  Looking for quick answers? Visit our <Link href="/faq" style={{ color: '#0284c7', fontWeight: 600 }}>FAQ page</Link> or inspect lab reports on <Link href="/quality-check" style={{ color: '#0284c7', fontWeight: 600 }}>Quality Check</Link>.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
