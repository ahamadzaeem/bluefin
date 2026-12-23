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
  DEFAULT_CONTACT_SETTINGS,
  fetchStudies,
  fetchQualityReports,
  fetchContactSettings,
  uploadCmsPdf,
} from '@/lib/cms';

type TabKey = 'studies' | 'reports' | 'contact';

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

  const loadAllData = useCallback(async () => {
    const [s, r, c] = await Promise.all([
      fetchStudies(),
      fetchQualityReports(),
      fetchContactSettings(),
    ]);
    setStudies(s);
    setReports(r);
    setContact(c);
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
      const { error } = await supabase.from('contact_settings').upsert({
        id: 1,
        email: contact.email.trim(),
        support_email: contact.support_email.trim(),
        phone: contact.phone.trim(),
        whatsapp: contact.whatsapp.trim(),
        address: contact.address.trim(),
        instagram_url: contact.instagram_url.trim(),
        facebook_url: contact.facebook_url.trim(),
        linkedin_url: contact.linkedin_url.trim(),
        youtube_url: contact.youtube_url.trim(),
        updated_at: new Date().toISOString(),
      });
      if (error) throw new Error(error.message);
      showStatus('ok', 'Contact details saved and synced across the website.');
      await loadAllData();
    } catch (err: any) {
      showStatus('err', err.message || 'Failed to update contact details.');
    } finally {
      setContactSaving(false);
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
                  <div style={{ gridColumn: '1 / -1' }}>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', color: '#072136', marginBottom: '0.25rem' }}>
                      Website Contact Details
                    </h2>
                    <p style={{ fontSize: '0.86rem', color: '#64748b' }}>
                      All active contact options appear with matching icons in the website footer.
                    </p>
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                      Primary Email
                    </label>
                    <input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="care@bluefin.in" style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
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
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                      WhatsApp Number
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
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                      Instagram URL
                    </label>
                    <input type="url" value={contact.instagram_url} onChange={(e) => setContact({ ...contact, instagram_url: e.target.value })} placeholder="https://instagram.com/..." style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                      Facebook URL
                    </label>
                    <input type="url" value={contact.facebook_url} onChange={(e) => setContact({ ...contact, facebook_url: e.target.value })} placeholder="https://facebook.com/..." style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                      LinkedIn URL
                    </label>
                    <input type="url" value={contact.linkedin_url} onChange={(e) => setContact({ ...contact, linkedin_url: e.target.value })} placeholder="https://linkedin.com/company/..." style={inputStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                      YouTube URL
                    </label>
                    <input type="url" value={contact.youtube_url} onChange={(e) => setContact({ ...contact, youtube_url: e.target.value })} placeholder="https://youtube.com/@..." style={inputStyle} />
                  </div>

                  <div style={{ gridColumn: '1 / -1', marginTop: '0.5rem' }}>
                    <button type="submit" disabled={contactSaving} className="btn btn-navy-pill" style={{ padding: '0.9rem 2.25rem' }}>
                      {contactSaving ? 'Saving Contact Details...' : 'Save Contact Details'}
                    </button>
                  </div>
                </form>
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
