'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PdfViewerModal from '@/components/PdfViewerModal';
import { fetchQualityReports, QualityReportItem } from '@/lib/cms';

export default function QualityCheckPage() {
  const [reports, setReports] = useState<QualityReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeReport, setActiveReport] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    fetchQualityReports().then((data) => {
      setReports(data);
      setLoading(false);
    });
  }, []);

  return (
    <>
      <Header />

      <main>
        {/* HERO BANNER */}
        <section className="subpage-hero-wrapper" style={{ minHeight: '480px', textAlign: 'center' }}>
          <img
            src="/assets/hero_why_bluefin.jpg"
            alt="BlueFin Quality Check and Lab Reports"
            className="subpage-hero-bg"
            style={{ opacity: 0.42 }}
          />
          <div
            className="subpage-hero-overlay"
            style={{ background: 'linear-gradient(180deg, rgba(4, 18, 32, 0.78) 0%, rgba(7, 33, 54, 0.94) 100%)' }}
          />
          <div className="subpage-hero-content" style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            <div className="subpage-eyebrow" style={{ letterSpacing: '0.16em' }}>
              INDEPENDENT BATCH VERIFICATION
            </div>
            <h1 className="subpage-title" style={{ margin: '0 auto 1.25rem', maxWidth: '800px' }}>
              Quality Check &amp; Lab Test Reports
            </h1>
            <p className="subpage-subtitle" style={{ margin: '0 auto 2rem', maxWidth: '640px' }}>
              Inspect third-party Certificates of Analysis (COA), heavy-metal screening, and potency assays for BlueFin Omega 3 Fish Oil.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  color: '#bae6fd',
                  padding: '0.45rem 1rem',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                Non-Detectable Heavy Metals
              </span>
              <span
                style={{
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  color: '#bae6fd',
                  padding: '0.45rem 1rem',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                GMP &amp; ISO Verified
              </span>
            </div>
          </div>
        </section>

        {/* TEST REPORTS GRID */}
        <section className="subpage-content" style={{ background: '#f8fafc', padding: '5.5rem 1.5rem' }}>
          <div className="subpage-container">
            <div className="section-header text-center" style={{ marginBottom: '3.5rem' }}>
              <div className="section-eyebrow" style={{ letterSpacing: '0.15em', color: '#0284c7' }}>
                TRANSPARENCY &amp; PURITY ASSURANCE
              </div>
              <h2 className="section-title">Published Test Reports</h2>
              <p className="section-subtitle">
                Every report below can be viewed directly to verify purity, oxidation stability, and EPA/DHA potency.
              </p>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', color: '#64748b', padding: '2.5rem' }}>
                Loading quality check reports...
              </div>
            ) : reports.length === 0 ? (
              <div
                style={{
                  maxWidth: '640px',
                  margin: '0 auto',
                  background: '#ffffff',
                  borderRadius: '20px',
                  padding: '3rem 2rem',
                  textAlign: 'center',
                  border: '1px solid #e2e8f0',
                  color: '#64748b',
                }}
              >
                No test reports have been published yet. Reports uploaded in the BlueFin CMS will appear here automatically.
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                  gap: '2rem',
                }}
              >
                {reports.map((report) => (
                  <div
                    key={report.id}
                    style={{
                      background: '#ffffff',
                      borderRadius: '20px',
                      padding: '2.25rem',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 6px 24px rgba(7, 33, 54, 0.04)',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', gap: '0.5rem' }}>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          padding: '0.35rem 0.85rem',
                          borderRadius: '999px',
                          background: '#ecfdf5',
                          color: '#047857',
                          border: '1px solid rgba(16, 185, 129, 0.25)',
                        }}
                      >
                        {report.batch_number || 'Verified Lab Report'}
                      </span>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <polyline points="9 12 11 14 15 10" />
                      </svg>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.35rem',
                        color: '#072136',
                        lineHeight: 1.35,
                        marginBottom: '0.85rem',
                      }}
                    >
                      {report.name}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.92rem',
                        color: '#475569',
                        lineHeight: 1.68,
                        marginBottom: '1.75rem',
                        flex: 1,
                      }}
                    >
                      {report.abstract}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveReport({ title: report.name, url: report.pdf_url })}
                      className="btn btn-navy-pill"
                      style={{
                        alignSelf: 'flex-start',
                        padding: '0.7rem 1.4rem',
                        fontSize: '0.84rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      View Test Report
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
              <Link href="/shop" className="btn btn-navy-pill" style={{ padding: '0.95rem 2.5rem', fontSize: '0.92rem' }}>
                SHOP CERTIFIED OMEGA-3 →
              </Link>
            </div>
          </div>
        </section>
      </main>

      {activeReport && (
        <PdfViewerModal
          title={activeReport.title}
          pdfUrl={activeReport.url}
          onClose={() => setActiveReport(null)}
        />
      )}

      <Footer />
    </>
  );
}
