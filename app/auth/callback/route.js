import { NextResponse } from 'next/server'
import { createClient } from '../../../lib/supabase'

export async function GET(request) {
  const code = new URL(request.url).searchParams.get('code')
  const supabase = await createClient()
  const ok = code && !(await supabase.auth.exchangeCodeForSession(code)).error
  return NextResponse.redirect(new URL(ok ? '/dashboard' : '/masuk', process.env.NEXT_PUBLIC_SITE_URL))
}
