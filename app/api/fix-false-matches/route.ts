import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

// one-off, removed right after use. Fixed id list and idempotent, so a stray call can't do more.
export const dynamic = 'force-dynamic'

const IDS = ['1868336456542072936', '2084275628732227672', '2089010527049535894', '2089353956786893225']

export async function GET(req: NextRequest) {
  const db = getSupabaseAdmin()
  const { data: rows, error } = await db.from('matched_tweets').select('*').in('tweet_id', IDS)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  if (req.nextUrl.searchParams.get('apply') !== '1') return NextResponse.json({ rows })

  const del = await db.from('matched_tweets').delete().in('tweet_id', IDS)
  if (del.error) return NextResponse.json({ error: del.error.message }, { status: 500 })

  const rest = await db.from('matched_tweets').select('id, count_number').order('count_number')
  if (rest.error) return NextResponse.json({ error: rest.error.message }, { status: 500 })
  // ascending, so each new number is already free
  for (const [i, t] of rest.data.entries()) {
    if (t.count_number === i + 1) continue
    const up = await db.from('matched_tweets').update({ count_number: i + 1 }).eq('id', t.id)
    if (up.error) return NextResponse.json({ error: up.error.message, at: t.id }, { status: 500 })
  }
  return NextResponse.json({ deleted: rows.length, total: rest.data.length })
}
