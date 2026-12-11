import Link from 'next/link'
import { masuk } from '../actions'

export default async function Masuk({ searchParams }) {
  const { pesan } = await searchParams
  return <div className="auth">
    <h1>Masuk</h1>
    {pesan && <p role="alert">{pesan}</p>}
    <form action={masuk}>
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Kata sandi" required />
      <button>Masuk</button>
    </form>
    <Link href="/daftar">Belum punya akun? Daftar</Link>
  </div>
}
