/* Thay thế fetch-worker của scratch-storage (bản dựng gh-pages của scratch-gui thiếu tệp này).
   Giao thức: báo khả năng hỗ trợ, nhận {id,url,options}, trả về mảng [{id,buffer}|{id,error}]. */
self.postMessage({ support: { fetch: typeof fetch !== 'undefined' } });
self.addEventListener('message', async ({ data }) => {
  const { id, url, options } = data || {};
  try {
    const o = Object.assign({}, options || {});
    if (Array.isArray(o.headers)) o.headers = new Headers(o.headers);
    const r = await fetch(url, o);
    if (r.ok) { const buffer = await r.arrayBuffer(); self.postMessage([{ id, buffer }], [buffer]); }
    else if (r.status === 404) self.postMessage([{ id, buffer: null }]);
    else throw new Error('HTTP ' + r.status);
  } catch (e) { self.postMessage([{ id, error: String((e && e.message) || e) }]); }
});
