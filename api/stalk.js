import { stalk } from '../lib/mlbb.mjs';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const { id, zone } = req.query;
  const roleId = Number(String(id || '').replace(/\D/g, ''));
  const zoneId = Number(String(zone || '').replace(/\D/g, ''));

  if (!roleId || !zoneId) {
    return res.status(400).json({ error: 'Isi Role ID dan Zone ID.' });
  }

  try {
    const result = await stalk({ roleId, zoneId }, { timeout: 20000, roleDelay: 700 });

    // Jika profile.name kosong, kirim seluruh objek mentah sebagai pesan error agar terbaca di layar
    if (!result?.profile?.name) {
      return res.status(404).json({
        error: 'DEBUG MOONTON:\n' + JSON.stringify(result, null, 2)
      });
    }

    delete result.history;
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({
      error: `EXCEPTION (${process.version}): ${err.message}\n${err.stack || ''}`
    });
  }
}
