import { stalk } from '../lib/mlbb.mjs';

const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000;

let queue = Promise.resolve();
function enqueue(task) {
  const next = queue.then(() => task());
  queue = next.catch(() => {});
  return next;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method tidak diizinkan' });
  }

  const { id, zone } = req.query;
  const roleId = Number(String(id || '').replace(/\D/g, ''));
  const zoneId = Number(String(zone || '').replace(/\D/g, ''));

  if (!roleId || !zoneId) {
    return res.status(400).json({ error: 'Masukkan Role ID dan Zone ID yang valid.' });
  }

  const cacheKey = `${roleId}_${zoneId}`;
  const cached = cache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return res.status(200).json({ ...cached.data, cached: true });
  }

  try {
    const result = await enqueue(() =>
      stalk({ roleId, zoneId }, { timeout: 10000 })
    );

    if (!result?.profile?.name) {
      return res.status(404).json({
        error: 'Akun tidak ditemukan atau server Moonton sedang sibuk.',
        details: result?.errors || {}
      });
    }

    delete result.history;

    cache.set(cacheKey, { timestamp: Date.now(), data: result });
    return res.status(200).json({ ...result, cached: false });
  } catch (err) {
    return res.status(502).json({
      error: err.message || 'Gagal mengambil data dari server game.'
    });
  }
}
