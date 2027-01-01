'use client';
import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PharmacyLocatorModal from '@/components/PharmacyLocatorModal';
import { useCart } from '@/context/CartContext';
import { productData } from '@/components/ProductsSection';

export default function ShopPage() {
  const { addToCart, shopifyImages, shopifyProducts } = useCart();
  const [modalProduct, setModalProduct] = useState<string | null>(null);
  const [pharmacyModalOpen, setPharmacyModalOpen] = useState(false);
  const [selectedQty, setSelectedQty] = useState<{ [key: string]: number }>({ '1000': 1, '500': 1 });

  const handleQtyChange = (key: string, delta: number) => {
    setSelectedQty(prev => ({
      ...prev,
      [key]: Math.max(1, (prev[key] || 1) + delta)
    }));
  };

  const productsList = [
    {
      id: 'bf-1000',
      key: '1000',
      name: shopifyProducts['1000']?.title || 'Bluefin Omega 3 Fish Oil',
      tag: 'HIGH POTENCY FORMULA',
      strength: '1000 mg | EPA 180 mg | DHA 120 mg per Softgel',
      price: shopifyProducts['1000']?.price ?? 990,
      compareAtPrice: shopifyProducts['1000']?.compareAtPrice,
      availableForSale: shopifyProducts['1000']?.availableForSale ?? true,
      variantId: shopifyProducts['1000']?.variantId,
      image: shopifyImages['1000'] || '',
      badge: 'BESTSELLER',
      idealFor: shopifyProducts['1000']?.description || 'Active adults, cardiovascular support, intensive cognitive focus & joint flexibility.',
      features: [
        '1000 mg Coastal Pelagic Fish Oil per softgel (18/12 Grade)',
        'Zero Fishy Burps',
        'Triple molecular distillation for heavy metals & toxins',
        'Natural Vitamin E antioxidant preservation',
        '60 Softgels (One-Month Supply)'
      ]
    },
    {
      id: 'bf-500',
      key: '500',
      name: shopifyProducts['500']?.title || 'Bluefin Omega 3 Fish Oil',
      tag: 'GENTLE EVERYDAY FORMULA',
      strength: '500 mg | EPA 90 mg | DHA 60 mg per Softgel',
      price: shopifyProducts['500']?.price ?? 590,
      compareAtPrice: shopifyProducts['500']?.compareAtPrice,
      availableForSale: shopifyProducts['500']?.availableForSale ?? true,
      variantId: shopifyProducts['500']?.variantId,
      image: shopifyImages['500'] || '',
      badge: 'FAMILY FAVORITE',
      idealFor: shopifyProducts['500']?.description || 'Seniors, teenagers (12+), first-time fish oil users, and gentle daily baseline health.',
      features: [
        '500 mg Coastal Pelagic Fish Oil per mini-softgel (EPA 90 mg / DHA 60 mg)',
        'Easy to Swallow & Zero Fishy Burps',
        'Optimal daily baseline for immunity & cellular health',
        'Purified to strict European Pharmacopoeia standards',
        '60 Mini Softgels – One Month Supply'
      ]
    }
  ];

  return (
    <>
      <Header />

      <main>
        {/* HERO BANNER */}
        <section className="subpage-hero-wrapper" style={{ minHeight: '340px', padding: '6.5rem 1.5rem 3rem' }}>
          <img
            src="/assets/hero_shop.jpg"
            alt="Deep ocean water with golden sunlight caustics"
            className="subpage-hero-bg"
          />
          <div className="subpage-hero-overlay overlay-shop" />

          <div className="subpage-hero-content" style={{ maxWidth: '920px', textAlign: 'center', margin: '0 auto' }}>
            <h1 className="subpage-title" style={{ marginBottom: '0.85rem' }}>
              Pure Omega 3 Fatty Acid.<br />Made for Everyday Life.
            </h1>

            <p className="subpage-subtitle" style={{ margin: '0 auto 1.5rem', color: '#e2e8f0' }}>
              Sustainably caught pelagic fish oil, molecularly purified and maximum bioabsorption without fishy aftertaste.
            </p>

            {/* Hero Feature Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)', border: '1px solid rgba(16, 185, 129, 0.4)', padding: '0.45rem 1rem', borderRadius: '999px', fontSize: '0.82rem', color: '#ffffff' }}>
                <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span> Zero Fishy Burps
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)', border: '1px solid rgba(16, 185, 129, 0.4)', padding: '0.45rem 1rem', borderRadius: '999px', fontSize: '0.82rem', color: '#ffffff' }}>
                <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span> Indian Coastal Pelagic Catch
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)', border: '1px solid rgba(16, 185, 129, 0.4)', padding: '0.45rem 1rem', borderRadius: '999px', fontSize: '0.82rem', color: '#ffffff' }}>
                <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span> Free India Express Shipping
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS LISTING */}
        <section className="subpage-content" style={{ background: '#f8fafc', paddingTop: '3.5rem', paddingBottom: '7rem' }}>
          <div className="subpage-container">
            {/* Product Cards Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '2rem'
              }}
            >
              {productsList.map(prod => (
                <div
                  key={prod.id}
                  id={`card-${prod.id}`}
                  style={{
                    background: '#ffffff',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 30px rgba(7, 33, 54, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    scrollMarginTop: '100px'
                  }}
                >
                  {/* Top Badge & Image Header */}
                  <div
                    style={{
                      background: '#ffffff',
                      padding: '3rem 2rem 2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      position: 'relative',
                      borderBottom: '1px solid #f1f5f9'
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        top: '1.25rem',
                        left: '1.5rem',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        padding: '0.35rem 0.85rem',
                        borderRadius: '999px',
                        background: prod.key === '1000' ? '#072136' : '#0284c7',
                        color: '#ffffff'
                      }}
                    >
                      {prod.badge}
                    </span>

                    {prod.image ? (
                      <div
                        style={{
                          height: '280px',
                          display: 'flex',
                          alignItems: 'flex-end',
                          justifyContent: 'center',
                          width: '100%'
                        }}
                      >
                        <img
                          src={prod.image}
                          alt={prod.name}
                          style={{
                            height: prod.key === '1000' ? '280px' : '232px',
                            objectFit: 'contain',
                            mixBlendMode: 'multiply'
                          }}
                        />
                      </div>
                    ) : (
                      <div
                        aria-label={`Loading ${prod.name}`}
                        style={{
                          width: '200px',
                          height: '280px',
                          borderRadius: '18px',
                          background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)',
                          backgroundSize: '200% 100%',
                          animation: 'shimmerPulse 1.4s ease-in-out infinite'
                        }}
                      />
                    )}
                  </div>

                  {/* Body Content */}
                  <div style={{ padding: '2.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        color: '#0284c7',
                        textTransform: 'uppercase',
                        marginBottom: '0.5rem'
                      }}
                    >
                      {prod.tag}
                    </div>

                    <h2
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.75rem',
                        color: '#072136',
                        lineHeight: 1.25,
                        marginBottom: '0.5rem'
                      }}
                    >
                      {prod.name}
                    </h2>

                    <div style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 500, marginBottom: '1.25rem' }}>
                      {prod.strength}
                    </div>

                    <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                      {prod.idealFor}
                    </p>

                    <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1.25rem', marginBottom: '1.75rem' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#072136', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Key Highlights:
                      </div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {prod.features.map((feat, idx) => (
                          <li key={idx} style={{ fontSize: '0.85rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span> {feat}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price & Actions */}
                    <div style={{ marginTop: 'auto', borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.45rem' }}>
                          <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#072136' }}>₹</span>
                          <span style={{ fontSize: '2rem', fontWeight: 700, color: '#072136', fontFamily: 'var(--font-serif)' }}>
                            {prod.price}
                          </span>
                          {prod.compareAtPrice && prod.compareAtPrice > prod.price && (
                            <>
                              <span style={{ fontSize: '1rem', color: '#94a3b8', textDecoration: 'line-through', marginLeft: '0.2rem' }}>
                                ₹{prod.compareAtPrice}
                              </span>
                              <span
                                style={{
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  color: '#059669',
                                  background: '#d1fae5',
                                  padding: '0.22rem 0.6rem',
                                  borderRadius: '999px'
                                }}
                              >
                                {Math.round(((prod.compareAtPrice - prod.price) / prod.compareAtPrice) * 100)}% OFF
                              </span>
                            </>
                          )}
                          <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>/ 60 Softgels</span>
                          {!prod.availableForSale && (
                            <span
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                color: '#dc2626',
                                background: '#fee2e2',
                                padding: '0.25rem 0.65rem',
                                borderRadius: '999px'
                              }}
                            >
                              OUT OF STOCK
                            </span>
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <Link
                            href={prod.key === '1000' ? '/products/bluefin-omega-3-1000-mg' : '/products/bluefin-omega-3-500-mg'}
                            style={{
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              color: '#0284c7',
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.25rem'
                            }}
                          >
                            View Details & Photos →
                          </Link>
                          <button
                            onClick={() => setModalProduct(prod.key)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#64748b',
                              fontSize: '0.82rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                              textDecoration: 'underline'
                            }}
                          >
                            Supplement Facts
                          </button>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {/* Qty Selector */}
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            border: '1px solid #cbd5e1',
                            borderRadius: '999px',
                            background: '#f8fafc',
                            padding: '0.2rem'
                          }}
                        >
                          <button
                            onClick={() => handleQtyChange(prod.key, -1)}
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              border: 'none',
                              background: '#ffffff',
                              cursor: 'pointer',
                              fontWeight: 700,
                              color: '#072136'
                            }}
                          >
                            -
                          </button>
                          <span style={{ padding: '0 0.85rem', fontWeight: 600, fontSize: '0.9rem', color: '#072136' }}>
                            {selectedQty[prod.key] || 1}
                          </span>
                          <button
                            onClick={() => handleQtyChange(prod.key, 1)}
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              border: 'none',
                              background: '#ffffff',
                              cursor: 'pointer',
                              fontWeight: 700,
                              color: '#072136'
                            }}
                          >
                            +
                          </button>
                        </div>

                        {/* Add to Cart Button */}
                        <button
                          className="btn btn-navy-pill"
                          disabled={!prod.availableForSale}
                          style={{
                            flex: 1,
                            padding: '0.85rem 1.25rem',
                            fontSize: '0.85rem',
                            letterSpacing: '0.08em',
                            opacity: prod.availableForSale ? 1 : 0.55,
                            cursor: prod.availableForSale ? 'pointer' : 'not-allowed',
                            background: prod.availableForSale ? undefined : '#64748b'
                          }}
                          onClick={() => {
                            if (!prod.availableForSale) return;
                            addToCart({
                              id: prod.id,
                              variantId: prod.variantId,
                              name: prod.name,
                              price: prod.price,
                              strength: prod.strength,
                              img: prod.image,
                              qty: selectedQty[prod.key] || 1
                            });
                          }}
                        >
                          {prod.availableForSale ? 'ADD TO CART' : 'OUT OF STOCK'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Highlights (3rd Section) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.5rem',
                marginTop: '4rem',
                background: '#ffffff',
                padding: '1.75rem 2rem',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0, 30, 60, 0.05)',
                border: '1px solid rgba(226, 232, 240, 0.8)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(2, 132, 199, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12c3-4 6-4 9 0 3-4 6-4 9 0" />
                    <path d="M2 16c3-4 6-4 9 0 3-4 6-4 9 0" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#072136' }}>Indian Pelagic Catch</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Sustainably caught sardines & mackerel</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(2, 132, 199, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#072136' }}>Zero Fishy Burps</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(2, 132, 199, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13" rx="2" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#072136' }}>Free Express Delivery</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Across India</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(2, 132, 199, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 18h12" />
                    <path d="M3 22h18" />
                    <path d="M14 22a7 7 0 1 0-4 0" />
                    <path d="M9 14h6" />
                    <path d="M12 6v8" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#072136' }}>GMP Certified</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Third-party lab tested</div>
                </div>
              </div>
            </div>

            {/* Offline Kerala Pharmacy Availability Callout */}
            <div
              style={{
                marginTop: '5rem',
                background: 'linear-gradient(135deg, #072136 0%, #0a3556 100%)',
                color: 'white',
                padding: '3rem',
                borderRadius: '24px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                alignItems: 'center',
                gap: '2rem'
              }}
            >
              <div>
                <div style={{ color: '#38bdf8', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  Prefer Buying Locally?
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', marginBottom: '1rem', fontWeight: 400 }}>
                  Available in 1000+ Registered Pharmacies
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '520px' }}>
                  Ask your neighborhood pharmacist across India for BlueFin Omega-3 the Elixir of life.
                </p>
              </div>
              <div style={{ textAlign: 'left' }}>
                <button
                  type="button"
                  onClick={() => setPharmacyModalOpen(true)}
                  className="btn btn-pill-nav"
                  style={{ padding: '0.9rem 1.8rem', display: 'inline-block' }}
                >
                  SHOW THE PHARMACY
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SUPPLEMENT FACTS MODAL */}
      {modalProduct && (
        <>
          <div className="product-modal-backdrop active" onClick={() => setModalProduct(null)} />
          <div className="product-modal active">
            <button className="modal-close-btn" onClick={() => setModalProduct(null)} aria-label="Close dialog">
              ✕
            </button>
            {(() => {
              const p = productData[modalProduct];
              if (!p) return null;
              const live = shopifyProducts[modalProduct];
              const liveTitle = live?.title || p.title;
              const livePrice = typeof live?.price === 'number' ? live.price : p.price;
              const liveDesc = live?.description || p.desc;
              const liveImg = shopifyImages[modalProduct] || live?.imageUrl || '';
              return (
                <div className="modal-content-grid">
                  <div className="modal-img-col" style={{ background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {liveImg ? (
                      <img src={liveImg} alt={liveTitle} className="modal-bottle-img" style={{ mixBlendMode: 'multiply' }} />
                    ) : (
                      <div style={{ width: '200px', height: '260px', borderRadius: '16px', background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)', backgroundSize: '200% 100%', animation: 'shimmerPulse 1.4s ease-in-out infinite' }} />
                    )}
                  </div>
                  <div className="modal-info-col">
                    <div className="card-badge" style={{ display: 'inline-block', marginBottom: '0.5rem' }}>{p.tag}</div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--color-navy-deep)' }}>{liveTitle}</h3>
                    <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '0.75rem 0 1.25rem' }}>{liveDesc}</p>
                    <div className="supp-facts-box">
                      <div className="supp-facts-title">Supplement Facts (60 Softgels / Bottle)</div>
                      {p.specs.map((s: { label: string; val: string }) => (
                        <div key={s.label} className="supp-row">
                          <span>{s.label}</span>
                          <strong>{s.val}</strong>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                      <div className="price-wrap">
                        <span className="currency">₹</span>
                        <span className="amount">{livePrice}</span>
                        <span className="unit">/ 60 Softgels</span>
                      </div>
                      <button
                        className="btn btn-navy-pill"
                        onClick={() => {
                          addToCart({
                            id: `bf-${modalProduct}`,
                            variantId: live?.variantId,
                            name: liveTitle,
                            price: livePrice,
                            img: liveImg,
                            strength: p.potency,
                            qty: selectedQty[modalProduct] || 1
                          });
                          setModalProduct(null);
                        }}
                      >
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </>
      )}

      <PharmacyLocatorModal open={pharmacyModalOpen} onClose={() => setPharmacyModalOpen(false)} />

      <Footer />
    </>
  );
}
