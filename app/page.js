import Link from 'next/link'
import { createClient } from '../lib/supabase'
import { beli } from './pesanan/actions'
import { mulaiChat } from './chat/actions'

export default async function Home({ searchParams }) {
  const { pesan } = await searchParams
  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getClaims()
  const uid = auth?.claims?.sub

  let penjual = false
  if (uid) {
    const { data: profil } = await supabase.from('profiles').select('peran').eq('id', uid).single()
    penjual = profil?.peran === 'penjual'
  }

  const { data: produk } = await supabase.from('products').select().order('created_at', { ascending: false })
  const urlFoto = f => (f ? supabase.storage.from('produk').getPublicUrl(f).data.publicUrl : null)
  const kirim = (aksi, pid, teks, kelas) => (
    <form action={aksi}>
      <input type="hidden" name="id" value={pid} />
      <button type="submit" className={kelas}>{teks}</button>
    </form>
  )
  const promptDaftar = '/daftar?pesan=' + encodeURIComponent('Daftar atau masuk terlebih dahulu untuk melanjutkan pembelian dan chat dengan penjual.')

  return (
    <>
      {pesan && <p role="alert">{pesan}</p>}

      <section className="hero" aria-labelledby="hero-judul">
        <div>
          <span className="eyebrow">ZAR’S Fashion — Modern Minimalis &amp; Natural</span>
          <h1 id="hero-judul">Busana Harian yang Tenang, Rapi, dan Berkarakter.</h1>
          <p className="hero-lead">
            ZAR’S menghadirkan koleksi fashion bernuansa maroon dan warna alam yang nyaman dipakai
            dari aktivitas kerja hingga acara santai untuk usia 20–40 tahun.
          </p>
          <div className="hero-actions">
            <a href="#koleksi" className="btn">Jelajahi Koleksi</a>
            <Link href="/tentang" className="btn secondary">Tentang ZAR’S</Link>
          </div>
        </div>

        <div className="hero-visual">
          <img src="/logo.png" alt="Logo ZAR’S" />
          <p className="hero-quote">“Sederhana dalam potongan, hangat dalam warna, nyaman di setiap langkah.”</p>
          <small>Koleksi siap pakai &bull; Konsultasi langsung dengan penjual</small>
        </div>
      </section>

      <section className="pillars" aria-label="Keunggulan ZAR’S">
        <div className="pillar">
          <h3>Material Nyaman</h3>
          <p>Siluet rapi dengan bahan pilihan yang ringan dan mudah dipadupadankan sepanjang hari.</p>
        </div>
        <div className="pillar">
          <h3>Lihat Bebas Tanpa Login</h3>
          <p>Telusuri seluruh katalog, harga, dan stok secara terbuka. Daftar hanya saat siap memesan.</p>
        </div>
        <div className="pillar">
          <h3>Chat Langsung Penjual</h3>
          <p>Tanyakan detail ukuran, warna, maupun ketersediaan stok sebelum melakukan transaksi.</p>
        </div>
      </section>

      <section id="koleksi" aria-labelledby="judul-koleksi">
        <div className="section-head">
          <div>
            <h2 id="judul-koleksi">Koleksi ZAR’S</h2>
            <p>Pilih busana favorit Anda dan lakukan pemesanan dengan mudah.</p>
          </div>
          {!uid && <Link href="/daftar">Sudah siap belanja? Daftar akun</Link>}
          {penjual && <Link href="/dashboard">Kelola produk di Dashboard</Link>}
        </div>

        {!produk?.length && (
          <div className="panel">
            <p style={{ margin: 0 }}>Koleksi produk sedang diperbarui. Silakan hubungi kami lewat halaman <Link href="/kontak">Kontak</Link>.</p>
          </div>
        )}

        <ul className="grid">
          {produk?.map(p => {
            const f = urlFoto(p.foto)
            return (
              <li key={p.id} className="kartu">
                <Link href={`/produk/${p.id}`} className="kartu-link" aria-label={`Lihat detail ${p.nama}`}>
                  {f ? (
                    <img className="foto" src={f} alt={p.nama} loading="lazy" />
                  ) : (
                    <div className="foto" aria-hidden="true">{p.nama.slice(0, 1).toUpperCase()}</div>
                  )}
                </Link>
                <div className="isi">
                  <h3>
                    <Link href={`/produk/${p.id}`} className="kartu-judul">{p.nama}</Link>
                  </h3>
                  <span className="harga">Rp{p.harga.toLocaleString('id-ID')}</span>
                  <small>{p.stok > 0 ? `Stok tersedia: ${p.stok}` : 'Stok habis'}</small>

                  {!penjual && (
                    <div className="aksi">
                      {p.stok > 0 && (
                        uid
                          ? kirim(beli, p.id, 'Beli', undefined)
                          : <Link href={promptDaftar} className="btn">Beli</Link>
                      )}
                      {uid
                        ? kirim(mulaiChat, p.id, 'Chat', 'secondary')
                        : <Link href={promptDaftar} className="btn secondary">Chat</Link>}
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
