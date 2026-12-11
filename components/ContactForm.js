'use client'
import { useState } from 'react'

export default function ContactForm() {
  const [terkirim, setTerkirim] = useState(false)
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [topik, setTopik] = useState('Tanya Produk')
  const [pesan, setPesan] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setTerkirim(true)
    setNama('')
    setEmail('')
    setPesan('')
  }

  return (
    <div className="panel">
      <h2>Kirim Pesan</h2>
      <p style={{ color: 'var(--s)' }}>
        Isi formulir di bawah ini untuk pertanyaan produk, konsultasi gaya, atau kerja sama.
      </p>

      {terkirim && (
        <p role="alert">
          Terima kasih, pesan Anda telah dicatat. Tim ZAR’S akan menghubungi Anda kembali melalui email pada jam operasional.
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="kontak-nama">Nama lengkap</label>
          <input
            id="kontak-nama"
            value={nama}
            onChange={e => setNama(e.target.value)}
            placeholder="Nama Anda"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="kontak-email">Email</label>
          <input
            id="kontak-email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="nama@email.com"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="kontak-topik">Topik</label>
          <select id="kontak-topik" value={topik} onChange={e => setTopik(e.target.value)}>
            <option value="Tanya Produk">Tanya Produk &amp; Ukuran</option>
            <option value="Status Pesanan">Status Pesanan</option>
            <option value="Kerja Sama">Kerja Sama &amp; Pemesanan Khusus</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="kontak-pesan">Pesan</label>
          <textarea
            id="kontak-pesan"
            value={pesan}
            onChange={e => setPesan(e.target.value)}
            placeholder="Tuliskan pertanyaan atau kebutuhan fashion Anda..."
            required
          />
        </div>

        <button type="submit">Kirim Pesan</button>
      </form>
    </div>
  )
}
