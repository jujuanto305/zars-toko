import './globals.css'
import Link from 'next/link'
import { createClient } from '../lib/supabase'
import { keluar } from './actions'

export const metadata = { title: 'ZAR’S', description: 'Toko fashion ZAR’S' }

export default async function Layout({ children }) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  return <html lang="id"><body>
    <header className="top">
      <Link href="/dashboard" className="brand"><img src="/logo.png" alt="ZAR’S" /></Link>
      {data?.claims && <nav>
        <Link href="/dashboard">Produk</Link>
        <Link href="/chat">Chat</Link>
        <Link href="/pesanan">Pesanan</Link>
        <form action={keluar}><button className="plain">Keluar</button></form>
      </nav>}
    </header>
    <main>{children}</main>
  </body></html>
}
