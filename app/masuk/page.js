import Link from 'next/link'
import { masuk } from '../actions'

export default async function Masuk({ searchParams }) {
  const { pesan } = await searchParams
  return (
    <div className="auth">
      <h1>Masuk</h1>
      <p style={{ color: 'var(--s)', marginBottom: '16px' }}>Masuk ke akun ZAR’S Anda untuk memesan atau memantau transaksi.</p>
      {pesan && <p role="alert">{pesan}</p>}
      <form action={masuk}>
        <div className="field">
          <label htmlFor="masuk-email">Email</label>
          <input id="masuk-email" name="email" type="email" placeholder="nama@email.com" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="masuk-password">Kata sandi</label>
          <input id="masuk-password" name="password" type="password" placeholder="Masukkan kata sandi" required autoComplete="current-password" />
        </div>
        <button type="submit">Masuk</button>
      </form>
      <p style={{ marginTop: '14px', marginBottom: 0 }}>
        Belum punya akun? <Link href="/daftar">Daftar sekarang</Link>
      </p>
    </div>
  )
}
