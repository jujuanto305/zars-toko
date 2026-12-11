import Link from 'next/link'

export const metadata = {
  title: 'Tentang Kami — ZAR’S Fashion',
  description: 'Mengenal filosofi brand ZAR’S Fashion yang modern minimalis, natural, dan nyaman untuk keseharian.',
}

export default function Tentang() {
  return (
    <>
      <section className="story-banner">
        <span className="eyebrow">Tentang ZAR’S</span>
        <h1>Kesederhanaan yang Dirancang untuk Keseharian Anda.</h1>
        <p>
          ZAR’S hadir untuk menjawab kebutuhan busana usia 20–40 tahun dari berbagai profesi yang
          menginginkan tampilan rapi, modern minimalis, bernuansa natural, dan tetap nyaman dikenakan
          sepanjang hari.
        </p>
      </section>

      <section className="pillars" aria-label="Filosofi Brand">
        <div className="pillar">
          <h3>Estetika Maroon &amp; Natural</h3>
          <p>
            Warna khas maroon ZAR’S dipadukan dengan palet hangat agar mudah dipadupadankan untuk
            kerja, pertemuan santai, hingga acara keluarga.
          </p>
        </div>
        <div className="pillar">
          <h3>Potongan Timeless</h3>
          <p>
            Kami mengutamakan siluet bersih dan fungsional yang tidak cepat lekang oleh tren musiman.
          </p>
        </div>
        <div className="pillar">
          <h3>Transparan &amp; Personal</h3>
          <p>
            Pengunjung dapat melihat koleksi secara terbuka dan langsung berdiskusi dengan penjual
            mengenai ukuran maupun ketersediaan stok.
          </p>
        </div>
      </section>

      <section className="split">
        <div className="panel">
          <h2>Dari Desain ke Pemakaian Harian</h2>
          <p>
            Setiap produk di katalog ZAR’S dipilih dengan mempertimbangkan kenyamanan bahan,
            kerapian jahitan, dan fleksibilitas gaya. Baik untuk agenda formal di kantor maupun
            aktivitas akhir pekan, busana kami dirancang agar Anda tampil percaya diri tanpa usaha berlebih.
          </p>
          <div className="hero-actions" style={{ marginTop: '16px' }}>
            <Link href="/#koleksi" className="btn">Lihat Koleksi</Link>
            <Link href="/kontak" className="btn secondary">Hubungi Kami</Link>
          </div>
        </div>

        <div className="info-list">
          <div className="info-item">
            <strong>Untuk Siapa ZAR’S Dibuat</strong>
            <p>Dewasa muda hingga profesional (20–40 tahun) yang mengutamakan fungsi dan estetika bersih.</p>
          </div>
          <div className="info-item">
            <strong>Cara Pemesanan Mudah</strong>
            <p>Pilih produk di Homepage, lalu daftar atau masuk untuk langsung memesan atau chat penjual.</p>
          </div>
          <div className="info-item">
            <strong>Butuh Bantuan Ukuran?</strong>
            <p>Gunakan fitur Chat di produk atau kirim pertanyaan lewat halaman Kontak kami.</p>
          </div>
        </div>
      </section>
    </>
  )
}
