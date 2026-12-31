'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PdfViewerModal from '@/components/PdfViewerModal';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import {
  StudyItem,
  QualityReportItem,
  ContactSettings,
  PharmacyItem,
  ReviewItem,
  DEFAULT_CONTACT_SETTINGS,
  fetchStudies,
  fetchQualityReports,
  fetchContactSettings,
  fetchPharmacies,
  fetchAllReviewsAdmin,
  uploadCmsPdf,
} from '@/lib/cms';
import {
  WhatsAppAppLogo,
  InstagramAppLogo,
  FacebookAppLogo,
  XTwitterAppLogo,
  LinkedInAppLogo,
  YouTubeAppLogo,
  EmailAppLogo,
} from '@/components/SocialBrandLogos';

type TabKey = 'studies' | 'reports' | 'contact' | 'pharmacies' | 'reviews';

const INDIAN_STATES = [
  'Kerala', 'Tamil Nadu', 'Karnataka', 'Maharashtra', 'Andhra Pradesh',
  'Telangana', 'Delhi', 'Gujarat', 'Rajasthan', 'West Bengal', 'Uttar Pradesh',
  'Punjab', 'Haryana', 'Madhya Pradesh', 'Odisha', 'Goa', 'Other'
];

const KERALA_DISTRICTS = [
  'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam',
  'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad', 'Malappuram', 'Kozhikode',
  'Wayanad', 'Kannur', 'Kasaragod'
];

