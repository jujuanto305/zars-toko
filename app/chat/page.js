import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '../../lib/supabase'

export default async function DaftarChat() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const uid = data?.claims?.sub
  if (!uid) redirect('/masuk')
  const { data: chats } = await supabase.from('conversations')
    .select('id, buyer_id, products(nama)').order('created_at', { ascending: false })
  return <>
    <h1>Chat</h1>
    <Link href="/dashboard">Kembali ke dashboard</Link>
    {!chats?.length && <p>Belum ada percakapan.</p>}
    <ul>{chats?.map(c => <li key={c.id}>
      <Link href={`/chat/${c.id}`}>{c.products?.nama ?? 'Produk dihapus'}</Link>{' '}
      <small>({c.buyer_id === uid ? 'dengan penjual' : 'dengan pembeli'})</small>
    </li>)}</ul>
  </>
}
