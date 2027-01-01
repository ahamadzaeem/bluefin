'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/context/CartContext';
import { getShopifyProducts, getShopifyProductByHandle } from '@/lib/shopify';

// Static clinical specs fallback for each strength
const CLINICAL_SPECS: Record<string, {
  name: string;
  tag: string;
  strength: string;
  defaultPrice: number;
  shortDesc: string;
  fullDesc: string;
  specs: { label: string; val: string }[];
  clinicalHighlights: { title: string; desc: string }[];
  directions: string[];
  fallbackImages: string[];
}> = {
  '1000': {
    name: 'Bluefin Omega 3 Fish Oil – 1000 mg',
    tag: 'HIGH POTENCY CARDIO & COGNITIVE FORMULA',
    strength: 'EPA 180 mg | DHA 120 mg per Softgel (18/12 Grade)',
    defaultPrice: 990,
    shortDesc: 'Cold molecularly distilled coastal pelagic fish oil. Formulated for cardiovascular arterial elasticity, intensive cognitive sharpness, and daily cellular vitality.',
    fullDesc: 'Bluefin Omega 3 Fish Oil 1000 mg delivers foundational essential fatty acids in their bio-identical re-esterified triglyceride (rTG) form. Sourced from wild tropical pelagic sardines and mackerel caught in Indian coastal waters, each batch undergoes triple molecular distillation under high vacuum to eliminate all environmental pollutants, heavy metals, and fishy odors.',
    specs: [
      { label: 'Total Fish Oil', val: '1000 mg' },
      { label: 'EPA (Eicosapentaenoic Acid)', val: '180 mg' },
      { label: 'DHA (Docosahexaenoic Acid)', val: '120 mg' },
      { label: 'Other Omega-3 Fatty Acids', val: '60 mg' },
      { label: 'Natural Vitamin E (D-Alpha Tocopherol)', val: '1.5 IU' },
      { label: 'Serving Size', val: '1 Softgel Daily' },
      { label: 'Capsules Per Bottle', val: '60 Softgels (One-Month Supply)' },
      { label: 'Fish Source', val: 'Wild Indian Pelagic Catch' }
    ],
    clinicalHighlights: [
      { title: '18/12 Clinical Ratio', desc: 'Exact gold-standard pharmacopeia proportion of EPA to DHA for optimal arterial and brain cellular incorporation.' },
      { title: 'Purity Benchmark', desc: 'Tested to strict limits (<0.001 PPM) for lead, cadmium, mercury, and PCBs in certified GMP facilities.' }
    ],
    directions: [
      'Take 1 softgel daily, preferably with a nutrient-rich breakfast or lunch.',
      'Swallow whole with a full glass of water. Do not chew or crush the softgel.',
      'Store in a cool, dry place away from direct sunlight.'
    ],
    fallbackImages: []
  },
  '500': {
    name: 'Bluefin Omega 3 Fish Oil – 500 mg',
    tag: 'GENTLE EVERYDAY & FAMILY FORMULA',
    strength: 'EPA 90 mg | DHA 60 mg per Mini Softgel',
    defaultPrice: 590,
    shortDesc: 'Compact mini-softgels designed for teenagers, seniors, and everyday gentle maintenance. Easy to swallow with zero gastric reflux.',
    fullDesc: 'Bluefin Omega 3 Fish Oil 500 mg offers calibrated daily Omega-3 nourishment in an ultra-compact, easy-to-swallow mini softgel. Ideal for younger family members (12+) and seniors needing gentle circulatory and cognitive support without stomach irritation.',
    specs: [
      { label: 'Total Fish Oil', val: '500 mg' },
      { label: 'EPA (Eicosapentaenoic Acid)', val: '90 mg' },
      { label: 'DHA (Docosahexaenoic Acid)', val: '60 mg' },
      { label: 'Other Omega-3 Fatty Acids', val: '30 mg' },
      { label: 'Natural Vitamin E', val: '1.0 IU' },
      { label: 'Serving Size', val: '2 Mini Softgel Daily' },
      { label: 'Capsules Per Bottle', val: '60 Mini Softgels (One-Month Supply)' },
      { label: 'Form', val: 'Compact Easy-Swallow Softgel' }
    ],
    clinicalHighlights: [
      { title: 'Compact Ergonomic Size', desc: '50% smaller profile than conventional fish oil capsules, making it effortless to swallow daily.' },
      { title: 'Foundational DHA', desc: 'Sustains academic focus, cognitive resilience, and natural ocular tear film lubrication.' }
    ],
    directions: [
      'Take 1 mini-softgel daily with breakfast or evening meal.',
      'Swallow with water or milk. Suitable for adults, elderly, and teenagers aged 12+.',
      'Store tightly sealed in a cool, dry environment.'
    ],
    fallbackImages: []
  }
};

