import { put } from '@vercel/blob';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'method not allowed' });
  }
  const message = (req.body && typeof req.body.message === 'string')
    ? req.body.message.trim().slice(0, 500)
    : '';
  if (!message) {
    return res.status(400).json({ ok: false, error: 'empty message' });
  }

  const now = new Date();
  const stamp = now.toISOString().replace(/[:.]/g, '-');
  const rand = Math.random().toString(36).slice(2, 8);
  const record = JSON.stringify({ message, at: now.toISOString() }, null, 2);

  try {
    await put(`wishes/${stamp}-${rand}.json`, record, {
      access: 'private',
      contentType: 'application/json',
    });
  } catch (e) {
    return res.status(500).json({ ok: false, error: 'store failed' });
  }

  // Best-effort email notification to Dandan via FormSubmit.
  try {
    await fetch('https://formsubmit.co/ajax/egg994471@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: '妍妍在小站给你留言啦',
        message,
      }),
    });
  } catch (e) {
    // The wish is already stored; email is only a notification.
  }

  return res.status(200).json({ ok: true });
}
