// Vercel Serverless Function: mọi thao tác dữ liệu đi qua POST /api/data
// Cơ sở dữ liệu: Upstash Redis (tạo trong Vercel → Storage). Không cần thư viện ngoài.
const crypto = require('crypto');
const Core = require('../core.js');

// Tên biến do Vercel/Upstash tự tạo có thể mang tiền tố khác nhau (KV_, STORAGE_, UPSTASH_REDIS_...)
const envKey = suffix => Object.keys(process.env).find(k => k.endsWith(suffix) && !k.includes('READ_ONLY'));
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env[envKey('_REST_API_URL') || envKey('_REST_URL') || ''];
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env[envKey('_REST_API_TOKEN') || envKey('_REST_TOKEN') || ''];
const PREFIX = process.env.DB_PREFIX || 'ict:';

async function cmd(...args) {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}
const K = k => PREFIX + k;
const store = {
  async all(kind) {
    const a = (await cmd('HGETALL', K(kind))) || [];
    const o = {};
    for (let i = 0; i < a.length; i += 2) { try { o[a[i]] = { ...JSON.parse(a[i + 1]), id: a[i] }; } catch (e) { /* bỏ bản ghi hỏng */ } }
    return o;
  },
  async put(kind, id, v) { const b = { ...v }; delete b.id; await cmd('HSET', K(kind), id, JSON.stringify(b)); },
  async del(kind, id) { await cmd('HDEL', K(kind), id); },
  async center() { const v = await cmd('GET', K('center')); return v ? JSON.parse(v) : {}; },
  async setCenter(v) { await cmd('SET', K('center'), JSON.stringify(v)); },
  async getBlob(k) { return await cmd('GET', K('f:' + k)); },
  async setBlob(k, v) { await cmd('SET', K('f:' + k), v); },
  async delBlob(k) { await cmd('DEL', K('f:' + k)); },
};

function hashPw(salt, pw) { return crypto.scryptSync(String(pw), String(salt), 32).toString('hex'); }
function same(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ error: 'Chỉ nhận POST' }); return; }
  if (!URL_ || !TOKEN) { res.status(500).json({ error: 'Chưa kết nối cơ sở dữ liệu: hãy thêm Upstash Redis trong Vercel → Storage.' }); return; }
  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body || '{}'); } catch (e) { body = {}; } }
  const pw = process.env.ADMIN_PASSWORD || '';
  const key = String(req.headers['x-admin-key'] || '');
  const user = String(req.headers['x-admin-user'] || '').trim().toLowerCase();
  try {
    let admin = false;
    if (key && !user && pw && same(key, pw)) admin = { role: 'owner', name: 'Chủ trung tâm' };
    else if (key && user) {
      const ad = (await store.all('ad'))[user];
      if (ad && ad.active !== false && same(hashPw(ad.salt, key), ad.hash)) admin = { role: ad.role, name: ad.name };
    }
    const action = String(body.action || '');
    if (action === 'admins' || action === 'adminPut' || action === 'adminDel') {
      if (!admin || admin.role !== 'owner') { res.status(403).json({ error: 'Chỉ chủ trung tâm được quản lý tài khoản.' }); return; }
      if (action === 'admins') { const ad = await store.all('ad'); res.status(200).json({ admins: Object.values(ad).map(a => ({ user: a.id, name: a.name, role: a.role, active: a.active !== false })) }); return; }
      const u = String(body.user || '').trim().toLowerCase();
      if (!/^[a-z0-9._-]{3,30}$/.test(u)) { res.status(400).json({ error: 'Tên đăng nhập 3–30 ký tự: chữ thường không dấu, số, dấu chấm, gạch.' }); return; }
      if (action === 'adminDel') { await store.del('ad', u); res.status(200).json({ ok: true }); return; }
      const all = await store.all('ad'); const cur = all[u] || {};
      const rec = { name: String(body.name || '').slice(0, 60).trim() || u, role: ['admin', 'gv', 'ke-toan'].includes(body.role) ? body.role : 'gv', active: body.active !== false, salt: cur.salt, hash: cur.hash };
      if (body.password) { if (String(body.password).length < 6) { res.status(400).json({ error: 'Mật khẩu tối thiểu 6 ký tự.' }); return; } rec.salt = crypto.randomBytes(16).toString('hex'); rec.hash = hashPw(rec.salt, String(body.password)); }
      if (!rec.hash) { res.status(400).json({ error: 'Cần đặt mật khẩu cho tài khoản mới.' }); return; }
      await store.put('ad', u, rec); res.status(200).json({ ok: true }); return;
    }
    const out = await Core.handle(store, action, body, admin);
    res.status(200).json(out);
  } catch (e) {
    if (!e.status) console.error(e);
    res.status(e.status || 500).json({ error: e.status ? e.message : 'Lỗi máy chủ, vui lòng thử lại.' });
  }
};
