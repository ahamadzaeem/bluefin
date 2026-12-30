'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import { fetchContactSettings, DEFAULT_CONTACT_SETTINGS, ContactSettings } from '@/lib/cms';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState<ContactSettings>(DEFAULT_CONTACT_SETTINGS);

  useEffect(() => {
    fetchContactSettings().then(setContact);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you! ${email} has been subscribed to BlueFin updates.`);
    setEmail('');
  };

  const cleanPhone = (val: string) => val.replace(/[^+\d]/g, '');
  const getWhatsAppHref = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return '/contact';
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
    return `https://wa.me/${cleanPhone(trimmed).replace(/^\+/, '')}`;
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main-row">
          <div className="footer-col-brand">
            <Link href="/" className="footer-brand-logo" style={{ textDecoration: 'none' }}>
              <Logo className="text-white" />
            </Link>
            <p className="footer-tagline">Better Omega-3.<br />Brighter Tomorrows.</p>
            <div className="footer-purity-badges">
              {['GMP Certified', 'Molecularly Distilled', 'Third-Party Tested'].map(b => (
                <span key={b} className="badge-mini">{b}</span>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Shop</h4>
            <ul className="footer-links">
              <li><Link href="/shop#card1000mg">Omega 3 Fish Oil 1000 mg</Link></li>
              <li><Link href="/shop#card500mg">Omega 3 Fish Oil 500 mg</Link></li>
              <li><Link href="/shop">All Products</Link></li>
              <li><Link href="/wellness">Everyday Wellness Routine</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Learn</h4>
            <ul className="footer-links">
              <li><Link href="/why-bluefin">Why BlueFin</Link></li>
              <li><Link href="/our-story">Our Story</Link></li>
              <li><Link href="/wellness#clinical-studies">Clinical Studies</Link></li>
              <li><Link href="/quality-check">Quality Check</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact &amp; Support</h4>
            <ul className="footer-links" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {contact.support_email && (
                <li>
                  <a
                    href={`mailto:${contact.support_email}`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span>{contact.support_email}</span>
                  </a>
                </li>
              )}
              {contact.email && contact.email !== contact.support_email && (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
                    </svg>
                    <span>{contact.email}</span>
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a
                    href={`tel:${cleanPhone(contact.phone)}`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>{contact.phone}</span>
                  </a>
                </li>
              )}
              {contact.whatsapp && (
                <li>
                  <a
                    href={getWhatsAppHref(contact.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    <span>WhatsApp: {contact.whatsapp}</span>
                  </a>
                </li>
              )}
              {contact.address && (
                <li style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.55rem', color: 'rgba(255,255,255,0.72)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '3px' }}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{contact.address}</span>
                </li>
              )}
              <li>
                <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  <span>Contact Page</span>
                </Link>
              </li>
              <li>
                <Link href="/#where-to-find" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  <span>Pharmacy Locator</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col-newsletter">
            <h4 className="footer-heading">Join Our Newsletter</h4>
            <p className="newsletter-sub">Get wellness tips, dosage guides, and subscriber-only offers.</p>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <div className="input-wrap">
                <input
                  type="email"
                  placeholder="Your email address"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  aria-label="Email for newsletter"
                />
                <button type="submit" className="newsletter-submit-btn" aria-label="Subscribe">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </form>
            <p className="privacy-note">We respect your privacy. Unsubscribe anytime.</p>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="copyright-text">© 2026 BlueFin. All rights reserved.</div>
          <div className="legal-links">
            <Link href="/faq">Privacy Policy</Link>
            <span className="sep">•</span>
            <Link href="/faq">Terms of Service</Link>
            <span className="sep">•</span>
            <Link href="/quality-check">Quality Guarantee</Link>
          </div>
          <div className="social-links" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                title="Email"
                style={{
                  background: 'linear-gradient(135deg, #0284c7, #38bdf8)',
                  borderColor: 'rgba(56, 189, 248, 0.5)',
                  color: '#ffffff',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            )}
            {contact.phone && (
              <a
                href={`tel:${cleanPhone(contact.phone)}`}
                aria-label="Phone"
                title="Phone"
                style={{
                  background: '#10b981',
                  borderColor: '#34d399',
                  color: '#ffffff',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            )}
            <a
              href={getWhatsAppHref(contact.whatsapp)}
              target={contact.whatsapp ? '_blank' : undefined}
              rel={contact.whatsapp ? 'noopener noreferrer' : undefined}
              aria-label="WhatsApp"
              title="WhatsApp"
              style={{
                background: '#25D366',
                borderColor: '#25D366',
                color: '#ffffff',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
            <a
              href={contact.instagram_url || '/contact'}
              target={contact.instagram_url ? '_blank' : undefined}
              rel={contact.instagram_url ? 'noopener noreferrer' : undefined}
              aria-label="Instagram"
              title="Instagram"
              style={{
                background: 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                borderColor: 'transparent',
                color: '#ffffff',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href={contact.facebook_url || '/contact'}
              target={contact.facebook_url ? '_blank' : undefined}
              rel={contact.facebook_url ? 'noopener noreferrer' : undefined}
              aria-label="Facebook"
              title="Facebook"
              style={{
                background: '#1877F2',
                borderColor: '#1877F2',
                color: '#ffffff',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            {contact.linkedin_url && (
              <a
                href={contact.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                style={{
                  background: '#0A66C2',
                  borderColor: '#0A66C2',
                  color: '#ffffff',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            )}
            {contact.youtube_url && (
              <a
                href={contact.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
                style={{
                  background: '#FF0000',
                  borderColor: '#FF0000',
                  color: '#ffffff',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
