import { put, list, get, del } from '@vercel/blob';

const MOODS = ['🥰', '😊', '😌', '🥺', '😴', '😤', '🤒', '🌈'];
const PREFIX = 'board/';

async function readRecord(pathname) {
  const result = await get(pathname, { access: 'private' });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  const text = await new Response(result.stream).text();
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function listMessages() {
  const pathnames = [];
  let cursor;
  for (let page = 0; page < 10; page++) {
    const res = await list({ prefix: PREFIX, limit: 1000, cursor });
    for (const blob of res.blobs) pathnames.push(blob.pathname);
    if (!res.hasMore || !res.cursor) break;
    cursor = res.cursor;
  }
  const records = await Promise.all(pathnames.map(readRecord));
  return records
    .filter((r) => r && r.id && r.text && (r.who === 'yanyan' || r.who === 'dandan'))
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 500);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    try {
      const messages = await listMessages();
      return res.status(200).json({ ok: true, messages });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'load failed' });
    }
  }

  if (req.method === 'POST') {
    const body = req.body || {};
    const who = body.who === 'yanyan' || body.who === 'dandan' ? body.who : '';
    const mood = MOODS.includes(body.mood) ? body.mood : '🥰';
    const text = typeof body.text === 'string' ? body.text.trim().slice(0, 500) : '';
    const test = body.test === true;
    if (!who) return res.status(400).json({ ok: false, error: 'choose who' });
    if (!text) return res.status(400).json({ ok: false, error: 'empty message' });

    const now = new Date();
    const stamp = now.toISOString().replace(/[:.]/g, '-');
    const rand = Math.random().toString(36).slice(2, 10);
    const record = { id: `${stamp}-${rand}`, who, mood, text, at: now.toISOString() };
    if (test) record.test = true;

    try {
      await put(`${PREFIX}${record.id}.json`, JSON.stringify(record, null, 2), {
        access: 'private',
        contentType: 'application/json',
      });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'store failed' });
    }

    // 妍妍留言时邮件提醒蛋蛋（测试留言不发）
    if (who === 'yanyan' && !test) {
      try {
        await fetch('https://formsubmit.co/ajax/egg994471@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            _subject: '妍妍在留言板给你留言啦',
            message: `${mood} ${text}`,
          }),
        });
      } catch (e) {
        // 留言已存好，邮件只是提醒
      }
    }

    return res.status(200).json({ ok: true, message: record });
  }

  if (req.method === 'DELETE') {
    // 只允许删测试留言，正式留言不开放删除
    const id = req.body && typeof req.body.id === 'string' ? req.body.id : '';
    if (!/^[A-Za-z0-9-]+$/.test(id)) {
      return res.status(400).json({ ok: false, error: 'bad id' });
    }
    try {
      const record = await readRecord(`${PREFIX}${id}.json`);
      if (!record) return res.status(404).json({ ok: false, error: 'not found' });
      if (!record.test) return res.status(403).json({ ok: false, error: 'only test messages can be deleted' });
      await del(`${PREFIX}${id}.json`);
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'delete failed' });
    }
  }

  return res.status(405).json({ ok: false, error: 'method not allowed' });
}
