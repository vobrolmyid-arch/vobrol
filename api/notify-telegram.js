module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
   if (req.method === 'GET' && req.query.tes) { req.body = { nama: 'Tes Bot', warung: 'Warung Tes', wa: '-', paket: 'Lancar' }; }
  else if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  const teks =
    '🔔 Pendaftaran Trial Vobrol\n' +
    'Nama: ' + (d.nama || '-') + '\n' +
    'Warung: ' + (d.warung || '-') + '\n' +
    'WA: ' + (d.wa || '-') + '\n' +
    'Paket: ' + (d.paket || '-');
  const r = await fetch(
    'https://api.telegram.org/bot' + process.env.TELEGRAM_BOT_TOKEN + '/sendMessage',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text: teks })
    }
  );
  const hasil = await r.json();
  return res.status(200).json({ ok: hasil.ok, alasan: hasil.description || '' });
};