export default function CmsAdminPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<TabKey>('studies');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [previewDoc, setPreviewDoc] = useState<{ title: string; url: string } | null>(null);

  // Studies state
  const [studies, setStudies] = useState<StudyItem[]>([]);
  const [editingStudyId, setEditingStudyId] = useState<string | null>(null);
  const [studyTitle, setStudyTitle] = useState('');
  const [studyDate, setStudyDate] = useState('');
  const [studyAbstract, setStudyAbstract] = useState('');
  const [studyPdfUrl, setStudyPdfUrl] = useState('');
  const [studyFile, setStudyFile] = useState<File | null>(null);
  const [studySaving, setStudySaving] = useState(false);

  // Reports state
  const [reports, setReports] = useState<QualityReportItem[]>([]);
  const [editingReportId, setEditingReportId] = useState<string | null>(null);
  const [reportName, setReportName] = useState('');
  const [reportBatch, setReportBatch] = useState('');
  const [reportAbstract, setReportAbstract] = useState('');
  const [reportPdfUrl, setReportPdfUrl] = useState('');
  const [reportFile, setReportFile] = useState<File | null>(null);
  const [reportSaving, setReportSaving] = useState(false);

  // Contact settings state
  const [contact, setContact] = useState<ContactSettings>(DEFAULT_CONTACT_SETTINGS);
  const [contactSaving, setContactSaving] = useState(false);

  // Pharmacies state
  const [pharmacies, setPharmacies] = useState<PharmacyItem[]>([]);
  const [editingPharmacyId, setEditingPharmacyId] = useState<string | null>(null);
  const [pharmacyState, setPharmacyState] = useState('Kerala');
  const [pharmacyDistrict, setPharmacyDistrict] = useState('Ernakulam');
  const [pharmacyName, setPharmacyName] = useState('');
  const [pharmacyPhone, setPharmacyPhone] = useState('');
  const [pharmacyStock, setPharmacyStock] = useState('Bluefin Omega 3 (1000 mg & 500 mg)');
  const [pharmacySaving, setPharmacySaving] = useState(false);

  // Reviews state
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [reviewName, setReviewName] = useState('');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewVariant, setReviewVariant] = useState('1000 mg');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewApproved, setReviewApproved] = useState(true);
  const [reviewSaving, setReviewSaving] = useState(false);

  const loadAllData = useCallback(async () => {
    const [s, r, c, p, rev] = await Promise.all([
      fetchStudies(),
      fetchQualityReports(),
      fetchContactSettings(),
      fetchPharmacies(),
      fetchAllReviewsAdmin(),
    ]);
    setStudies(s);
    setReports(r);
    setContact(c);
    setPharmacies(p);
    setReviews(rev);
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setUserEmail(data.session?.user?.email ?? null);
      setAuthLoading(false);
      if (data.session?.user) {
        loadAllData();
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
      if (session?.user) {
        loadAllData();
      }
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, [loadAllData]);

  const showStatus = (type: 'ok' | 'err', text: string) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 5000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAuthError('Supabase environment variables are not configured yet.');
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword,
    });
    if (error) {
      setAuthError(error.message);
    }
  };

  const handleLogout = async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUserEmail(null);
  };

  // --- STUDIES CRUD ---
  const resetStudyForm = () => {
    setEditingStudyId(null);
    setStudyTitle('');
    setStudyDate('');
    setStudyAbstract('');
    setStudyPdfUrl('');
    setStudyFile(null);
  };

  const handleSaveStudy = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setStudySaving(true);
    try {
      let finalUrl = studyPdfUrl.trim();
      if (studyFile) {
        finalUrl = await uploadCmsPdf(studyFile, 'studies');
      }
      if (!finalUrl) {
        throw new Error('Please upload a PDF file or provide a PDF URL.');
      }

      if (editingStudyId) {
        const { error } = await supabase
          .from('studies')
          .update({
            title: studyTitle.trim(),
            published_date: studyDate.trim(),
            abstract: studyAbstract.trim(),
            pdf_url: finalUrl,
          })
          .eq('id', editingStudyId);
        if (error) throw new Error(error.message);
        showStatus('ok', 'Study updated and published to the Wellness page.');
      } else {
        const { error } = await supabase.from('studies').insert({
          title: studyTitle.trim(),
          published_date: studyDate.trim(),
          abstract: studyAbstract.trim(),
          pdf_url: finalUrl,
        });
        if (error) throw new Error(error.message);
        showStatus('ok', 'New study added and published to the Wellness page.');
      }
      resetStudyForm();
      await loadAllData();
    } catch (err: any) {
      showStatus('err', err.message || 'Failed to save study.');
    } finally {
      setStudySaving(false);
    }
  };

  const handleDeleteStudy = async (id: string) => {
    if (!confirm('Delete this study?')) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from('studies').delete().eq('id', id);
    if (error) {
      showStatus('err', error.message);
    } else {
      showStatus('ok', 'Study removed.');
      await loadAllData();
    }
  };

  // --- QUALITY REPORTS CRUD ---
  const resetReportForm = () => {
    setEditingReportId(null);
    setReportName('');
    setReportBatch('');
    setReportAbstract('');
    setReportPdfUrl('');
    setReportFile(null);
  };

  const handleSaveReport = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setReportSaving(true);
    try {
      let finalUrl = reportPdfUrl.trim();
      if (reportFile) {
        finalUrl = await uploadCmsPdf(reportFile, 'reports');
      }
      if (!finalUrl) {
        throw new Error('Please upload a report PDF or provide a report URL.');
      }

      if (editingReportId) {
        const { error } = await supabase
          .from('quality_reports')
          .update({
            name: reportName.trim(),
            batch_number: reportBatch.trim(),
            abstract: reportAbstract.trim(),
            pdf_url: finalUrl,
          })
          .eq('id', editingReportId);
        if (error) throw new Error(error.message);
        showStatus('ok', 'Test report updated on the Quality Check page.');
      } else {
        const { error } = await supabase.from('quality_reports').insert({
          name: reportName.trim(),
          batch_number: reportBatch.trim(),
          abstract: reportAbstract.trim(),
          pdf_url: finalUrl,
        });
        if (error) throw new Error(error.message);
        showStatus('ok', 'New test report published to the Quality Check page.');
      }
      resetReportForm();
      await loadAllData();
    } catch (err: any) {
      showStatus('err', err.message || 'Failed to save test report.');
    } finally {
      setReportSaving(false);
    }
  };

  const handleDeleteReport = async (id: string) => {
    if (!confirm('Delete this test report?')) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from('quality_reports').delete().eq('id', id);
    if (error) {
      showStatus('err', error.message);
    } else {
      showStatus('ok', 'Test report removed.');
      await loadAllData();
    }
  };

  // --- CONTACT SETTINGS ---
  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setContactSaving(true);
    try {
      const payload = {
        id: 1,
        email: contact.email.trim(),
        support_email: contact.support_email.trim(),
        phone: contact.phone.trim(),
        whatsapp: contact.whatsapp.trim(),
        address: contact.address.trim(),
        instagram_url: contact.instagram_url.trim(),
        facebook_url: contact.facebook_url.trim(),
        twitter_url: (contact.twitter_url || '').trim(),
        linkedin_url: contact.linkedin_url.trim(),
        youtube_url: contact.youtube_url.trim(),
        updated_at: new Date().toISOString(),
      };
      const { error } = await supabase.from('contact_settings').upsert(payload);
      if (error) throw new Error(error.message);
      showStatus('ok', 'Contact details saved and synced across the website.');
      window.dispatchEvent(new Event('bluefin-contact-updated'));
      await loadAllData();
    } catch (err: any) {
      showStatus('err', err.message || 'Failed to update contact details.');
    } finally {
      setContactSaving(false);
    }
  };

  // --- PHARMACIES CRUD ---
  const resetPharmacyForm = () => {
    setEditingPharmacyId(null);
    setPharmacyState('Kerala');
    setPharmacyDistrict('Ernakulam');
    setPharmacyName('');
    setPharmacyPhone('');
    setPharmacyStock('Bluefin Omega 3 (1000 mg & 500 mg)');
  };

  const handleSavePharmacy = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setPharmacySaving(true);
    try {
      const row = {
        state: pharmacyState.trim(),
        district: pharmacyDistrict.trim(),
        name: pharmacyName.trim(),
        phone: pharmacyPhone.trim(),
        stock: pharmacyStock.trim() || 'In Stock',
      };
      if (editingPharmacyId) {
        const { error } = await supabase.from('pharmacies').update(row).eq('id', editingPharmacyId);
        if (error) throw new Error(error.message);
        showStatus('ok', 'Pharmacy updated in the website locator.');
      } else {
        const { error } = await supabase.from('pharmacies').insert(row);
        if (error) throw new Error(error.message);
        showStatus('ok', 'Pharmacy added to the website locator.');
      }
      resetPharmacyForm();
      await loadAllData();
    } catch (err: any) {
      showStatus('err', err.message || 'Failed to save pharmacy.');
    } finally {
      setPharmacySaving(false);
    }
  };

  const handleDeletePharmacy = async (id: string) => {
    if (!confirm('Remove this pharmacy?')) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from('pharmacies').delete().eq('id', id);
    if (error) {
      showStatus('err', error.message);
    } else {
      showStatus('ok', 'Pharmacy removed.');
      await loadAllData();
    }
  };

  // --- REVIEWS CRUD ---
  const resetReviewForm = () => {
    setEditingReviewId(null);
    setReviewName('');
    setReviewLocation('');
    setReviewVariant('1000 mg');
    setReviewRating(5);
    setReviewComment('');
    setReviewApproved(true);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setReviewSaving(true);
    try {
      const row = {
        reviewer_name: reviewName.trim(),
        location: reviewLocation.trim(),
        product_variant: reviewVariant,
        rating: reviewRating,
        comment: reviewComment.trim(),
        is_approved: reviewApproved,
      };
      if (editingReviewId) {
        const { error } = await supabase.from('reviews').update(row).eq('id', editingReviewId);
        if (error) throw new Error(error.message);
        showStatus('ok', 'Review updated.');
      } else {
        const { error } = await supabase.from('reviews').insert(row);
        if (error) throw new Error(error.message);
        showStatus('ok', 'Review added and published.');
      }
      resetReviewForm();
      await loadAllData();
    } catch (err: any) {
      showStatus('err', err.message || 'Failed to save review.');
    } finally {
      setReviewSaving(false);
    }
  };

  const handleToggleReviewApproval = async (rev: ReviewItem) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase
      .from('reviews')
      .update({ is_approved: !rev.is_approved })
      .eq('id', rev.id);
    if (error) {
      showStatus('err', error.message);
    } else {
      showStatus('ok', rev.is_approved ? 'Review hidden from website.' : 'Review published to website.');
      await loadAllData();
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm('Delete this review?')) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from('reviews').delete().eq('id', id);
    if (error) {
      showStatus('err', error.message);
    } else {
      showStatus('ok', 'Review deleted.');
      await loadAllData();
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.78rem 1rem',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    fontSize: '0.92rem',
    color: '#072136',
    background: '#ffffff',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.84rem',
    fontWeight: 600,
    color: '#072136',
    marginBottom: '0.45rem',
  };

  return (
    <>
      <Header />
      <main style={{ minHeight: '85vh', background: '#f8fafc', paddingTop: '6.5rem', paddingBottom: '5rem' }}>
        <div className="subpage-container" style={{ maxWidth: '1060px', margin: '0 auto', padding: '0 1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', color: '#0284c7', textTransform: 'uppercase' }}>
                BLUEFIN CONTENT MANAGEMENT SYSTEM
              </div>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: '#072136', marginTop: '0.25rem' }}>
                Client CMS Portal
              </h1>
            </div>

            {userEmail && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.85rem', color: '#475569' }}>
                  Signed in as <strong style={{ color: '#072136' }}>{userEmail}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    padding: '0.55rem 1.15rem',
                    borderRadius: '999px',
                    border: '1px solid #cbd5e1',
                    background: '#ffffff',
                    color: '#072136',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                  }}
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {!isSupabaseConfigured && (
            <div
              style={{
                background: '#fffbeb',
                border: '1px solid #fde68a',
                borderRadius: '14px',
                padding: '1.25rem 1.5rem',
                marginBottom: '2rem',
                color: '#92400e',
                fontSize: '0.9rem',
                lineHeight: 1.6,
              }}
            >
              <strong>Supabase setup required:</strong> Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>nextapp/.env.local</code>, and run{' '}
              <code>nextapp/supabase-schema.sql</code> in your Supabase SQL Editor to enable login and database storage.
            </div>
          )}

          {statusMsg && (
            <div
              style={{
                padding: '0.95rem 1.25rem',
                borderRadius: '12px',
                marginBottom: '1.5rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                background: statusMsg.type === 'ok' ? '#ecfdf5' : '#fef2f2',
                color: statusMsg.type === 'ok' ? '#065f46' : '#991b1b',
                border: `1px solid ${statusMsg.type === 'ok' ? '#a7f3d0' : '#fecaca'}`,
              }}
            >
              {statusMsg.text}
            </div>
          )}

          {authLoading ? (
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '3rem', textAlign: 'center', color: '#64748b' }}>
              Checking authentication session...
            </div>
          ) : !userEmail ? (
            <div
              style={{
                maxWidth: '460px',
                margin: '2rem auto',
                background: '#ffffff',
                borderRadius: '20px',
                padding: '2.5rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 12px 32px rgba(7, 33, 54, 0.06)',
              }}
            >
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#072136', marginBottom: '0.5rem' }}>
                Admin Sign In
              </h2>
              <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '1.75rem' }}>
                Log in with your BlueFin Supabase admin account to manage studies, quality check reports, and contact details.
              </p>
              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                <div>
                  <label style={labelStyle}>Email Address</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="admin@bluefin.in"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Password</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    style={inputStyle}
                  />
                </div>
                {authError && (
                  <div style={{ color: '#dc2626', fontSize: '0.85rem', fontWeight: 500 }}>{authError}</div>
                )}
                <button
                  type="submit"
                  className="btn btn-navy-pill"
                  style={{ width: '100%', padding: '0.9rem', fontSize: '0.92rem', marginTop: '0.4rem' }}
                >
                  Sign In to CMS
                </button>
              </form>
            </div>
          ) : (
            <>
              {/* CMS Tabs */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                {[
                  { key: 'studies' as TabKey, label: `Wellness Studies (${studies.length})` },
                  { key: 'reports' as TabKey, label: `Quality Check Reports (${reports.length})` },
                  { key: 'contact' as TabKey, label: 'Contact Details' },
                  { key: 'pharmacies' as TabKey, label: `Pharmacies (${pharmacies.length})` },
                  { key: 'reviews' as TabKey, label: `Reviews (${reviews.length})` },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    style={{
                      padding: '0.7rem 1.4rem',
                      borderRadius: '999px',
                      border: activeTab === tab.key ? '1px solid #072136' : '1px solid #cbd5e1',
                      background: activeTab === tab.key ? '#072136' : '#ffffff',
                      color: activeTab === tab.key ? '#ffffff' : '#334155',
                      fontWeight: 600,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* TAB 1: WELLNESS STUDIES */}
              {activeTab === 'studies' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '2rem', alignItems: 'start' }}>
                  <form
                    onSubmit={handleSaveStudy}
                    style={{
                      background: '#ffffff',
                      borderRadius: '18px',
                      padding: '2rem',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#072136' }}>
                        {editingStudyId ? 'Edit Study' : 'Add New Study'}
                      </h2>
                      <Link href="/wellness#clinical-studies" style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 600 }}>
                        View on Wellness Page →
                      </Link>
                    </div>

                    <div>
                      <label style={labelStyle}>Study Heading</label>
                      <input
                        type="text"
                        required
                        value={studyTitle}
                        onChange={(e) => setStudyTitle(e.target.value)}
                        placeholder="e.g., EPA & DHA Bioavailability in Adults"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Year / Citation Label (Optional)</label>
                      <input
                        type="text"
                        value={studyDate}
                        onChange={(e) => setStudyDate(e.target.value)}
                        placeholder="e.g., 2025 • Clinical Nutrition Journal"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Small Abstract</label>
                      <textarea
                        required
                        rows={4}
                        value={studyAbstract}
                        onChange={(e) => setStudyAbstract(e.target.value)}
                        placeholder="Write a concise summary of the study findings..."
                        style={{ ...inputStyle, resize: 'vertical' }}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Upload Study PDF</label>
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => setStudyFile(e.target.files?.[0] || null)}
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Or Paste PDF URL</label>
                      <input
                        type="url"
                        value={studyPdfUrl}
                        onChange={(e) => setStudyPdfUrl(e.target.value)}
                        placeholder="https://..."
                        style={inputStyle}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                      <button
                        type="submit"
                        disabled={studySaving}
                        className="btn btn-navy-pill"
                        style={{ flex: 1, padding: '0.85rem' }}
                      >
                        {studySaving ? 'Saving...' : editingStudyId ? 'Update Study' : 'Publish Study'}
                      </button>
                      {editingStudyId && (
                        <button
                          type="button"
                          onClick={resetStudyForm}
                          style={{
                            padding: '0.85rem 1.25rem',
                            borderRadius: '999px',
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            color: '#475569',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {studies.length === 0 ? (
                      <div style={{ background: '#ffffff', borderRadius: '18px', padding: '2rem', border: '1px solid #e2e8f0', color: '#64748b' }}>
                        No studies published yet. Add your first study on the left.
                      </div>
                    ) : (
                      studies.map((s) => (
                        <div
                          key={s.id}
                          style={{
                            background: '#ffffff',
                            borderRadius: '16px',
                            padding: '1.5rem',
                            border: '1px solid #e2e8f0',
                          }}
                        >
                          {s.published_date && (
                            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0284c7', marginBottom: '0.25rem' }}>
                              {s.published_date}
                            </div>
                          )}
                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: '#072136', marginBottom: '0.5rem' }}>
                            {s.title}
                          </h3>
                          <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                            {s.abstract}
                          </p>
                          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              onClick={() => setPreviewDoc({ title: s.title, url: s.pdf_url })}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: 'none',
                                background: '#0284c7',
                                color: '#ffffff',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              View PDF
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingStudyId(s.id);
                                setStudyTitle(s.title);
                                setStudyDate(s.published_date || '');
                                setStudyAbstract(s.abstract);
                                setStudyPdfUrl(s.pdf_url);
                                setStudyFile(null);
                              }}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #cbd5e1',
                                background: '#ffffff',
                                color: '#072136',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteStudy(s.id)}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #fecaca',
                                background: '#fef2f2',
                                color: '#b91c1c',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: CUSTOMER REVIEWS */}
              {activeTab === 'reviews' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '2rem', alignItems: 'start' }}>
                  <form
                    onSubmit={handleSaveReview}
                    style={{
                      background: '#ffffff',
                      borderRadius: '18px',
                      padding: '2rem',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#072136' }}>
                        {editingReviewId ? 'Edit Review' : 'Add Review'}
                      </h2>
                      <Link href="/#reviews" style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 600 }}>
                        View on Homepage →
                      </Link>
                    </div>

                    <div>
                      <label style={labelStyle}>Reviewer Name</label>
                      <input type="text" required value={reviewName} onChange={(e) => setReviewName(e.target.value)} placeholder="e.g., Arjun Menon" style={inputStyle} />
                    </div>

                    <div>
                      <label style={labelStyle}>City / State</label>
                      <input type="text" value={reviewLocation} onChange={(e) => setReviewLocation(e.target.value)} placeholder="e.g., Kochi, Kerala" style={inputStyle} />
                    </div>

                    <div>
                      <label style={labelStyle}>Product Strength</label>
                      <select value={reviewVariant} onChange={(e) => setReviewVariant(e.target.value)} style={inputStyle}>
                        <option value="1000 mg">Bluefin 1000 mg</option>
                        <option value="500 mg">Bluefin 500 mg</option>
                      </select>
                    </div>

                    <div>
                      <label style={labelStyle}>Rating (1 to 5)</label>
                      <select value={reviewRating} onChange={(e) => setReviewRating(Number(e.target.value))} style={inputStyle}>
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>{n} Stars</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={labelStyle}>Review Text</label>
                      <textarea required rows={3} value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Customer review..." style={{ ...inputStyle, resize: 'vertical' }} />
                    </div>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: '#072136', fontWeight: 600 }}>
                      <input type="checkbox" checked={reviewApproved} onChange={(e) => setReviewApproved(e.target.checked)} />
                      Visible on website
                    </label>

                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
                      <button type="submit" disabled={reviewSaving} className="btn btn-navy-pill" style={{ flex: 1, padding: '0.85rem' }}>
                        {reviewSaving ? 'Saving...' : editingReviewId ? 'Update Review' : 'Publish Review'}
                      </button>
                      {editingReviewId && (
                        <button
                          type="button"
                          onClick={resetReviewForm}
                          style={{
                            padding: '0.85rem 1.25rem',
                            borderRadius: '999px',
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            color: '#475569',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {reviews.length === 0 ? (
                      <div style={{ background: '#ffffff', borderRadius: '18px', padding: '2rem', border: '1px solid #e2e8f0', color: '#64748b' }}>
                        No reviews in Supabase yet. Run the updated <code>supabase-schema.sql</code> to seed the 5 initial reviews, or add one on the left.
                      </div>
                    ) : (
                      reviews.map((rev) => (
                        <div key={rev.id} style={{ background: '#ffffff', borderRadius: '16px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                            <span style={{ color: '#f59e0b', fontSize: '0.95rem' }}>{'★'.repeat(rev.rating)}</span>
                            <span
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                padding: '0.22rem 0.65rem',
                                borderRadius: '999px',
                                background: rev.is_approved ? '#ecfdf5' : '#fef3c7',
                                color: rev.is_approved ? '#047857' : '#92400e',
                              }}
                            >
                              {rev.is_approved ? 'Visible' : 'Hidden'}
                            </span>
                          </div>
                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#072136', marginBottom: '0.25rem' }}>
                            {rev.reviewer_name} {rev.location ? `• ${rev.location}` : ''} ({rev.product_variant})
                          </h3>
                          <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                            &ldquo;{rev.comment}&rdquo;
                          </p>
                          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              onClick={() => handleToggleReviewApproval(rev)}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #bae6fd',
                                background: '#f0f9ff',
                                color: '#0369a1',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              {rev.is_approved ? 'Hide' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingReviewId(rev.id);
                                setReviewName(rev.reviewer_name);
                                setReviewLocation(rev.location);
                                setReviewVariant(rev.product_variant);
                                setReviewRating(rev.rating);
                                setReviewComment(rev.comment);
                                setReviewApproved(rev.is_approved);
                              }}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #cbd5e1',
                                background: '#ffffff',
                                color: '#072136',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteReview(rev.id)}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #fecaca',
                                background: '#fef2f2',
                                color: '#b91c1c',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: QUALITY CHECK TEST REPORTS */}
              {activeTab === 'reports' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '2rem', alignItems: 'start' }}>
                  <form
                    onSubmit={handleSaveReport}
                    style={{
                      background: '#ffffff',
                      borderRadius: '18px',
                      padding: '2rem',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#072136' }}>
                        {editingReportId ? 'Edit Test Report' : 'Add Test Report'}
                      </h2>
                      <Link href="/quality-check" style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 600 }}>
                        View Quality Check Page →
                      </Link>
                    </div>

                    <div>
                      <label style={labelStyle}>Test Report Name</label>
                      <input
                        type="text"
                        required
                        value={reportName}
                        onChange={(e) => setReportName(e.target.value)}
                        placeholder="e.g., Heavy Metals & Peroxide Value COA"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Batch / Lab Reference (Optional)</label>
                      <input
                        type="text"
                        value={reportBatch}
                        onChange={(e) => setReportBatch(e.target.value)}
                        placeholder="e.g., Batch #BF-2026-04 • NABL Accredited"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Abstract / Summary</label>
                      <textarea
                        required
                        rows={4}
                        value={reportAbstract}
                        onChange={(e) => setReportAbstract(e.target.value)}
                        placeholder="Describe what was tested (mercury, lead, EPA/DHA assay, oxidation)..."
                        style={{ ...inputStyle, resize: 'vertical' }}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Upload Test Report PDF</label>
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => setReportFile(e.target.files?.[0] || null)}
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Or Paste Report URL</label>
                      <input
                        type="url"
                        value={reportPdfUrl}
                        onChange={(e) => setReportPdfUrl(e.target.value)}
                        placeholder="https://..."
                        style={inputStyle}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                      <button
                        type="submit"
                        disabled={reportSaving}
                        className="btn btn-navy-pill"
                        style={{ flex: 1, padding: '0.85rem' }}
                      >
                        {reportSaving ? 'Saving...' : editingReportId ? 'Update Report' : 'Publish Report'}
                      </button>
                      {editingReportId && (
                        <button
                          type="button"
                          onClick={resetReportForm}
                          style={{
                            padding: '0.85rem 1.25rem',
                            borderRadius: '999px',
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            color: '#475569',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {reports.length === 0 ? (
                      <div style={{ background: '#ffffff', borderRadius: '18px', padding: '2rem', border: '1px solid #e2e8f0', color: '#64748b' }}>
                        No test reports published yet. Add your first quality check report on the left.
                      </div>
                    ) : (
                      reports.map((r) => (
                        <div
                          key={r.id}
                          style={{
                            background: '#ffffff',
                            borderRadius: '16px',
                            padding: '1.5rem',
                            border: '1px solid #e2e8f0',
                          }}
                        >
                          {r.batch_number && (
                            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0284c7', marginBottom: '0.25rem' }}>
                              {r.batch_number}
                            </div>
                          )}
                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: '#072136', marginBottom: '0.5rem' }}>
                            {r.name}
                          </h3>
                          <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                            {r.abstract}
                          </p>
                          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              onClick={() => setPreviewDoc({ title: r.name, url: r.pdf_url })}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: 'none',
                                background: '#0284c7',
                                color: '#ffffff',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              View Report
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingReportId(r.id);
                                setReportName(r.name);
                                setReportBatch(r.batch_number || '');
                                setReportAbstract(r.abstract);
                                setReportPdfUrl(r.pdf_url);
                                setReportFile(null);
                              }}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #cbd5e1',
                                background: '#ffffff',
                                color: '#072136',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteReport(r.id)}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #fecaca',
                                background: '#fef2f2',
                                color: '#b91c1c',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: CUSTOMER REVIEWS */}
              {activeTab === 'reviews' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '2rem', alignItems: 'start' }}>
                  <form
                    onSubmit={handleSaveReview}
                    style={{
                      background: '#ffffff',
                      borderRadius: '18px',
                      padding: '2rem',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#072136' }}>
                        {editingReviewId ? 'Edit Review' : 'Add Review'}
                      </h2>
                      <Link href="/#reviews" style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 600 }}>
                        View on Homepage →
                      </Link>
                    </div>

                    <div>
                      <label style={labelStyle}>Reviewer Name</label>
                      <input type="text" required value={reviewName} onChange={(e) => setReviewName(e.target.value)} placeholder="e.g., Arjun Menon" style={inputStyle} />
                    </div>

                    <div>
                      <label style={labelStyle}>City / State</label>
                      <input type="text" value={reviewLocation} onChange={(e) => setReviewLocation(e.target.value)} placeholder="e.g., Kochi, Kerala" style={inputStyle} />
                    </div>

                    <div>
                      <label style={labelStyle}>Product Strength</label>
                      <select value={reviewVariant} onChange={(e) => setReviewVariant(e.target.value)} style={inputStyle}>
                        <option value="1000 mg">Bluefin 1000 mg</option>
                        <option value="500 mg">Bluefin 500 mg</option>
                      </select>
                    </div>

                    <div>
                      <label style={labelStyle}>Rating (1 to 5)</label>
                      <select value={reviewRating} onChange={(e) => setReviewRating(Number(e.target.value))} style={inputStyle}>
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>{n} Stars</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={labelStyle}>Review Text</label>
                      <textarea required rows={3} value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Customer review..." style={{ ...inputStyle, resize: 'vertical' }} />
                    </div>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: '#072136', fontWeight: 600 }}>
                      <input type="checkbox" checked={reviewApproved} onChange={(e) => setReviewApproved(e.target.checked)} />
                      Visible on website
                    </label>

                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
                      <button type="submit" disabled={reviewSaving} className="btn btn-navy-pill" style={{ flex: 1, padding: '0.85rem' }}>
                        {reviewSaving ? 'Saving...' : editingReviewId ? 'Update Review' : 'Publish Review'}
                      </button>
                      {editingReviewId && (
                        <button
                          type="button"
                          onClick={resetReviewForm}
                          style={{
                            padding: '0.85rem 1.25rem',
                            borderRadius: '999px',
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            color: '#475569',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {reviews.length === 0 ? (
                      <div style={{ background: '#ffffff', borderRadius: '18px', padding: '2rem', border: '1px solid #e2e8f0', color: '#64748b' }}>
                        No reviews in Supabase yet. Run the updated <code>supabase-schema.sql</code> to seed the 5 initial reviews, or add one on the left.
                      </div>
                    ) : (
                      reviews.map((rev) => (
                        <div key={rev.id} style={{ background: '#ffffff', borderRadius: '16px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                            <span style={{ color: '#f59e0b', fontSize: '0.95rem' }}>{'★'.repeat(rev.rating)}</span>
                            <span
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                padding: '0.22rem 0.65rem',
                                borderRadius: '999px',
                                background: rev.is_approved ? '#ecfdf5' : '#fef3c7',
                                color: rev.is_approved ? '#047857' : '#92400e',
                              }}
                            >
                              {rev.is_approved ? 'Visible' : 'Hidden'}
                            </span>
                          </div>
                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#072136', marginBottom: '0.25rem' }}>
                            {rev.reviewer_name} {rev.location ? `• ${rev.location}` : ''} ({rev.product_variant})
                          </h3>
                          <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                            &ldquo;{rev.comment}&rdquo;
                          </p>
                          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              onClick={() => handleToggleReviewApproval(rev)}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #bae6fd',
                                background: '#f0f9ff',
                                color: '#0369a1',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              {rev.is_approved ? 'Hide' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingReviewId(rev.id);
                                setReviewName(rev.reviewer_name);
                                setReviewLocation(rev.location);
                                setReviewVariant(rev.product_variant);
                                setReviewRating(rev.rating);
                                setReviewComment(rev.comment);
                                setReviewApproved(rev.is_approved);
                              }}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #cbd5e1',
                                background: '#ffffff',
                                color: '#072136',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteReview(rev.id)}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #fecaca',
                                background: '#fef2f2',
                                color: '#b91c1c',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: CONTACT DETAILS */}
              {activeTab === 'contact' && (
                <form
                  onSubmit={handleSaveContact}
                  style={{
                    background: '#ffffff',
                    borderRadius: '18px',
                    padding: '2.25rem',
                    border: '1px solid #e2e8f0',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                    gap: '1.25rem',
                  }}
                >
                  <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <div>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', color: '#072136', marginBottom: '0.25rem' }}>
                        Website Contact Details
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#64748b' }}>
                        All active contact options appear with their official app logos in the website footer and Contact page.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('pharmacies')}
                      style={{
                        padding: '0.6rem 1.15rem',
                        borderRadius: '999px',
                        border: '1px solid #0284c7',
                        background: '#f0f9ff',
                        color: '#0369a1',
                        fontWeight: 600,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                      }}
                    >
                      Manage Pharmacies ({pharmacies.length}) →
                    </button>
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <EmailAppLogo size={22} />
                      Primary Email
                    </label>
                    <input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="care@bluefin.in" style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <EmailAppLogo size={22} />
                      Support Email
                    </label>
                    <input type="email" value={contact.support_email} onChange={(e) => setContact({ ...contact, support_email: e.target.value })} placeholder="support@bluefinwellness.com" style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                      Phone Number
                    </label>
                    <input type="text" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="+91 98765 43210" style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <WhatsAppAppLogo size={22} />
                      WhatsApp Number or Link
                    </label>
                    <input type="text" value={contact.whatsapp} onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })} placeholder="+91 98765 43210" style={inputStyle} />
                  </div>

                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={labelStyle}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      Office / Registered Address
                    </label>
                    <input type="text" value={contact.address} onChange={(e) => setContact({ ...contact, address: e.target.value })} placeholder="Kochi, Kerala, India" style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <InstagramAppLogo size={22} />
                      Instagram URL
                    </label>
                    <input type="url" value={contact.instagram_url} onChange={(e) => setContact({ ...contact, instagram_url: e.target.value })} placeholder="https://instagram.com/..." style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <FacebookAppLogo size={22} />
                      Facebook URL
                    </label>
                    <input type="url" value={contact.facebook_url} onChange={(e) => setContact({ ...contact, facebook_url: e.target.value })} placeholder="https://facebook.com/..." style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <XTwitterAppLogo size={22} />
                      Twitter (X) URL
                    </label>
                    <input type="url" value={contact.twitter_url} onChange={(e) => setContact({ ...contact, twitter_url: e.target.value })} placeholder="https://x.com/..." style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <LinkedInAppLogo size={22} />
                      LinkedIn URL
                    </label>
                    <input type="url" value={contact.linkedin_url} onChange={(e) => setContact({ ...contact, linkedin_url: e.target.value })} placeholder="https://linkedin.com/company/..." style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <YouTubeAppLogo size={22} />
                      YouTube URL
                    </label>
                    <input type="url" value={contact.youtube_url} onChange={(e) => setContact({ ...contact, youtube_url: e.target.value })} placeholder="https://youtube.com/@..." style={inputStyle} />
                  </div>

                  <div style={{ gridColumn: '1 / -1', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <button type="submit" disabled={contactSaving} className="btn btn-navy-pill" style={{ padding: '0.9rem 2.25rem' }}>
                      {contactSaving ? 'Saving Contact Details...' : 'Save Contact Details'}
                    </button>
                    {statusMsg && (
                      <span style={{ fontSize: '0.88rem', fontWeight: 600, color: statusMsg.type === 'ok' ? '#047857' : '#b91c1c' }}>
                        {statusMsg.text}
                      </span>
                    )}
                  </div>
                </form>
              )}

              {/* TAB 4: PHARMACIES BY STATE & DISTRICT */}
              {activeTab === 'pharmacies' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '2rem', alignItems: 'start' }}>
                  <form
                    onSubmit={handleSavePharmacy}
                    style={{
                      background: '#ffffff',
                      borderRadius: '18px',
                      padding: '2rem',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#072136' }}>
                        {editingPharmacyId ? 'Edit Pharmacy' : 'Add Pharmacy'}
                      </h2>
                      <Link href="/#where-to-find" style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 600 }}>
                        View on Website →
                      </Link>
                    </div>

                    <div>
                      <label style={labelStyle}>State</label>
                      <select
                        value={INDIAN_STATES.includes(pharmacyState) ? pharmacyState : 'Other'}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPharmacyState(val === 'Other' ? '' : val);
                          if (val === 'Kerala' && !KERALA_DISTRICTS.includes(pharmacyDistrict)) {
                            setPharmacyDistrict('Ernakulam');
                          }
                        }}
                        style={inputStyle}
                      >
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                      {!INDIAN_STATES.includes(pharmacyState) && (
                        <input
                          type="text"
                          required
                          value={pharmacyState}
                          onChange={(e) => setPharmacyState(e.target.value)}
                          placeholder="Enter State name"
                          style={{ ...inputStyle, marginTop: '0.5rem' }}
                        />
                      )}
                    </div>

                    <div>
                      <label style={labelStyle}>District</label>
                      {pharmacyState === 'Kerala' ? (
                        <select
                          value={KERALA_DISTRICTS.includes(pharmacyDistrict) ? pharmacyDistrict : ''}
                          onChange={(e) => setPharmacyDistrict(e.target.value)}
                          style={inputStyle}
                        >
                          {KERALA_DISTRICTS.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          required
                          value={pharmacyDistrict}
                          onChange={(e) => setPharmacyDistrict(e.target.value)}
                          placeholder="Enter District name"
                          style={inputStyle}
                        />
                      )}
                    </div>

                    <div>
                      <label style={labelStyle}>Pharmacy Name</label>
                      <input
                        type="text"
                        required
                        value={pharmacyName}
                        onChange={(e) => setPharmacyName(e.target.value)}
                        placeholder="e.g., Apollo Pharmacy — Edappally"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Phone Number</label>
                      <input
                        type="text"
                        required
                        value={pharmacyPhone}
                        onChange={(e) => setPharmacyPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>What is in Stock</label>
                      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                        {[
                          'Bluefin Omega 3 (1000 mg & 500 mg)',
                          'Bluefin Omega 3 1000 mg',
                          'Bluefin Omega 3 500 mg',
                        ].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setPharmacyStock(preset)}
                            style={{
                              padding: '0.35rem 0.7rem',
                              borderRadius: '999px',
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              border: pharmacyStock === preset ? '1px solid #0284c7' : '1px solid #cbd5e1',
                              background: pharmacyStock === preset ? '#e0f2fe' : '#f8fafc',
                              color: pharmacyStock === preset ? '#0369a1' : '#475569',
                              cursor: 'pointer',
                            }}
                          >
                            {preset.replace('Bluefin Omega 3 ', '')}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        required
                        value={pharmacyStock}
                        onChange={(e) => setPharmacyStock(e.target.value)}
                        placeholder="e.g., 1000 mg & 500 mg"
                        style={inputStyle}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                      <button
                        type="submit"
                        disabled={pharmacySaving}
                        className="btn btn-navy-pill"
                        style={{ flex: 1, padding: '0.85rem' }}
                      >
                        {pharmacySaving ? 'Saving...' : editingPharmacyId ? 'Update Pharmacy' : 'Add Pharmacy'}
                      </button>
                      {editingPharmacyId && (
                        <button
                          type="button"
                          onClick={resetPharmacyForm}
                          style={{
                            padding: '0.85rem 1.25rem',
                            borderRadius: '999px',
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            color: '#475569',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {pharmacies.length === 0 ? (
                      <div style={{ background: '#ffffff', borderRadius: '18px', padding: '2rem', border: '1px solid #e2e8f0', color: '#64748b' }}>
                        No pharmacies added yet. Add your first pharmacy by state and district on the left.
                      </div>
                    ) : (
                      pharmacies.map((p) => (
                        <div
                          key={p.id}
                          style={{
                            background: '#ffffff',
                            borderRadius: '16px',
                            padding: '1.5rem',
                            border: '1px solid #e2e8f0',
                          }}
                        >
                          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                            {p.district}, {p.state}
                          </div>
                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: '#072136', marginBottom: '0.35rem' }}>
                            {p.name}
                          </h3>
                          <div style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.35rem' }}>
                            <strong>Phone:</strong> {p.phone}
                          </div>
                          <div style={{ fontSize: '0.85rem', color: '#047857', fontWeight: 600, marginBottom: '1rem' }}>
                            In Stock: {p.stock}
                          </div>
                          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingPharmacyId(p.id);
                                setPharmacyState(p.state);
                                setPharmacyDistrict(p.district);
                                setPharmacyName(p.name);
                                setPharmacyPhone(p.phone);
                                setPharmacyStock(p.stock);
                              }}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #cbd5e1',
                                background: '#ffffff',
                                color: '#072136',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePharmacy(p.id)}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #fecaca',
                                background: '#fef2f2',
                                color: '#b91c1c',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: CUSTOMER REVIEWS */}
              {activeTab === 'reviews' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '2rem', alignItems: 'start' }}>
                  <form
                    onSubmit={handleSaveReview}
                    style={{
                      background: '#ffffff',
                      borderRadius: '18px',
                      padding: '2rem',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#072136' }}>
                        {editingReviewId ? 'Edit Review' : 'Add Review'}
                      </h2>
                      <Link href="/#reviews" style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 600 }}>
                        View on Homepage →
                      </Link>
                    </div>

                    <div>
                      <label style={labelStyle}>Reviewer Name</label>
                      <input type="text" required value={reviewName} onChange={(e) => setReviewName(e.target.value)} placeholder="e.g., Arjun Menon" style={inputStyle} />
                    </div>

                    <div>
                      <label style={labelStyle}>City / State</label>
                      <input type="text" value={reviewLocation} onChange={(e) => setReviewLocation(e.target.value)} placeholder="e.g., Kochi, Kerala" style={inputStyle} />
                    </div>

                    <div>
                      <label style={labelStyle}>Product Strength</label>
                      <select value={reviewVariant} onChange={(e) => setReviewVariant(e.target.value)} style={inputStyle}>
                        <option value="1000 mg">Bluefin 1000 mg</option>
                        <option value="500 mg">Bluefin 500 mg</option>
                      </select>
                    </div>

                    <div>
                      <label style={labelStyle}>Rating (1 to 5)</label>
                      <select value={reviewRating} onChange={(e) => setReviewRating(Number(e.target.value))} style={inputStyle}>
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>{n} Stars</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={labelStyle}>Review Text</label>
                      <textarea required rows={3} value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Customer review..." style={{ ...inputStyle, resize: 'vertical' }} />
                    </div>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: '#072136', fontWeight: 600 }}>
                      <input type="checkbox" checked={reviewApproved} onChange={(e) => setReviewApproved(e.target.checked)} />
                      Visible on website
                    </label>

                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
                      <button type="submit" disabled={reviewSaving} className="btn btn-navy-pill" style={{ flex: 1, padding: '0.85rem' }}>
                        {reviewSaving ? 'Saving...' : editingReviewId ? 'Update Review' : 'Publish Review'}
                      </button>
                      {editingReviewId && (
                        <button
                          type="button"
                          onClick={resetReviewForm}
                          style={{
                            padding: '0.85rem 1.25rem',
                            borderRadius: '999px',
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            color: '#475569',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {reviews.length === 0 ? (
                      <div style={{ background: '#ffffff', borderRadius: '18px', padding: '2rem', border: '1px solid #e2e8f0', color: '#64748b' }}>
                        No reviews in Supabase yet. Run the updated <code>supabase-schema.sql</code> to seed the 5 initial reviews, or add one on the left.
                      </div>
                    ) : (
                      reviews.map((rev) => (
                        <div key={rev.id} style={{ background: '#ffffff', borderRadius: '16px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                            <span style={{ color: '#f59e0b', fontSize: '0.95rem' }}>{'★'.repeat(rev.rating)}</span>
                            <span
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                padding: '0.22rem 0.65rem',
                                borderRadius: '999px',
                                background: rev.is_approved ? '#ecfdf5' : '#fef3c7',
                                color: rev.is_approved ? '#047857' : '#92400e',
                              }}
                            >
                              {rev.is_approved ? 'Visible' : 'Hidden'}
                            </span>
                          </div>
                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#072136', marginBottom: '0.25rem' }}>
                            {rev.reviewer_name} {rev.location ? `• ${rev.location}` : ''} ({rev.product_variant})
                          </h3>
                          <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                            &ldquo;{rev.comment}&rdquo;
                          </p>
                          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              onClick={() => handleToggleReviewApproval(rev)}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #bae6fd',
                                background: '#f0f9ff',
                                color: '#0369a1',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              {rev.is_approved ? 'Hide' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingReviewId(rev.id);
                                setReviewName(rev.reviewer_name);
                                setReviewLocation(rev.location);
                                setReviewVariant(rev.product_variant);
                                setReviewRating(rev.rating);
                                setReviewComment(rev.comment);
                                setReviewApproved(rev.is_approved);
                              }}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #cbd5e1',
                                background: '#ffffff',
                                color: '#072136',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteReview(rev.id)}
                              style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '999px',
                                border: '1px solid #fecaca',
                                background: '#fef2f2',
                                color: '#b91c1c',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {previewDoc && (
        <PdfViewerModal
          title={previewDoc.title}
          pdfUrl={previewDoc.url}
          onClose={() => setPreviewDoc(null)}
        />
      )}

      <Footer />
    </>
  );
}
