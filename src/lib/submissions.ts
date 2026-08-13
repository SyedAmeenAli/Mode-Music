'use server';

import { MixSubmissionInput, SubmissionResult } from '../types/submissions';
import { createClient } from './supabase/server';
import { env, isSupabaseConfigured } from '../config/env';

export async function submitMixSubmission(data: MixSubmissionInput): Promise<SubmissionResult> {
  // Basic validation
  if (!data.name || !data.email || !data.mixUrl || !data.city || data.genreIds.length === 0) {
    return { success: false, error: 'MISSING REQUIRED FIELDS.' };
  }

  if (!isSupabaseConfigured) {
    // Fallback to simulation
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Mock Submission Received:', data);
    return {
      success: true,
      submissionId: `sub-${Math.random().toString(36).substring(2, 9)}`
    };
  }

  const supabase = await createClient();
  
  // Optional: Link to user if they are logged in
  const { data: { session } } = await supabase.auth.getSession();

  const { data: insertData, error } = await supabase
    .from('mix_submissions')
    .insert({
      user_id: session?.user.id || null,
      name: data.name,
      email: data.email,
      dj_name: data.artistName,
      city: data.city,
      mix_url: data.mixUrl,
      genres: data.genreIds,
      instagram: data.instagram,
      soundcloud: data.soundcloud,
      intro: 'No intro provided in form',
      status: 'submitted'
    })
    .select()
    .single();

  if (error) {
    console.error('Submission Error:', error);
    return { success: false, error: 'DATABASE ERROR.' };
  }

  return {
    success: true,
    submissionId: insertData.id
  };
}
