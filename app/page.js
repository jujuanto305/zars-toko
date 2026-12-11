import Link from 'next/link'
import { createClient } from '../lib/supabase'
import { beli } from './pesanan/actions'
import { mulaiChat } from './chat/actions'
import CatalogGrid from '../components/CatalogGrid'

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

  const items = (produk ?? []).map(p => ({
    id: p.id,
    nama: p.nama,
    harga: p.harga,
    stok: p.stok,
    fotoUrl: urlFoto(p.foto),
  }))

  const featured = items.find(p => p.stok > 0 && p.fotoUrl) || items.find(p => p.fotoUrl) || items[0]
  const promptDaftar =
    '/daftar?pesan=' +
    encodeURIComponent('Daftar atau masuk terlebih dahulu untuk melanjutkan pembelian dan chat dengan penjual.')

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
            <Link href="/services" className="btn secondary">Lihat Layanan</Link>
          </div>

          <div className="hero-stats">
            <div>
              <strong>{items.length}</strong>
              <span>Koleksi</span>
            </div>
            <div>
              <strong>{items.filter(i => i.stok > 0).length}</strong>
              <span>Siap Kirim</span>
            </div>
            <div>
              <strong>Chat</strong>
              <span>Langsung Penjual</span>
            </div>
          </div>
        </div>

        {featured ? (
          <Link href={`/produk/${featured.id}`} className="hero-featured" aria-label={`Lihat produk unggulan ${featured.nama}`}>
            <div className="hero-featured-media">
              {featured.fotoUrl ? (
                <img src={featured.fotoUrl} alt={featured.nama} />
              ) : (
                <div className="foto" aria-hidden="true">{featured.nama.slice(0, 1).toUpperCase()}</div>
              )}
              <span className="stok-pill ready">Pilihan ZAR’S</span>
            </div>
            <div className="hero-featured-body">
              <div>
                <small>Sorotan Koleksi</small>
                <strong>{featured.nama}</strong>
              </div>
              <span className="harga">Rp{featured.harga.toLocaleString('id-ID')}</span>
            </div>
          </Link>
        ) : (
          <div className="hero-visual">
            <img src="/logo.png" alt="Logo ZAR’S" />
            <p className="hero-quote">“Sederhana dalam potongan, hangat dalam warna, nyaman di setiap langkah.”</p>
            <small>Koleksi siap pakai &bull; Konsultasi langsung dengan penjual</small>
          </div>
        )}
      </section>

      <section className="pillars" aria-label="Keunggulan ZAR’S">
        <div className="pillar">
          <h3>Material Nyaman</h3>
          <p>Siluet rapi dengan bahan pilihan yang ringan dan mudah dipadupadankan sepanjang hari.</p>
        </div>
        <div className="pillar">
          <h3>Akses Terbuka</h3>
          <p>Telusuri seluruh katalog, detail ukuran, harga, dan stok secara bebas tanpa perlu login.</p>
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
            <p>Pilih busana favorit Anda atau cari model yang sesuai dengan gaya harian.</p>
          </div>
          {!uid && <Link href="/daftar">Sudah siap belanja? Daftar akun</Link>}
          {penjual && <Link href="/dashboard">Kelola produk di Dashboard</Link>}
        </div>

        <CatalogGrid
          items={items}
          uid={uid}
          penjual={penjual}
          promptDaftar={promptDaftar}
          beliAction={beli}
          chatAction={mulaiChat}
        />
      </section>

      <section className="editorial-cta" aria-label="Tentang dan Konsultasi ZAR’S">
        <div>
          <span className="eyebrow">Filosofi &amp; Layanan</span>
          <h2>Butuh Saran Ukuran atau Pesanan Khusus?</h2>
          <p style={{ color: 'var(--s)', maxWidth: '56ch', margin: 0 }}>
            Kenali cerita di balik potongan modern minimalis ZAR’S atau konsultasikan kebutuhan
            busana Anda bersama tim kami.
          </p>
        </div>
        <div className="hero-actions">
          <Link href="/tentang" className="btn secondary">Tentang Kami</Link>
          <Link href="/kontak" className="btn">Hubungi Kami</Link>
        </div>
      </section>
    </>
  )
}
