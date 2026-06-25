'use server'

import { auth } from '@clerk/nextjs/server'
import { revalidatePath } from 'next/cache'
import { supabaseAdmin } from '@/lib/supabase'

export interface SubmissionRow {
  chapter_id: string
  assignment_id: string
  responses: Record<string, string>
  submitted_at: string
}

export async function submitAssignment(
  chapterId: string,
  assignmentId: string,
  responses: Record<string, string>
): Promise<{ error?: string }> {
  const { userId } = await auth()
  if (!userId) return { error: 'Not authenticated' }

  const { error } = await supabaseAdmin
    .from('hug_assignment_responses')
    .upsert(
      {
        user_id: userId,
        chapter_id: chapterId,
        assignment_id: assignmentId,
        responses,
        submitted_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,chapter_id,assignment_id' }
    )

  if (error) return { error: error.message }

  revalidatePath(`/course/${chapterId}`)
  revalidatePath('/course')
  revalidatePath('/certificate')
  return {}
}

export async function getUserProgress(): Promise<SubmissionRow[]> {
  const { userId } = await auth()
  if (!userId) return []

  const { data, error } = await supabaseAdmin
    .from('hug_assignment_responses')
    .select('chapter_id, assignment_id, responses, submitted_at')
    .eq('user_id', userId)

  if (error || !data) return []
  return data as SubmissionRow[]
}

export async function getChapterSubmissions(chapterId: string): Promise<SubmissionRow[]> {
  const { userId } = await auth()
  if (!userId) return []

  const { data, error } = await supabaseAdmin
    .from('hug_assignment_responses')
    .select('chapter_id, assignment_id, responses, submitted_at')
    .eq('user_id', userId)
    .eq('chapter_id', chapterId)

  if (error || !data) return []
  return data as SubmissionRow[]
}
