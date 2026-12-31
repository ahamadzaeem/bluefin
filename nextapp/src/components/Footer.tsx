'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import { fetchContactSettings, DEFAULT_CONTACT_SETTINGS, ContactSettings } from '@/lib/cms';
import {
  WhatsAppAppLogo,
  InstagramAppLogo,
  FacebookAppLogo,
  XTwitterAppLogo,
  LinkedInAppLogo,
  YouTubeAppLogo,
  EmailAppLogo,
} from './SocialBrandLogos';

export default function Footer() {
  const [contact, setContact] = useState<ContactSettings>(DEFAULT_CONTACT_SETTINGS);

  useEffect(() => {
    const load = () => fetchContactSettings().then(setContact);
    load();
    window.addEventListener('bluefin-contact-updated', load);
    return () => window.removeEventListener('bluefin-contact-updated', load);
  }, []);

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
              <li><Link href="/#reviews">Reviews</Link></li>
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
          <div className="social-links" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                title="Email"
                style={{ width: 'auto', height: 'auto', border: 'none', borderRadius: '10px', background: 'transparent' }}
              >
                <EmailAppLogo size={36} />
              </a>
            )}
            <a
              href={getWhatsAppHref(contact.whatsapp)}
              target={contact.whatsapp ? '_blank' : undefined}
              rel={contact.whatsapp ? 'noopener noreferrer' : undefined}
              aria-label="WhatsApp"
              title="WhatsApp"
              style={{ width: 'auto', height: 'auto', border: 'none', borderRadius: '10px', background: 'transparent' }}
            >
              <WhatsAppAppLogo size={36} />
            </a>
            <a
              href={contact.instagram_url || '/contact'}
              target={contact.instagram_url ? '_blank' : undefined}
              rel={contact.instagram_url ? 'noopener noreferrer' : undefined}
              aria-label="Instagram"
              title="Instagram"
              style={{ width: 'auto', height: 'auto', border: 'none', borderRadius: '10px', background: 'transparent' }}
            >
              <InstagramAppLogo size={36} />
            </a>
            <a
              href={contact.facebook_url || '/contact'}
              target={contact.facebook_url ? '_blank' : undefined}
              rel={contact.facebook_url ? 'noopener noreferrer' : undefined}
              aria-label="Facebook"
              title="Facebook"
              style={{ width: 'auto', height: 'auto', border: 'none', borderRadius: '10px', background: 'transparent' }}
            >
              <FacebookAppLogo size={36} />
            </a>
            <a
              href={contact.twitter_url || '/contact'}
              target={contact.twitter_url ? '_blank' : undefined}
              rel={contact.twitter_url ? 'noopener noreferrer' : undefined}
              aria-label="X (Twitter)"
              title="X (Twitter)"
              style={{ width: 'auto', height: 'auto', border: 'none', borderRadius: '10px', background: 'transparent' }}
            >
              <XTwitterAppLogo size={36} />
            </a>
            <a
              href={contact.linkedin_url || '/contact'}
              target={contact.linkedin_url ? '_blank' : undefined}
              rel={contact.linkedin_url ? 'noopener noreferrer' : undefined}
              aria-label="LinkedIn"
              title="LinkedIn"
              style={{ width: 'auto', height: 'auto', border: 'none', borderRadius: '10px', background: 'transparent' }}
            >
              <LinkedInAppLogo size={36} />
            </a>
            {contact.youtube_url && (
              <a
                href={contact.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
                style={{ width: 'auto', height: 'auto', border: 'none', borderRadius: '10px', background: 'transparent' }}
              >
                <YouTubeAppLogo size={36} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
