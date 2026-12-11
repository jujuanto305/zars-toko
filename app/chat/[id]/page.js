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

  const { data: chat } = await supabase
    .from('conversations')
    .select('id, products(nama)')
    .eq('id', id)
    .maybeSingle()
  if (!chat) notFound()

  const { data: pesan } = await supabase
    .from('messages')
    .select()
    .eq('conversation_id', id)
    .order('created_at')

  return (
    <>
      <Segarkan />
      <div className="section-head">
        <div>
          <span className="eyebrow">Chat Produk</span>
          <h1>{chat.products?.nama ?? 'Produk telah dihapus'}</h1>
        </div>
        <Link href="/chat" className="btn secondary">Semua Chat</Link>
      </div>

      <section className="chat-box" aria-label="Ruang percakapan">
        {!pesan?.length && (
          <p style={{ color: 'var(--s)', margin: 0 }}>
            Belum ada pesan. Mulailah bertanya tentang ukuran, warna, atau stok produk ini.
          </p>
        )}

        <div className="chat-messages">
          {pesan?.map(m => (
            <div key={m.id} className={`chat-row ${m.sender_id === uid ? 'saya' : 'lawan'}`}>
              <span className="chat-bubble">{m.isi}</span>
            </div>
          ))}
        </div>

        <form action={kirimPesan} className="chat-form">
          <input type="hidden" name="id" value={chat.id} />
          <label htmlFor="pesan-isi" className="sr-only">Tulis pesan</label>
          <input
            id="pesan-isi"
            name="isi"
            placeholder="Tulis pesan Anda..."
            maxLength={1000}
            required
            autoComplete="off"
          />
          <button type="submit">Kirim</button>
        </form>
      </section>
    </>
  )
}
