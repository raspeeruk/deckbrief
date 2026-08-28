import { createClient } from '@/lib/supabase/server'
import type { BoardUpdateDTO } from '@/types/board'

// ────── BOARD UPDATES ──────

export async function getBoardUpdate(id: string): Promise<BoardUpdateDTO | null> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('reports')
    .select('organizations,client_branding')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error || data?.client_branding?.kind !== 'boardbrief') return null

  return Array.isArray(data.organizations) ? data.organizations[0] as BoardUpdateDTO : null
}

export async function setBoardUpdate(update: BoardUpdateDTO, userId?: string): Promise<void> {
  if (!userId) throw new Error('Authentication required')

  const supabase = await createClient()
  const row = {
    id: update.id,
    user_id: userId,
    title: update.companyName,
    date: update.period,
    organizations: [update],
    client_branding: { kind: 'boardbrief', schema_version: 1 },
    updated_at: new Date().toISOString(),
  }

  const { error } = await supabase.from('reports').upsert(row)
  if (error) throw error
}

export async function getUserBoardUpdates(userId: string): Promise<BoardUpdateDTO[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('reports')
    .select('organizations,client_branding')
    .eq('user_id', userId)
    .contains('client_branding', { kind: 'boardbrief' })
    .order('updated_at', { ascending: false })

  if (error || !data) return []
  return data.flatMap(row => Array.isArray(row.organizations) && row.organizations[0]
    ? [row.organizations[0] as BoardUpdateDTO]
    : [])
}

export async function deleteBoardUpdate(id: string): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase.from('reports').delete().eq('id', id)
  if (error) throw error
}
