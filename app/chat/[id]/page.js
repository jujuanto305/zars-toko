import Link from 'next/link'
import { redirect, notFound } from 'next/navigation'
import { createClient } from '../../../lib/supabase'
import { kirimPesan } from '../actions'
import Segarkan from '../Segarkan'

export default async function Chat({ params }) {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const uid = data?.claims?.sub
  if (!uid) redirect('/masuk')
  const { data: chat } = await supabase.from('conversations').select('id, products(nama)').eq('id', id).maybeSingle()
  if (!chat) notFound()
  const { data: pesan } = await supabase.from('messages').select().eq('conversation_id', id).order('created_at')
  return <>
    <Segarkan />
    <h1>{chat.products?.nama ?? 'Chat'}</h1>
    <Link href="/chat">Semua chat</Link>
    {pesan?.map(m => <p key={m.id} style={{ textAlign: m.sender_id === uid ? 'right' : 'left' }}>
      <span style={{ background: m.sender_id === uid ? '#ead9d6' : '#fff', padding: '6px 10px', borderRadius: 8, display: 'inline-block' }}>{m.isi}</span>
    </p>)}
    <form action={kirimPesan}>
      <input type="hidden" name="id" value={chat.id} />
      <input name="isi" placeholder="Tulis pesan" maxLength={1000} required autoComplete="off" />
      <button>Kirim</button>
    </form>
  </>
}