export default function ProductDetailPage() {
  const params = useParams();
  const slug = (params?.slug as string) || '';
  const { addToCart, shopifyImages, shopifyProducts } = useCart();

  // Determine which product variant (1000 or 500)
  const is1000 = slug.includes('1000');
  const is500 = slug.includes('500');
  const productKey = is500 ? '500' : '1000';
  const info = CLINICAL_SPECS[productKey];

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [shopifyData, setShopifyData] = useState<{
    images: string[];
    variantId?: string;
    availableForSale?: boolean;
    price?: number;
    compareAtPrice?: number;
    title?: string;
    description?: string;
    descriptionHtml?: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch all product details & media from Shopify (match by title first, then handle)
  useEffect(() => {
    async function loadShopifyMedia() {
      try {
        setIsLoading(true);
        const all = await getShopifyProducts();
        const match =
          all.find(p => p.title.includes(productKey)) ||
          all.find(p => p.handle.includes(productKey));

        if (match) {
          setShopifyData({
            images: match.images || [],
            variantId: match.variantId,
            availableForSale: match.availableForSale,
            price: match.price,
            compareAtPrice: match.compareAtPrice,
            title: match.title,
            description: match.description,
            descriptionHtml: match.descriptionHtml
          });
        } else {
          const handle = is500 ? 'bluefin-omega-3-500-mg' : 'bluefin-omega-3-1000-mg';
          const single = await getShopifyProductByHandle(handle);
          if (single) {
            setShopifyData({
              images: single.images,
              variantId: single.variantId,
              availableForSale: single.availableForSale,
              price: single.price,
              compareAtPrice: single.compareAtPrice,
              title: single.title,
              description: single.description,
              descriptionHtml: single.descriptionHtml
            });
          }
        }
      } catch (err) {
        console.warn('Failed to fetch Shopify product media:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadShopifyMedia();
  }, [productKey, is500]);

  // Only show Shopify-uploaded images (hydrated from cache immediately if available)
  const cachedProduct = shopifyProducts[productKey];
  const displayImages =
    shopifyData?.images && shopifyData.images.length > 0
      ? shopifyData.images
      : cachedProduct?.images && cachedProduct.images.length > 0
        ? cachedProduct.images
        : shopifyImages[productKey]
          ? [shopifyImages[productKey]]
          : [];

  const displayName = shopifyData?.title || info.name;
  const displayDesc = shopifyData?.description || info.shortDesc;
  const currentPrice = typeof shopifyData?.price === 'number' ? shopifyData.price : info.defaultPrice;
  const compareAtPrice = shopifyData?.compareAtPrice;
  const discountPct = compareAtPrice && compareAtPrice > currentPrice
    ? Math.round(((compareAtPrice - currentPrice) / compareAtPrice) * 100)
    : 0;
  const isAvailable = shopifyData?.availableForSale ?? true;
  const currentVariantId = shopifyData?.variantId;

  const handleAddToCart = () => {
    addToCart({
      id: `bf-${productKey}`,
      variantId: currentVariantId,
      name: displayName,
      price: currentPrice,
      strength: info.strength,
      img: displayImages[0] || '',
      qty
    });
  };

  return (
    <>
      <Header />

      <main style={{ background: '#f8fafc', minHeight: '100vh', paddingTop: '6rem', paddingBottom: '8rem' }}>
        {/* Breadcrumb Navigation */}
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '1.5rem 1.5rem 0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.82rem', color: '#64748b' }}>
            <Link href="/" style={{ color: '#0284c7', textDecoration: 'none' }}>Home</Link>
            <span>/</span>
            <Link href="/shop" style={{ color: '#0284c7', textDecoration: 'none' }}>Shop</Link>
            <span>/</span>
            <span style={{ color: '#072136', fontWeight: 600 }}>{info.name}</span>
          </div>
        </div>

        {/* PDP Main Showcase Container */}
        <div style={{ maxWidth: '1240px', margin: '1.5rem auto 0', padding: '0 1.5rem' }}>
          <div
            style={{
              background: '#ffffff',
              borderRadius: '28px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 12px 40px rgba(7, 33, 54, 0.05)',
              padding: 'clamp(1.25rem, 3vw, 2.5rem)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(1.75rem, 3.5vw, 3.5rem)',
              alignItems: 'start'
            }}
          >
            {/* LEFT COLUMN: INTERACTIVE MEDIA GALLERY */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Primary Active Image Display */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: '20px',
                  padding: 'clamp(1.75rem, 3vw, 3rem) 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 'clamp(280px, 45vw, 440px)',
                  border: '1px solid #e2e8f0',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: '1.25rem',
                    left: '1.5rem',
                    background: '#072136',
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    padding: '0.4rem 0.95rem',
                    borderRadius: '999px'
                  }}
                >
                  {productKey === '1000' ? 'BESTSELLER' : 'FAMILY FAVORITE'}
                </span>

                {displayImages[activeImgIndex] || displayImages[0] ? (
                  <img
                    src={displayImages[activeImgIndex] || displayImages[0]}
                    alt={`${info.name} - View ${activeImgIndex + 1}`}
                    style={{
                      maxHeight: '380px',
                      maxWidth: '100%',
                      objectFit: 'contain',
                      mixBlendMode: 'multiply',
                      transition: 'all 0.3s ease'
                    }}
                  />
                ) : (
                  <div
                    aria-label={`Loading ${displayName}`}
                    style={{
                      width: '260px',
                      height: '340px',
                      borderRadius: '18px',
                      background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)',
                      backgroundSize: '200% 100%',
                      animation: 'shimmerPulse 1.4s ease-in-out infinite'
                    }}
                  />
                )}
              </div>

              {/* Thumbnail Strip for Multi-Image PDP Browsing */}
              {displayImages.length > 1 && (
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, marginBottom: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Product Media & Packshots ({displayImages.length} Photos):
                  </div>
                  <div style={{ display: 'flex', gap: '0.85rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                    {displayImages.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImgIndex(idx)}
                        style={{
                          width: '84px',
                          height: '84px',
                          borderRadius: '12px',
                          border: activeImgIndex === idx ? '2px solid #0284c7' : '1px solid #cbd5e1',
                          background: '#ffffff',
                          padding: '0.4rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: activeImgIndex === idx ? '0 4px 12px rgba(2, 132, 199, 0.2)' : 'none',
                          transition: 'all 0.2s ease',
                          flexShrink: 0
                        }}
                      >
                        <img
                          src={imgUrl}
                          alt={`Thumbnail ${idx + 1}`}
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain',
                            mixBlendMode: 'multiply'
                          }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Trust Badges Strip under gallery */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 130px), 1fr))',
                  gap: '0.75rem',
                  padding: '1.25rem 0.5rem 0',
                  borderTop: '1px solid #f1f5f9',
                  textAlign: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#072136' }}>Zero Burps</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#072136' }}>Indian Pelagic</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Ocean-Fresh Catch</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#072136' }}>Express Shipping</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Across India</div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: PRODUCT INFO & ORDER PROTOCOL */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0284c7', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                {info.tag}
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2rem, 3.2vw, 2.75rem)',
                  color: '#072136',
                  lineHeight: 1.2,
                  marginBottom: '0.65rem'
                }}
              >
                {displayName}
              </h1>

              <div style={{ fontSize: '1rem', color: '#0284c7', fontWeight: 600, marginBottom: '1.25rem' }}>
                {info.strength}
              </div>

              {/* Price Banner */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  flexWrap: 'wrap',
                  gap: '0.65rem',
                  padding: '1.25rem 1.5rem',
                  background: '#f8fafc',
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  marginBottom: '1.75rem'
                }}
              >
                <span style={{ fontSize: '1.25rem', fontWeight: 600, color: '#072136' }}>₹</span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 700, color: '#072136', lineHeight: 1 }}>
                  {currentPrice}
                </span>
                {discountPct > 0 && (
                  <>
                    <span style={{ fontSize: '1.1rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                      ₹{compareAtPrice}
                    </span>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#059669',
                        background: '#d1fae5',
                        padding: '0.28rem 0.7rem',
                        borderRadius: '999px'
                      }}
                    >
                      {discountPct}% OFF
                    </span>
                  </>
                )}
                <span style={{ fontSize: '0.9rem', color: '#64748b' }}>/ 60 Softgels (Incl. of all taxes)</span>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: isAvailable ? '#059669' : '#dc2626',
                    background: isAvailable ? '#d1fae5' : '#fee2e2',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '999px'
                  }}
                >
                  {isAvailable ? 'IN STOCK & READY TO SHIP' : 'OUT OF STOCK'}
                </span>
              </div>

              <p style={{ fontSize: '0.96rem', color: '#475569', lineHeight: 1.7, marginBottom: '2rem' }}>
                {displayDesc}
              </p>

              {/* Purchase Controls */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginBottom: '2.25rem', flexWrap: 'wrap' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    border: '1.5px solid #cbd5e1',
                    borderRadius: '999px',
                    background: '#f8fafc',
                    padding: '0.35rem'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setQty(q => Math.max(1, q - 1))}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: 'none',
                      background: '#ffffff',
                      color: '#072136',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      cursor: 'pointer',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}
                  >
                    -
                  </button>
                  <span style={{ minWidth: '40px', textAlign: 'center', fontWeight: 700, color: '#072136', fontSize: '1rem' }}>
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty(q => q + 1)}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: 'none',
                      background: '#ffffff',
                      color: '#072136',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      cursor: 'pointer',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!isAvailable}
                  className="btn btn-navy-pill"
                  style={{
                    flex: 1,
                    minWidth: '220px',
                    padding: '1.1rem 2rem',
                    fontSize: '0.92rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.65rem',
                    opacity: isAvailable ? 1 : 0.55,
                    cursor: isAvailable ? 'pointer' : 'not-allowed',
                    background: isAvailable ? undefined : '#64748b'
                  }}
                >
                  {isAvailable ? `ADD TO CART • ₹${(currentPrice * qty).toLocaleString()} →` : 'OUT OF STOCK'}
                </button>
              </div>

              {/* Clinical Specs Table */}
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.75rem' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#072136', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem' }}>
                  Composition & Supplement Facts
                </h3>
                <div style={{ background: '#f8fafc', borderRadius: '14px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                  {info.specs.map((s, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '0.75rem 1.25rem',
                        borderBottom: i < info.specs.length - 1 ? '1px solid #e2e8f0' : 'none',
                        fontSize: '0.86rem'
                      }}
                    >
                      <span style={{ color: '#475569' }}>{s.label}</span>
                      <strong style={{ color: '#072136' }}>{s.val}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* LOWER SECTION: SCIENCE, MECHANISM & USAGE DIRECTIONS */}
          <div
            style={{
              marginTop: '3.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '2.5rem'
            }}
          >
            {/* Clinical Evidence Card */}
            <div style={{ background: '#ffffff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                SCIENTIFIC RATIONALE
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#072136', marginBottom: '1.25rem' }}>
                Why this formulation works
              </h3>
              <p style={{ color: '#64748b', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {info.fullDesc}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {info.clinicalHighlights.map((h, i) => (
                  <div key={i} style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#072136', marginBottom: '0.3rem' }}>
                      {h.title}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.5 }}>
                      {h.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Usage & Storage */}
            <div style={{ background: '#ffffff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                DAILY PROTOCOL
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#072136', marginBottom: '1.25rem' }}>
                Dosage & Administration
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {info.directions.map((dir, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#e0f2fe', color: '#0369a1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.82rem', fontWeight: 700, flexShrink: 0 }}>
                      {i + 1}
                    </span>
                    <span style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>{dir}</span>
                  </div>
                ))}
              </div>

              {/* Pharmacist Consultation Pill */}
              <div style={{ padding: '1.5rem', background: 'rgba(2, 132, 199, 0.06)', borderRadius: '16px', border: '1px solid rgba(2, 132, 199, 0.15)' }}>
                <div style={{ fontWeight: 700, color: '#072136', fontSize: '0.92rem', marginBottom: '0.4rem' }}>
                  Have questions about this formulation?
                </div>
                <div style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.5, marginBottom: '1rem' }}>
                  Chat directly with our registered pharmacist team for personalized dosage guidance.
                </div>
                <a
                  href="https://wa.me/919999999999?text=Hi%20BlueFin%20Team,%20I%20have%20a%20question%20about%20BlueFin%20Omega-3"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: '#0284c7',
                    textDecoration: 'none'
                  }}
                >
                  Consult on WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

