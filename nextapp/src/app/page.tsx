'use client';
import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CapsuleSection from '@/components/CapsuleSection';
import ProductsSection, { productData, CartItem } from '@/components/ProductsSection';
import ReviewsSection from '@/components/ReviewsSection';
import FamilySection from '@/components/FamilySection';
import ReasonsSection from '@/components/ReasonsSection';
import RoutineSection from '@/components/RoutineSection';
import FindUsSection from '@/components/FindUsSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import { useCart } from '@/context/CartContext';

export default function HomePage() {
  const { addToCart, shopifyProducts } = useCart();
  const [modalProduct, setModalProduct] = useState<string | null>(null);

  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <CapsuleSection />
        <ProductsSection
          onAddToCart={(item: CartItem) => addToCart(item)}
          onViewProduct={(id) => setModalProduct(id)}
        />
        <ReviewsSection />
        <FamilySection />
        <ReasonsSection />
        <RoutineSection />
        <FindUsSection />
        <FAQSection />
      </main>

      <Footer />

      {/* ===== PRODUCT QUICK VIEW MODAL ===== */}
      {modalProduct && (
        <>
          <div className="modal-backdrop active" onClick={() => setModalProduct(null)} />
          <div className="product-modal active">
            <div className="modal-header">
              <span />
              <button className="modal-close-btn" onClick={() => setModalProduct(null)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            {(() => {
              const p = productData[modalProduct];
              if (!p) return null;
              const live = shopifyProducts[modalProduct];
              const liveTitle = live?.title || p.title;
              const livePrice = typeof live?.price === 'number' ? live.price : p.price;
              const compareAtPrice = live?.compareAtPrice;
              const discountPct = compareAtPrice && compareAtPrice > livePrice
                ? Math.round(((compareAtPrice - livePrice) / compareAtPrice) * 100)
                : 0;
              const isAvailable = live?.availableForSale ?? true;
              const liveImg = live?.imageUrl || '';
              const liveDesc = live?.description || p.desc;
              return (
                <div className="modal-content-grid" id="modalContentGrid">
                  <div className="modal-img-col" style={{ background: '#ffffff', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {liveImg ? (
                      <img src={liveImg} alt={liveTitle} style={{ mixBlendMode: 'multiply' }} />
                    ) : (
                      <div style={{ width: '200px', height: '260px', borderRadius: '16px', background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)', backgroundSize: '200% 100%', animation: 'shimmerPulse 1.4s ease-in-out infinite' }} />
                    )}
                  </div>
                  <div className="modal-info-col">
                    <span className={`product-badge ${modalProduct === '500' ? 'coral-badge' : ''}`}>{p.tag}</span>
                    <h3 className="modal-title">{liveTitle}</h3>
                    <div className="modal-potency">{p.potency}</div>
                    <p className="modal-desc">{liveDesc}</p>
                    <div className="supp-facts-box">
                      <div className="supp-facts-title">Supplement Facts (60 Softgels / Bottle)</div>
                      {p.specs.map((s: { label: string; val: string }) => (
                        <div key={s.label} className="supp-row"><span>{s.label}</span><strong>{s.val}</strong></div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <div className="price-wrap" style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <span className="currency">₹</span>
                        <span className="amount">{livePrice}</span>
                        {discountPct > 0 && (
                          <>
                            <span style={{ fontSize: '0.9rem', color: '#94a3b8', textDecoration: 'line-through' }}>₹{compareAtPrice}</span>
                            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#059669', background: '#d1fae5', padding: '0.2rem 0.55rem', borderRadius: '999px' }}>
                              {discountPct}% OFF
                            </span>
                          </>
                        )}
                        <span className="unit">/ 60 Softgels</span>
                      </div>
                      <button
                        className="btn btn-navy-pill"
                        disabled={!isAvailable}
                        style={{ opacity: isAvailable ? 1 : 0.55, cursor: isAvailable ? 'pointer' : 'not-allowed', background: isAvailable ? undefined : '#64748b' }}
                        onClick={() => {
                          if (!isAvailable) return;
                          addToCart({ id: `bf-${modalProduct}`, variantId: live?.variantId, name: liveTitle, price: livePrice, img: liveImg, strength: p.potency, qty: 1 });
                          setModalProduct(null);
                        }}
                      >
                        {isAvailable ? 'ADD TO CART' : 'OUT OF STOCK'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </>
      )}
    </>
  );
}
