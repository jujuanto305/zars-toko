import Link from 'next/link'

export const metadata = {
  title: 'Layanan — ZAR’S Fashion',
  description: 'Layanan ready-to-wear, konsultasi gaya & ukuran, serta pemesanan khusus dari ZAR’S Fashion.',
}

export default function Services() {
  return (
    <>
      <section className="story-banner">
        <span className="eyebrow">Layanan ZAR’S</span>
        <h1>Pengalaman Berbelanja yang Personal dan Mudah.</h1>
        <p>
          Selain menyediakan koleksi siap pakai, ZAR’S membantu Anda menemukan potongan, ukuran,
          dan padu padan yang tepat untuk kebutuhan harian maupun acara khusus.
        </p>
      </section>

      <section className="service-grid" aria-label="Daftar Layanan">
        <div className="panel">
          <span className="eyebrow">01 &bull; Koleksi Siap Pakai</span>
          <h2>Ready-to-Wear Harian</h2>
          <p style={{ color: 'var(--s)' }}>
            Busana modern minimalis bernuansa natural dan maroon yang siap kirim dengan stok
            terpantau secara langsung di katalog.
          </p>
        </div>

        <div className="panel">
          <span className="eyebrow">02 &bull; Konsultasi Penjual</span>
          <h2>Panduan Ukuran &amp; Bahan</h2>
          <p style={{ color: 'var(--s)' }}>
            Masih ragu memilih ukuran S–XL atau karakter kain? Gunakan fitur Chat pada tiap produk
            untuk berdiskusi langsung dengan penjual sebelum memesan.
          </p>
        </div>

        <div className="panel">
          <span className="eyebrow">03 &bull; Pesanan Khusus</span>
          <h2>Seragam &amp; Acara Keluarga</h2>
          <p style={{ color: 'var(--s)' }}>
            Butuh pemesanan dalam jumlah lebih dari satu untuk tim kerja atau acara keluarga?
            Sampaikan kebutuhan Anda lewat halaman Kontak.
          </p>
        </div>
      </section>

      <section className="panel" aria-labelledby="alur-pesan">
        <h2 id="alur-pesan">Alur Pemesanan di ZAR’S</h2>
        <div className="stepper">
          <div className="step-card">
            <strong>1. Jelajahi Koleksi</strong>
            <p>Lihat detail produk, harga, dan stok di halaman utama tanpa perlu login.</p>
          </div>
          <div className="step-card">
            <strong>2. Daftar / Masuk</strong>
            <p>Buat akun pembeli singkat hanya saat Anda siap memesan atau chat penjual.</p>
          </div>
          <div className="step-card">
            <strong>3. Transfer Pembayaran</strong>
            <p>Lakukan transfer sesuai instruksi rekening yang muncul pada halaman Pesanan.</p>
          </div>
          <div className="step-card">
            <strong>4. Konfirmasi &amp; Bukti</strong>
            <p>Penjual memverifikasi pembayaran dan sistem mengirimkan bukti resmi ke email Anda.</p>
          </div>
        </div>

        <div className="hero-actions" style={{ marginTop: '20px' }}>
          <Link href="/#koleksi" className="btn">Mulai Belanja</Link>
          <Link href="/kontak" className="btn secondary">Ajukan Pertanyaan</Link>
        </div>
      </section>
    </>
  )
}
