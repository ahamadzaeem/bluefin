'use client';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  strength: string;
  img: string;
  qty: number;
}

export const productData: Record<string, any> = {
  '1000': {
    title: 'Bluefin Omega 3 Fish Oil 1000 mg', tag: 'HIGH POTENCY FORMULA', potency: 'EPA 180 mg | DHA 120 mg per Softgel', price: 990,
    image: '/assets/bottle_uploaded_1.png',
    desc: 'Expertly capsulated high-potency fish oil derived from cold-water pelagic fish. Molecularly distilled to eliminate all heavy metals, mercury, and environmental toxins.',
    specs: [
      { label: 'Total Fish Oil', val: '1000 mg' }, { label: 'EPA', val: '180 mg' },
      { label: 'DHA', val: '120 mg' }, { label: 'Other Omega-3', val: '60 mg' },
      { label: 'Vitamin E', val: '1.5 IU' }, { label: 'Serving Size', val: '1 Softgel Daily' },
      { label: 'Form', val: 'Odorless Softgel' },
    ],
  },
  '500': {
    title: 'Bluefin Omega 3 Fish Oil 500 mg', tag: 'GENTLE EVERYDAY FORMULA', potency: 'EPA 90 mg | DHA 60 mg per Softgel', price: 590,
    image: '/assets/bottle_uploaded_2.png',
    desc: 'Formulated specifically for teenagers, elderly family members, and everyday gentle maintenance.',
    specs: [
      { label: 'Total Fish Oil', val: '500 mg' }, { label: 'EPA', val: '90 mg' },
      { label: 'DHA', val: '60 mg' }, { label: 'Other Omega-3', val: '30 mg' },
      { label: 'Vitamin E', val: '1.0 IU' }, { label: 'Serving Size', val: '2 Softgels Daily' },
      { label: 'Form', val: 'Compact Softgel' },
    ],
  },
};

export default function ProductsSection({ onAddToCart, onViewProduct }: {
  onAddToCart: (item: CartItem) => void;
  onViewProduct: (id: string) => void;
}) {
  const { shopifyImages } = useCart();
  const img1000 = shopifyImages['1000'] || '';
  const img500 = shopifyImages['500'] || '';
  return (
    <section
      className="products-section"
      id="products"
      style={{
        background: '#041220',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="products-bg-container" style={{ overflow: 'hidden' }}>
        <img
          src="/assets/products_luxury_bg.jpg"
          alt="Deep ocean light background"
          className="products-bg-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.92,
            animation: 'subtleFloat 18s ease-in-out infinite alternate'
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(4, 18, 32, 0.55) 0%, rgba(7, 33, 54, 0.25) 50%, rgba(4, 18, 32, 0.45) 100%)',
            pointerEvents: 'none'
          }}
        />
      </div>
      
      <div className="products-container relative z-10">
        <div className="section-header text-center">
          <div className="section-eyebrow" style={{ color: '#38bdf8' }}>OUR PRODUCTS</div>
          <h2 className="section-title" style={{ color: '#ffffff' }}>Omega-3. Made for everyday life.</h2>
          <p className="section-subtitle" style={{ color: 'rgba(226, 232, 240, 0.85)' }}>Two strengths. The same trusted care.</p>
        </div>
        
        <div className="product-cards-grid">
          {/* 1000 MG Card */}
          <div className="product-card" id="card1000mg">
            <div className="product-card-inner">
              <div className="product-image-pane" style={{ background: 'transparent' }}>
                {img1000 ? (
                  <img src={img1000} alt="Bluefin Omega 3 Fish Oil 1000 mg" className="product-bottle-img bottle-large" style={{ mixBlendMode: 'multiply' }} />
                ) : (
                  <div style={{ width: '180px', height: '240px', borderRadius: '16px', background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)', backgroundSize: '200% 100%', animation: 'shimmerPulse 1.4s ease-in-out infinite' }} />
                )}
              </div>
              <div className="product-info-pane">
                <div className="product-brand">BLUEFIN</div>
                <h3 className="product-name">
                  OMEGA 3 FISH OIL<br/>
                  <span className="text-teal">1000 mg</span>
                </h3>
                <div className="product-specs">
                  EPA 180 mg<br/>
                  DHA 120 mg
                </div>
                <ul className="product-benefits">
                  <li>
                    <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="9 12 11 14 15 10"></polyline></svg>
                    Full body support
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="9 12 11 14 15 10"></polyline></svg>
                    Heart health
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="9 12 11 14 15 10"></polyline></svg>
                    Everyday wellness
                  </li>
                </ul>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                  <Link
                    href="/products/bluefin-omega-3-1000-mg"
                    className="btn-view-product"
                    style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    PRODUCT DETAILS &rarr;
                  </Link>
                  <button
                    className="btn-view-product"
                    style={{ background: 'transparent', border: '1px solid rgba(7, 33, 54, 0.2)', color: '#072136' }}
                    onClick={() => onViewProduct('1000')}
                  >
                    QUICK VIEW
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 500 MG Card */}
          <div className="product-card" id="card500mg">
            <div className="product-card-inner">
              <div className="product-image-pane" style={{ background: 'transparent' }}>
                {img500 ? (
                  <img src={img500} alt="Bluefin Omega 3 Fish Oil 500 mg" className="product-bottle-img bottle-small" style={{ mixBlendMode: 'multiply' }} />
                ) : (
                  <div style={{ width: '160px', height: '215px', borderRadius: '16px', background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)', backgroundSize: '200% 100%', animation: 'shimmerPulse 1.4s ease-in-out infinite' }} />
                )}
              </div>
              <div className="product-info-pane">
                <div className="product-brand">BLUEFIN</div>
                <h3 className="product-name">
                  OMEGA 3 FISH OIL<br/>
                  <span className="text-orange">500 mg</span>
                </h3>
                <div className="product-specs">
                  EPA 90 mg<br/>
                  DHA 60 mg
                </div>
                <ul className="product-benefits">
                  <li>
                    <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="9 12 11 14 15 10"></polyline></svg>
                    Full body support
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="9 12 11 14 15 10"></polyline></svg>
                    Heart health
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="9 12 11 14 15 10"></polyline></svg>
                    Everyday wellness
                  </li>
                </ul>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                  <Link
                    href="/products/bluefin-omega-3-500-mg"
                    className="btn-view-product"
                    style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    PRODUCT DETAILS &rarr;
                  </Link>
                  <button
                    className="btn-view-product"
                    style={{ background: 'transparent', border: '1px solid rgba(7, 33, 54, 0.2)', color: '#072136' }}
                    onClick={() => onViewProduct('500')}
                  >
                    QUICK VIEW
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
