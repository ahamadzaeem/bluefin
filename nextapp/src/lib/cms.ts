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

export interface ReviewItem {
  id: string;
  reviewer_name: string;
  location: string;
  product_variant: string;
  rating: number;
  comment: string;
  is_approved: boolean;
  created_at: string;
}

export const DUMMY_REVIEWS: ReviewItem[] = [
  {
    id: 'dummy-1',
    reviewer_name: 'Arjun Menon',
    location: 'Kochi, Kerala',
    product_variant: '1000 mg',
    rating: 5,
    comment: 'Zero fishy burps even when taken before morning coffee. Noticeably better focus and energy throughout my workday.',
    is_approved: true,
    created_at: '2026-12-01T00:00:00Z',
  },
  {
    id: 'dummy-2',
    reviewer_name: 'Dr. Lakshmi Nair',
    location: 'Thiruvananthapuram, Kerala',
    product_variant: '1000 mg',
    rating: 5,
    comment: 'Clean rTG-grade formulation with clear EPA 180 mg and DHA 120 mg values. I recommend BlueFin to patients who dislike standard fish oil.',
    is_approved: true,
    created_at: '2026-12-02T00:00:00Z',
  },
  {
    id: 'dummy-3',
    reviewer_name: 'Rohan Kulkarni',
    location: 'Pune, Maharashtra',
    product_variant: '500 mg',
    rating: 5,
    comment: 'Bought the 500 mg mini softgels for my parents. Easy to swallow, no gastric reflux, and arrives well-packed.',
    is_approved: true,
    created_at: '2026-12-03T00:00:00Z',
  },
  {
    id: 'dummy-4',
    reviewer_name: 'Meera Krishnan',
    location: 'Bengaluru, Karnataka',
    product_variant: '1000 mg',
    rating: 5,
    comment: 'Third-party heavy metal transparency gave me confidence to switch. Consistent daily results for joint comfort after workouts.',
    is_approved: true,
    created_at: '2026-12-04T00:00:00Z',
  },
  {
    id: 'dummy-5',
    reviewer_name: 'Siddharth Pillai',
    location: 'Kozhikode, Kerala',
    product_variant: '500 mg',
    rating: 5,
    comment: 'My teenage son takes the 500 mg mini softgels daily without any complaints about smell or aftertaste.',
    is_approved: true,
    created_at: '2026-12-05T00:00:00Z',
  },
];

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

export async function fetchReviews(): Promise<ReviewItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return DUMMY_REVIEWS;
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('is_approved', true)
    .order('created_at', { ascending: false });
  if (error || !data || data.length === 0) return DUMMY_REVIEWS;
  return data as ReviewItem[];
}

export async function fetchAllReviewsAdmin(): Promise<ReviewItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false });
  if (error || !data) return [];
  return data as ReviewItem[];
}

export async function submitReview(input: {
  reviewer_name: string;
  location: string;
  product_variant: string;
  rating: number;
  comment: string;
}): Promise<ReviewItem> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { data, error } = await supabase
    .from('reviews')
    .insert({
      reviewer_name: input.reviewer_name.trim(),
      location: input.location.trim(),
      product_variant: input.product_variant,
      rating: Math.max(1, Math.min(5, input.rating)),
      comment: input.comment.trim(),
      is_approved: true,
    })
    .select()
    .single();

  if (error || !data) {
    throw new Error(error?.message || 'Unable to submit review.');
  }
  return data as ReviewItem;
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
