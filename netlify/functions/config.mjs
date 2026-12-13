import { getStore } from '@netlify/blobs';

const DEFAULT_CONFIG = {
  tiktok: 'https://www.tiktok.com/@dinhhuudat.yqh',
  destination: 'https://example.com',
  waitSeconds: 8
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0'
    }
  });
}

export default async (request) => {
  const store = getStore('hdat-file-config');

  if (request.method === 'GET') {
    try {
      const saved = await store.get('public-config', { type: 'json' });
      return json({ ...DEFAULT_CONFIG, ...(saved || {}) });
    } catch {
      return json(DEFAULT_CONFIG);
    }
  }

  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const expected = process.env.ADMIN_PASSWORD;
  const supplied = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!expected || supplied !== expected) {
    return json({ error: 'Unauthorized' }, 401);
  }

  try {
    const body = await request.json();
    const validHttpUrl = (value) => {
      try {
        const url = new URL(value);
        return url.protocol === 'https:' || url.protocol === 'http:';
      } catch {
        return false;
      }
    };

    if (!validHttpUrl(body.destination)) return json({ error: 'Link đích không hợp lệ.' }, 400);
    if (!validHttpUrl(body.tiktok) || !new URL(body.tiktok).hostname.endsWith('tiktok.com')) {
      return json({ error: 'Link TikTok không hợp lệ.' }, 400);
    }
    if (!Number.isInteger(body.waitSeconds) || body.waitSeconds < 3 || body.waitSeconds > 120) {
      return json({ error: 'Thời gian chờ phải từ 3 đến 120 giây.' }, 400);
    }

    const config = {
      destination: body.destination,
      tiktok: body.tiktok,
      waitSeconds: body.waitSeconds
    };
    await store.setJSON('public-config', config);
    return json({ ok: true, config });
  } catch {
    return json({ error: 'Dữ liệu gửi lên không hợp lệ.' }, 400);
  }
};
