'use client';
import { useState, useEffect, useMemo } from 'react';
import { fetchPharmacies, PharmacyItem } from '@/lib/cms';

interface PharmacyLocatorModalProps {
  open: boolean;
  onClose: () => void;
}

export default function PharmacyLocatorModal({ open, onClose }: PharmacyLocatorModalProps) {
  const [pharmacies, setPharmacies] = useState<PharmacyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState('ALL');
  const [selectedDistrict, setSelectedDistrict] = useState('ALL');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    fetchPharmacies().then((data) => {
      setPharmacies(data);
      setLoading(false);
    });
  }, [open]);

  const states = useMemo(() => {
    const uniq = Array.from(new Set(pharmacies.map((p) => p.state.trim()).filter(Boolean)));
    return uniq.sort((a, b) => a.localeCompare(b));
  }, [pharmacies]);

  const districts = useMemo(() => {
    const filteredByState =
      selectedState === 'ALL'
        ? pharmacies
        : pharmacies.filter((p) => p.state.trim() === selectedState);
    const uniq = Array.from(new Set(filteredByState.map((p) => p.district.trim()).filter(Boolean)));
    return uniq.sort((a, b) => a.localeCompare(b));
  }, [pharmacies, selectedState]);

  const filteredPharmacies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pharmacies.filter((p) => {
      if (selectedState !== 'ALL' && p.state.trim() !== selectedState) return false;
      if (selectedDistrict !== 'ALL' && p.district.trim() !== selectedDistrict) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.district.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        p.stock.toLowerCase().includes(q)
      );
    });
  }, [pharmacies, selectedState, selectedDistrict, search]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="BlueFin Pharmacy Locator"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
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
          maxWidth: '880px',
          maxHeight: '88vh',
          background: '#ffffff',
          borderRadius: '22px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
        }}
      >
        {/* Header */}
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
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', color: '#38bdf8', textTransform: 'uppercase' }}>
              BLUEFIN PHARMACY NETWORK
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginTop: '0.2rem' }}>
              Authorized Pharmacies &amp; Stock Availability
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pharmacy locator"
            style={{
              background: 'rgba(255,255,255,0.14)',
              color: '#ffffff',
              border: 'none',
              width: '36px',
              height: '36px',
              borderRadius: '999px',
              fontSize: '1.1rem',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* Filters */}
        <div
          style={{
            padding: '1rem 1.5rem',
            background: '#f8fafc',
            borderBottom: '1px solid #e2e8f0',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
            gap: '0.75rem',
          }}
        >
          <select
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setSelectedDistrict('ALL');
            }}
            aria-label="Filter by State"
            style={{
              padding: '0.7rem 0.9rem',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              fontSize: '0.88rem',
              color: '#072136',
            }}
          >
            <option value="ALL">All States</option>
            {states.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            aria-label="Filter by District"
            style={{
              padding: '0.7rem 0.9rem',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              fontSize: '0.88rem',
              color: '#072136',
            }}
          >
            <option value="ALL">All Districts</option>
            {districts.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pharmacy or stock..."
            style={{
              padding: '0.7rem 0.9rem',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              fontSize: '0.88rem',
              color: '#072136',
            }}
          />
        </div>

        {/* Pharmacy List */}
        <div style={{ padding: '1.25rem 1.5rem', overflowY: 'auto', flex: 1, background: '#ffffff' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2.5rem', color: '#64748b' }}>
              Loading pharmacies...
            </div>
          ) : filteredPharmacies.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: '#64748b', fontSize: '0.95rem' }}>
              {pharmacies.length === 0
                ? 'No pharmacies have been added yet in the BlueFin CMS.'
                : 'No pharmacies match your selected state, district, or search filter.'}
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1rem',
              }}
            >
              {filteredPharmacies.map((pharmacy) => (
                <div
                  key={pharmacy.id}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.55rem',
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0284c7' }}>
                    {pharmacy.district}, {pharmacy.state}
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.12rem', color: '#072136', lineHeight: 1.3 }}>
                    {pharmacy.name}
                  </h4>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      alignSelf: 'flex-start',
                      background: '#ecfdf5',
                      color: '#047857',
                      border: '1px solid #a7f3d0',
                      padding: '0.28rem 0.7rem',
                      borderRadius: '999px',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                    }}
                  >
                    <span>In Stock:</span>
                    <span>{pharmacy.stock || 'Available'}</span>
                  </div>
                  {pharmacy.phone && (
                    <a
                      href={`tel:${pharmacy.phone.replace(/[^+\d]/g, '')}`}
                      style={{
                        marginTop: '0.35rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        color: '#072136',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                      }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>{pharmacy.phone}</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
