'use client'
import { useState } from 'react'

export default function SellerProductForm({ action, defaultOpen = false }) {
  const [buka, setBuka] = useState(defaultOpen)
  const [namaFile, setNamaFile] = useState('')

  return (
    <section className="seller-add">
      <div className="seller-add-bar">
        <div>
          <h2 style={{ marginBottom: '2px' }}>Kelola Etalase</h2>
          <small>Tambahkan koleksi baru atau hapus produk yang sudah laku terjual.</small>
        </div>
        <button
          type="button"
          className={buka ? 'secondary' : undefined}
          onClick={() => setBuka(v => !v)}
          aria-expanded={buka}
        >
          {buka ? 'Tutup Form' : '+ Tambah Produk'}
        </button>
      </div>

      {buka && (
        <div className="panel" style={{ marginTop: '14px' }}>
          <h3 style={{ marginBottom: '12px' }}>Tambah Produk Baru</h3>
          <form action={action} className="seller-form-grid">
            <div className="field field-full">
              <label htmlFor="produk-nama">Nama produk</label>
              <input id="produk-nama" name="nama" placeholder="Contoh: Tunik Linen Maroon" required />
            </div>

            <div className="field">
              <label htmlFor="produk-harga">Harga (Rp)</label>
              <input id="produk-harga" name="harga" type="number" min="1" placeholder="249000" required />
            </div>

            <div className="field">
              <label htmlFor="produk-stok">Stok awal</label>
              <input id="produk-stok" name="stok" type="number" min="0" placeholder="10" required />
            </div>

            <div className="field field-full">
              <label htmlFor="produk-foto">Foto produk (JPG, PNG, atau WebP, maks. 2 MB)</label>
              <input
                id="produk-foto"
                name="foto"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={e => setNamaFile(e.target.files?.[0]?.name || '')}
              />
              {namaFile && <small>File dipilih: {namaFile}</small>}
            </div>

            <div className="field-full" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button type="submit">Simpan Produk</button>
              <button type="button" className="secondary" onClick={() => setBuka(false)}>
                Batal
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}
