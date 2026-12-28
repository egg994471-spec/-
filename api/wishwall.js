import { put, list, get, del } from '@vercel/blob';

const PREFIX = 'wishwall/';
const QQ_EMAIL = '2674314238@qq.com';
const GMAIL = 'egg994471@gmail.com';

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

async function listWishes() {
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
    .filter((r) => r && r.id && r.text && r.at)
    .map((r) => ({
      id: r.id,
      text: r.text,
      at: r.at,
      status: r.status === 'done' ? 'done' : 'pending',
      doneAt: r.doneAt || null,
      doneNote: r.doneNote || '',
      test: r.test === true,
    }))
    .sort((a, b) => {
      // 待完成在前（等最久的排最前），已完成在后（最近满足的排最前）
      if (a.status !== b.status) return a.status === 'pending' ? -1 : 1;
      if (a.status === 'pending') return new Date(a.at) - new Date(b.at);
      return new Date(b.doneAt || b.at) - new Date(a.doneAt || a.at);
    })
    .slice(0, 500);
}

async function sendEmail(to, subject, message) {
  try {
    await fetch(`https://formsubmit.co/ajax/${to}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, message }),
    });
  } catch (e) {
    // 愿望已存好，邮件只是提醒
  }
}

function fmtDuration(fromIso, toDate) {
  const ms = Math.max(0, toDate - new Date(fromIso));
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (d > 0) return `${d}天${h}小时${m}分钟`;
  if (h > 0) return `${h}小时${m}分钟`;
  return `${m}分钟`;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    try {
      const wishes = await listWishes();
      return res.status(200).json({ ok: true, wishes, now: new Date().toISOString() });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'load failed' });
    }
  }

  if (req.method === 'POST') {
    const body = req.body || {};

    // 标记完成（蛋蛋视角任务栏）
    if (body.action === 'complete') {
      const id = typeof body.id === 'string' ? body.id : '';
      if (!/^[A-Za-z0-9-]+$/.test(id)) {
        return res.status(400).json({ ok: false, error: 'bad id' });
      }
      const note = typeof body.note === 'string' ? body.note.trim().slice(0, 300) : '';
      try {
        const record = await readRecord(`${PREFIX}${id}.json`);
        if (!record) return res.status(404).json({ ok: false, error: 'not found' });
        if (record.status === 'done') {
          return res.status(200).json({ ok: true, wish: record, alreadyDone: true });
        }
        const now = new Date();
        record.status = 'done';
        record.doneAt = now.toISOString();
        record.doneNote = note;
        await put(`${PREFIX}${id}.json`, JSON.stringify(record, null, 2), {
          access: 'private',
          contentType: 'application/json',
          allowOverwrite: true,
        });
        // 满足记录邮件发到 QQ 邮箱（测试愿望不发）
        if (!record.test) {
          await sendEmail(
            QQ_EMAIL,
            '妍妍的愿望满足啦 🌟',
            [
              `愿望：${record.text}`,
              `许愿时间：${record.at}`,
              `满足时间：${record.doneAt}`,
              `一共等了：${fmtDuration(record.at, now)}`,
              note ? `蛋蛋的记录：${note}` : '',
            ].filter(Boolean).join('\n'),
          );
        }
        return res.status(200).json({ ok: true, wish: record });
      } catch (e) {
        return res.status(500).json({ ok: false, error: 'complete failed' });
      }
    }

    // 新愿望
    const text = typeof body.text === 'string' ? body.text.trim().slice(0, 500) : '';
    const test = body.test === true;
    if (!text) return res.status(400).json({ ok: false, error: 'empty wish' });

    const now = new Date();
    const stamp = now.toISOString().replace(/[:.]/g, '-');
    const rand = Math.random().toString(36).slice(2, 10);
    const record = {
      id: `${stamp}-${rand}`,
      text,
      at: now.toISOString(),
      status: 'pending',
      doneAt: null,
      doneNote: '',
    };
    if (test) record.test = true;

    try {
      await put(`${PREFIX}${record.id}.json`, JSON.stringify(record, null, 2), {
        access: 'private',
        contentType: 'application/json',
      });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'store failed' });
    }

    // 新愿望邮件提醒蛋蛋 QQ 邮箱（测试愿望不发）；呆呆另有小脚本多渠道提醒
    if (!test) {
      await sendEmail(
        QQ_EMAIL,
        '妍妍在愿望栏许愿啦 🌟',
        `妍妍想要：${text}\n许愿时间：${record.at}\n去小站愿望栏看看嘛…计时已经开始啦…`,
      );
    }

    return res.status(200).json({ ok: true, wish: record });
  }

  if (req.method === 'DELETE') {
    // 只允许删测试愿望，正式愿望不开放删除
    const id = req.body && typeof req.body.id === 'string' ? req.body.id : '';
    if (!/^[A-Za-z0-9-]+$/.test(id)) {
      return res.status(400).json({ ok: false, error: 'bad id' });
    }
    try {
      const record = await readRecord(`${PREFIX}${id}.json`);
      if (!record) return res.status(404).json({ ok: false, error: 'not found' });
      if (!record.test) return res.status(403).json({ ok: false, error: 'only test wishes can be deleted' });
      await del(`${PREFIX}${id}.json`);
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'delete failed' });
    }
  }

  return res.status(405).json({ ok: false, error: 'method not allowed' });
}
