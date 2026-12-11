import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '../../lib/supabase'
import { tambahProduk, hapusProduk } from '../actions'
import { beli } from '../pesanan/actions'
import { mulaiChat } from '../chat/actions'
import SellerProductForm from '../../components/SellerProductForm'
import ConfirmButton from '../../components/ConfirmButton'

const FILTER_TABS = [
  { key: 'semua', label: 'Semua' },
  { key: 'tersedia', label: 'Tersedia' },
  { key: 'habis', label: 'Sudah Laku / Habis' },
]

export default async function Dashboard({ searchParams }) {
  const { pesan, filter } = await searchParams
  const aktifFilter = FILTER_TABS.some(t => t.key === filter) ? filter : 'semua'

  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const id = data?.claims?.sub
  if (!id) redirect('/masuk')

  const { data: profil } = await supabase.from('profiles').select('nama, peran').eq('id', id).single()
  const penjual = profil?.peran === 'penjual'

  let query = supabase.from('products').select().order('created_at', { ascending: false })
  if (penjual) query = query.eq('seller_id', id)
  const { data: allProduk } = await query

  const produk =
    penjual && aktifFilter === 'tersedia'
      ? allProduk?.filter(p => p.stok > 0)
      : penjual && aktifFilter === 'habis'
        ? allProduk?.filter(p => p.stok === 0)
        : allProduk

  const totalProduk = allProduk?.length ?? 0
  const totalTersedia = allProduk?.filter(p => p.stok > 0).length ?? 0
  const totalHabis = allProduk?.filter(p => p.stok === 0).length ?? 0

  const urlFoto = f => (f ? supabase.storage.from('produk').getPublicUrl(f).data.publicUrl : null)
  const kirim = (aksi, pid, teks, kelas) => (
    <form action={aksi}>
      <input type="hidden" name="id" value={pid} />
      <button type="submit" className={kelas}>{teks}</button>
    </form>
  )

  return (
    <>
      <section className="dash-head">
        <div>
          <span className="eyebrow">{penjual ? 'Dashboard Penjual' : 'Akun Pembeli'}</span>
          <h1>Halo, {profil?.nama}</h1>
          <p style={{ color: 'var(--s)', margin: 0 }}>
            {penjual
              ? 'Pantau stok koleksi Anda, tambahkan produk baru, atau hapus barang yang sudah laku.'
              : 'Jelajahi koleksi ZAR’S, pantau pesanan, atau lanjutkan percakapan dengan penjual.'}
          </p>
        </div>

        <div className="hero-actions">
          <Link href="/pesanan" className="btn secondary">Pesanan</Link>
          <Link href="/chat" className="btn secondary">Chat</Link>
        </div>
      </section>

      {pesan && <p role="alert">{pesan}</p>}

      {penjual && (
        <>
          <section className="stats-grid" aria-label="Ringkasan Produk">
            <div className="stat-card">
              <small>Total Produk</small>
              <strong>{totalProduk}</strong>
            </div>
            <div className="stat-card">
              <small>Stok Tersedia</small>
              <strong>{totalTersedia}</strong>
            </div>
            <div className="stat-card">
              <small>Sudah Laku / Habis</small>
              <strong>{totalHabis}</strong>
            </div>
          </section>

          <SellerProductForm action={tambahProduk} defaultOpen={totalProduk === 0} />

          <div className="section-head" style={{ marginTop: '28px' }}>
            <h2>Produk Saya</h2>
            <nav className="order-tabs" style={{ margin: 0 }} aria-label="Filter produk penjual">
              {FILTER_TABS.map(t => {
                const count =
                  t.key === 'semua' ? totalProduk : t.key === 'tersedia' ? totalTersedia : totalHabis
                return (
                  <Link
                    key={t.key}
                    href={t.key === 'semua' ? '/dashboard' : `/dashboard?filter=${t.key}`}
                    className={`order-tab ${aktifFilter === t.key ? 'aktif' : ''}`}
                  >
                    {t.label} ({count})
                  </Link>
                )
              })}
            </nav>
          </div>
        </>
      )}

      {!penjual && <h2 style={{ marginTop: '12px' }}>Koleksi ZAR’S</h2>}

      {!produk?.length && (
        <div className="panel">
          <p style={{ margin: 0 }}>
            {penjual && aktifFilter === 'habis'
              ? 'Belum ada produk yang habis atau sudah laku.'
              : 'Belum ada produk.'}
          </p>
        </div>
      )}

      <ul className="grid">
        {produk?.map(p => {
          const f = urlFoto(p.foto)
          return (
            <li key={p.id} className="kartu">
              <Link href={`/produk/${p.id}`} className="kartu-link" aria-label={`Lihat detail ${p.nama}`}>
                <div className="foto-box">
                  {f ? (
                    <img className="foto" src={f} alt={p.nama} loading="lazy" />
                  ) : (
                    <div className="foto" aria-hidden="true">{p.nama.slice(0, 1).toUpperCase()}</div>
                  )}
                  <span className={`stok-pill ${p.stok > 0 ? 'ready' : 'sold'}`}>
                    {p.stok > 0 ? `Stok ${p.stok}` : 'Sudah Laku'}
                  </span>
                </div>
              </Link>

              <div className="isi">
                <h3>
                  <Link href={`/produk/${p.id}`} className="kartu-judul">{p.nama}</Link>
                </h3>
                <span className="harga">Rp{p.harga.toLocaleString('id-ID')}</span>
                <small>{p.stok > 0 ? `Tersedia ${p.stok} pcs` : 'Stok habis (siap dihapus)'}</small>

                {penjual ? (
                  <div className="aksi aksi-single">
                    <form action={hapusProduk}>
                      <input type="hidden" name="id" value={p.id} />
                      <ConfirmButton
                        className="danger-outline"
                        message={`Hapus produk "${p.nama}" dari toko? Riwayat pesanan yang sudah masuk tetap aman tersimpan.`}
                      >
                        Hapus Produk
                      </ConfirmButton>
                    </form>
                  </div>
                ) : (
                  <div className="aksi">
                    {p.stok > 0 && kirim(beli, p.id, 'Beli')}
                    {kirim(mulaiChat, p.id, 'Chat', 'secondary')}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
