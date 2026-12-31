import { getSupabaseClient } from './supabase';

export interface StudyItem {
  id: string;
  title: string;
  abstract: string;
  pdf_url: string;
  published_date?: string;
  created_at: string;
}

export interface QualityReportItem {
  id: string;
  name: string;
  abstract: string;
  pdf_url: string;
  batch_number?: string;
  created_at: string;
}

export interface ContactSettings {
  id: number;
  email: string;
  support_email: string;
  phone: string;
  whatsapp: string;
  address: string;
  instagram_url: string;
  facebook_url: string;
  twitter_url: string;
  linkedin_url: string;
  youtube_url: string;
  updated_at?: string;
}

export interface PharmacyItem {
  id: string;
  state: string;
  district: string;
  name: string;
  phone: string;
  stock: string;
  created_at: string;
}

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  id: 1,
  email: 'care@bluefin.in',
  support_email: 'support@bluefinwellness.com',
  phone: '',
  whatsapp: '',
  address: '',
  instagram_url: '',
  facebook_url: '',
  twitter_url: '',
  linkedin_url: '',
  youtube_url: '',
};

export async function fetchStudies(): Promise<StudyItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('studies')
    .select('*')
    .order('created_at', { ascending: false });
  if (error || !data) return [];
  return data as StudyItem[];
}

export async function fetchQualityReports(): Promise<QualityReportItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('quality_reports')
    .select('*')
    .order('created_at', { ascending: false });
  if (error || !data) return [];
  return data as QualityReportItem[];
}

export async function fetchContactSettings(): Promise<ContactSettings> {
  const supabase = getSupabaseClient();
  if (!supabase) return DEFAULT_CONTACT_SETTINGS;
  const { data, error } = await supabase
    .from('contact_settings')
    .select('*')
    .eq('id', 1)
    .maybeSingle();
  if (error || !data) return DEFAULT_CONTACT_SETTINGS;
  return { ...DEFAULT_CONTACT_SETTINGS, ...data } as ContactSettings;
}

export async function fetchPharmacies(): Promise<PharmacyItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('pharmacies')
    .select('*')
    .order('state', { ascending: true })
    .order('district', { ascending: true })
    .order('name', { ascending: true });
  if (error || !data) return [];
  return data as PharmacyItem[];
}

export async function uploadCmsPdf(file: File, folder: 'studies' | 'reports'): Promise<string> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `${folder}/${Date.now()}_${safeName}`;
  const { error: uploadError } = await supabase.storage
    .from('cms-documents')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || 'application/pdf',
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage.from('cms-documents').getPublicUrl(filePath);
  return data.publicUrl;
}
