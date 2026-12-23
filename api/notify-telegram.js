export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = req.body || {};
  let text;
  if (b.type === 'kemitraan') {
    text = `🤝 PENGAJUAN KEMITRAAN\nPerusahaan: ${b.perusahaan || '-'}\nEmail: ${b.email || '-'}\nAlamat: ${b.alamat || '-'}\nNIB: ${b.nib || '-'}\nSK Kemenkum: ${b.skKemenkum || '-'}\nPIC/Owner: ${b.wa || '-'}\nMaksud & Tujuan: ${b.maksudTujuan || '-'}`;
  } else if (b.type === 'sales') {
    text = `🧑‍💼 DAFTAR SALES\nNama: ${b.nama || '-'}\nKota: ${b.kota || '-'}\nWA: ${b.wa || '-'}`;
  } else {
    text = `🔔 PENDAFTAR TRIAL BARU\nNama: ${b.nama || '-'}\nWarung: ${b.warung || '-'}\nWA: ${b.wa || '-'}\nPaket: ${b.paket || '-'}`;
  }
  const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text })
  });
  const hasil = await r.json();
  return res.status(200).json({ ok: hasil.ok, alasan: hasil.description || '' });
}
