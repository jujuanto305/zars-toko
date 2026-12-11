const aman = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)

export async function kirimBukti(o) {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.EMAIL_PENGIRIM,
        to: o.email_pembeli,
        subject: `Bukti pembelian ZAR’S ZR-${o.id}`,
        html: `<h2 style="color:#410000">Bukti pembelian ZAR’S</h2>
          <p>Halo ${aman(o.nama_pembeli)}, pembayaran Anda sudah dikonfirmasi.</p>
          <p>Nomor: ZR-${o.id}<br>Produk: ${aman(o.nama_produk)}<br>
          Total: Rp${o.harga.toLocaleString('id-ID')}<br>
          Tanggal pesan: ${new Date(o.created_at).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })} WIB</p>`,
      }),
    })
    if (!res.ok) console.error('Resend:', res.status, await res.text())
    return res.ok
  } catch (e) {
    console.error('Resend:', e)
    return false
  }
}
