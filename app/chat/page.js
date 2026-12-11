import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '../../lib/supabase'

export default async function DaftarChat() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const uid = data?.claims?.sub
  if (!uid) redirect('/masuk')

  const { data: chats } = await supabase
    .from('conversations')
    .select('id, buyer_id, products(nama)')
    .order('created_at', { ascending: false })

  return (
    <>
      <div className="section-head">
        <div>
          <h1>Percakapan</h1>
          <p>Diskusi produk, ukuran, dan ketersediaan stok antara pembeli dan penjual.</p>
        </div>
        <Link href="/dashboard" className="btn secondary">Kembali ke Dashboard</Link>
      </div>

      {!chats?.length && (
        <div className="panel">
          <p style={{ margin: 0 }}>
            Belum ada percakapan. Klik tombol <strong>Chat</strong> pada salah satu produk untuk memulai diskusi.
          </p>
        </div>
      )}

      <ul>
        {chats?.map(c => (
          <li key={c.id} className="chat-list-item">
            <div>
              <strong style={{ color: 'var(--m)' }}>{c.products?.nama ?? 'Produk telah dihapus'}</strong>
              <div>
                <small>{c.buyer_id === uid ? 'Percakapan dengan penjual' : 'Percakapan dengan pembeli'}</small>
              </div>
            </div>
            <Link href={`/chat/${c.id}`} className="btn secondary">Buka Chat</Link>
          </li>
        ))}
      </ul>
    </>
  )
}
