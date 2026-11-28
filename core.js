/* Logic dùng chung cho máy chủ (api/data.js) và chế độ xem thử trên trình duyệt. */
(function (root) {
  const COURSES = [
    ['typing', 'Gõ phím 10 ngón thần tốc', 'typing', 8, 600000, 7, 10, '', 1],
    ['codeorg', 'Code.org – Phiêu lưu thuật toán', 'codeorg', 10, 900000, 6, 10, '', 2],
    ['scratch1', 'Scratch 1 – Làm game đầu tiên', 'scratch', 12, 1200000, 7, 11, '', 3],
    ['scratch2', 'Scratch 2 – Game sáng tạo nâng cao', 'scratch', 12, 1300000, 9, 12, 'scratch1', 4],
    ['word', 'Word – Soạn thảo văn bản đẹp', 'word', 10, 1000000, 9, 15, 'typing', 5],
    ['ppt', 'PowerPoint – Thuyết trình tỏa sáng', 'ppt', 10, 1000000, 9, 15, '', 6],
    ['excel', 'Excel – Bảng tính thông minh', 'excel', 12, 1200000, 11, 16, 'word', 7],
    ['canva', 'Canva – Thiết kế poster và video', 'canva', 8, 900000, 10, 16, '', 8],
    ['ai', 'AI trong học tập', 'ai', 8, 1100000, 11, 16, '', 9],
    ['safe', 'Công dân số an toàn', 'safe', 4, 400000, 8, 14, '', 10],
    ['python', 'Python nhập môn', 'python', 16, 1800000, 12, 16, 'scratch2', 11],
  ].map(a => ({ id: a[0], name: a[1], skill: a[2], sessions: a[3], fee: a[4], ageMin: a[5], ageMax: a[6], pre: a[7], ord: a[8], sched: '', desc: '' }));

  const SAMPLES = [
    ['s1', 'Trần Minh Khang', 2015, '0905123456', 'Chị Lan', 1840, { scratch: 620, codeorg: 480, typing: 300, ppt: 240 }, ['typing', 'codeorg', 'scratch1'], [['scratch2', 8, 12]]],
    ['s2', 'Lê Ngọc Bảo Anh', 2014, '0905222333', 'Anh Tuấn', 1520, { word: 520, ppt: 460, canva: 380 }, ['word', 'ppt'], [['canva', 5, 8]]],
    ['s3', 'Nguyễn Gia Huy', 2016, '0905123456', 'Chị Lan', 1210, { scratch: 540, codeorg: 390, typing: 200 }, ['codeorg', 'scratch1'], [['typing', 6, 8]]],
    ['s4', 'Phạm Thảo Vy', 2013, '0914555666', 'Chị Hạnh', 980, { excel: 360, word: 340, ai: 200 }, ['word'], [['excel', 7, 12]]],
    ['s5', 'Võ Đức Thịnh', 2012, '0935777888', 'Anh Phúc', 860, { ai: 300, canva: 280, ppt: 220 }, ['ppt'], [['ai', 4, 8]]],
    ['s6', 'Đặng Khánh Linh', 2017, '0905999000', 'Chị Mai', 540, { codeorg: 300, typing: 160 }, [], [['codeorg', 9, 10]]],
    ['s7', 'Huỳnh Quốc Bảo', 2015, '0914111222', 'Anh Long', 410, { scratch: 260, safe: 110 }, ['safe'], [['scratch1', 4, 12]]],
    ['s8', 'Bùi Anh Thư', 2014, '0935333444', 'Chị Ngọc', 260, { canva: 180 }, [], [['canva', 3, 8]]],
  ].map(a => ({
    id: a[0], name: a[1], by: a[2], school: '', phone: a[3], parent: a[4], points: a[5], skills: a[6], done: a[7],
    learning: a[8].map(l => ({ c: l[0], att: l[1], total: l[2], start: '2026-10-05' })),
    log: [{ t: Date.parse('2026-11-25'), d: 20, s: Object.keys(a[6])[0], n: 'Hoàn thành sản phẩm cuối tuần rất tốt' }],
    photo: '', sample: true, at: 0,
  }));

  const TRACKS = {
    code: { name: 'Lập trình', skills: ['scratch', 'codeorg', 'python'] },
    office: { name: 'Tin học văn phòng', skills: ['word', 'excel', 'ppt', 'canva', 'ai', 'typing', 'safe'] },
  };
  const trackPts = (s, t) => (TRACKS[t] ? TRACKS[t].skills : []).reduce((a, k) => a + (Number((s.skills || {})[k]) || 0), 0);
  const MILESTONES = [
    ['code', 50, 'Lập trình viên tập sự', 'Sticker ICT & Coding'], ['code', 150, 'Thợ ghép khối Scratch', 'Bút chì hoạt hình'], ['code', 300, 'Thám tử gỡ lỗi', 'Sổ tay lập trình'],
    ['code', 500, 'Hiệp sĩ vòng lặp', 'Móc khóa robot'], ['code', 800, 'Nhà phát minh game', 'Bình nước'], ['code', 1200, 'Kỹ sư thuật toán', 'Chuột máy tính'],
    ['code', 1800, 'Bậc thầy lập trình', 'Balo nhỏ'], ['code', 2500, 'Huyền thoại Code', 'Cúp vinh danh'],
    ['office', 50, 'Ngón tay tia chớp', 'Sticker ICT & Coding'], ['office', 150, 'Phù thủy Word', 'Bút bi hoạt hình'], ['office', 300, 'Nhà soạn thảo nhí', 'Sổ tay xinh'],
    ['office', 500, 'Đạo diễn PowerPoint', 'Móc khóa'], ['office', 800, 'Họa sĩ Canva', 'Bình nước'], ['office', 1200, 'Trợ lý AI thông thái', 'Tai nghe'],
    ['office', 1800, 'Chuyên gia văn phòng', 'Balo nhỏ'], ['office', 2500, 'Huyền thoại Văn phòng', 'Cúp vinh danh'],
  ].map((m, i) => ({ id: (m[0] === 'code' ? 'c' : 'o') + ((i % 8) + 1), track: m[0], pts: m[1], name: m[2], gift: m[3] }));
  const KINDS = ['st', 'co', 'rg', 'as', 'sb', 'up'];
  const PART = 700000, MAXPARTS = 6, SKILLS = ['typing', 'codeorg', 'scratch', 'word', 'excel', 'ppt', 'canva', 'ai', 'python', 'safe'];
  const MAXSB = 950000;
  const ph = s => { let d = String(s || '').replace(/\D/g, ''); if (d.startsWith('84') && d.length >= 11) d = '0' + d.slice(2); return d; };
  const plain = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  const norm = s => plain(s).toLowerCase().replace(/\s+/g, ' ').trim();
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const str = (v, n) => String(v == null ? '' : v).slice(0, n).trim();
  const img = p => (typeof p === 'string' && p.length < 120000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p)) ? p : '';
  const icon = v => (typeof v === 'string' && /^[a-z0-9-]{1,20}$/.test(v)) ? v : '';
  const vals = o => Object.values(o || {});
  const E = (status, msg) => { const e = new Error(msg); e.status = status; return e; };

  function pubStudent(s) {
    return {
      id: s.id, name: s.nick || s.name, nick: !!s.nick, icon: s.icon || '', by: s.by, school: s.nick ? '' : s.school, photo: s.nick ? '' : s.photo,
      points: s.points || 0, skills: s.skills || {},
      done: s.done || [], learning: (s.learning || []).map(l => ({ c: l.c, att: l.att, total: l.total })), sample: !!s.sample, rewards: s.rewards || {},
      prog: Object.fromEntries(Object.entries(s.prog || {}).map(([c, ls]) => [c, Object.fromEntries(Object.entries(ls || {}).map(([k, v]) => [k, { d: v.d, st: v.st, abs: !!v.abs }]))])),
    };
  }
  function pubCenter(c) {
    c = c || {};
    const ms = Array.isArray(c.milestones) && c.milestones.some(m => TRACKS[m.track]) ? c.milestones : MILESTONES;
    return { name: c.name || 'ICT & Coding', hot: c.hot || '', addr: c.addr || '', bin: c.bin || '', acc: c.acc || '', accName: c.accName || '', sampleAt: Number(c.sampleAt) || 0,
      milestones: ms.slice(0, 40).map((m, i) => ({ id: icon(m.id) || 'm' + (i + 1), track: TRACKS[m.track] ? m.track : 'code', pts: Math.max(0, Number(m.pts) || 0), name: str(m.name, 60), gift: str(m.gift, 80) }))
        .sort((a, b) => a.pts - b.pts) };
  }
  function code() { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = 'ICT'; for (let i = 0; i < 5; i++) s += A[Math.floor(Math.random() * A.length)]; return s; }

  async function handle(store, action, b, admin) {
    b = b || {};
    switch (action) {
      case 'board': {
        const [center, co, st] = await Promise.all([store.center(), store.all('co'), store.all('st')]);
        return { center: pubCenter(center), courses: vals(co), students: vals(st).map(pubStudent) };
      }
      case 'family': {
        const p = ph(b.phone); if (p.length < 9) throw E(400, 'Số điện thoại chưa đúng.');
        const [st, rg] = await Promise.all([store.all('st'), store.all('rg')]);
        return { students: vals(st).filter(s => ph(s.phone) === p), regs: vals(rg).filter(r => r.phone === p && !r.cancel) };
      }
      case 'lookup': {
        const q = str(b.q, 40).toUpperCase(), p = ph(q);
        const rg = await store.all('rg');
        return { regs: vals(rg).filter(r => r.code === q || (p.length >= 9 && r.phone === p)) };
      }
      case 'register': {
        const p = ph(b.phone); if (p.length < 9 || p.length > 12) throw E(400, 'Số điện thoại chưa đúng.');
        const [co, st, rg] = await Promise.all([store.all('co'), store.all('st'), store.all('rg')]);
        const ids = [...new Set((Array.isArray(b.courses) ? b.courses : []).map(String))].filter(id => co[id]);
        if (!ids.length) throw E(400, 'Vui lòng chọn ít nhất một khóa học.');
        if (vals(rg).filter(r => r.phone === p && !r.paid && !r.cancel).length >= 10) throw E(429, 'Số điện thoại này đang có quá nhiều đơn chờ. Vui lòng liên hệ trung tâm.');
        const known = b.sid && st[b.sid] && ph(st[b.sid].phone) === p ? st[b.sid] : null;
        const s = b.student || {};
        const student = known ? { name: known.name, by: known.by || '', school: known.school || '', photo: '' }
          : { name: str(s.name, 80), nick: str(s.nick, 30), icon: icon(s.icon), by: Number(s.by) || '', school: str(s.school, 80), photo: img(s.photo) };
        if (!student.name) throw E(400, 'Vui lòng nhập họ tên học sinh.');
        let c = code(); while (vals(rg).some(r => r.code === c)) c = code();
        const r = {
          id: uid(), code: c, phone: p, parent: str(b.parent, 60), sid: known ? known.id : null, student, courses: ids,
          shifts: Object.fromEntries(ids.map(id => [id, icon((b.shifts || {})[id])]).filter(x => x[1])),
          amount: ids.reduce((a, id) => a + (Number(co[id].fee) || 0), 0), paid: false, seated: false, cancel: false, at: Date.now(), sample: !!(admin && b.sample),
        };
        await store.put('rg', r.id, r);
        return { reg: r };
      }
      case 'profile': {
        const p = ph(b.phone); const st = await store.all('st'); const s = st[String(b.sid || '')];
        if (!s || p.length < 9 || ph(s.phone) !== p) throw E(404, 'Không tìm thấy học sinh.');
        s.nick = str(b.nick, 30); s.icon = icon(b.icon);
        await store.put('st', s.id, s); return { ok: true };
      }
      case 'redeem': {
        const p = ph(b.phone); const [st, center] = await Promise.all([store.all('st'), store.center()]); const s = st[String(b.sid || '')];
        if (!s || p.length < 9 || ph(s.phone) !== p) throw E(404, 'Không tìm thấy học sinh.');
        const m = pubCenter(center).milestones.find(x => x.id === b.mid);
        if (!m) throw E(400, 'Chặng không tồn tại.');
        if (trackPts(s, m.track) < m.pts) throw E(400, 'Bé chưa tới chặng này.');
        s.rewards = s.rewards && typeof s.rewards === 'object' ? s.rewards : {};
        if (s.rewards[m.id]) throw E(400, 'Quà chặng này đã được đổi.');
        s.rewards[m.id] = { st: 'cho', at: Date.now() };
        await store.put('st', s.id, s); return { ok: true };
      }
      case 'transfer': case 'choice': {
        const rg = await store.all('rg'); const r = rg[String(b.id || '')];
        if (!r || r.cancel || ph(b.phone || '') !== r.phone && String(b.code || '').toUpperCase() !== r.code) throw E(404, 'Không tìm thấy đơn đăng ký.');
        if (action === 'transfer') { if (!r.transferAt) r.transferAt = Date.now(); }
        else { if (!r.seated || r.invoice) throw E(400, 'Đơn này chưa thể chọn.'); if (!['tiep', 'dung'].includes(b.choice)) throw E(400, 'Lựa chọn không hợp lệ.'); r.choice = b.choice; r.choiceAt = Date.now(); }
        await store.put('rg', r.id, r); return { reg: r };
      }
      case 'tasks': {
        const as = await store.all('as');
        return { tasks: vals(as).filter(a => a.active !== false).map(a => ({ id: a.id, title: a.title, desc: a.desc, points: a.points, course: a.course || '', lesson: a.lesson, starter: !!a.starter, ord: a.ord || 0 })) };
      }
      case 'mysubs': case 'submit': {
        const p = ph(b.phone); const st = await store.all('st'); const s = st[String(b.sid || '')];
        if (!s || p.length < 9 || ph(s.phone) !== p) throw E(404, 'Không tìm thấy học sinh.');
        const sb = await store.all('sb');
        if (action === 'mysubs') return { subs: vals(sb).filter(x => x.sid === s.id) };
        const as = await store.all('as'); const a = as[String(b.aid || '')];
        if (!a || a.active === false) throw E(404, 'Bài tập không tồn tại.');
        const data = String(b.data || '');
        if (!/^[A-Za-z0-9+/=]+$/.test(data) || data.length < 100) throw E(400, 'Tệp dự án không hợp lệ.');
        if (data.length > MAXSB) throw E(413, 'Dự án quá lớn (trên 700 KB). Bé xóa bớt âm thanh hoặc hình ảnh lớn rồi nộp lại nhé.');
        const id = (s.id + '__' + a.id).replace(/[^A-Za-z0-9_.:-]/g, '').slice(0, 80); const old = sb[id] || {};
        if (old.status === 'ok') throw E(400, 'Bài này đã được giáo viên duyệt đạt.');
        const rec = { sid: s.id, aid: a.id, name: s.name, title: a.title, at: Date.now(), status: 'cho', note: old.note || '', tries: (old.tries || 0) + 1, size: data.length, sample: !!(admin && b.sample) };
        await store.setBlob('sb:' + id, data); await store.put('sb', id, rec);
        return { sub: { ...rec, id } };
      }
      case 'upart': case 'upload': case 'myups': {
        const p = ph(b.phone); const st = await store.all('st'); const s = st[String(b.sid || '')];
        if (!s || p.length < 9 || ph(s.phone) !== p) throw E(404, 'Không tìm thấy học sinh.');
        if (action === 'myups') { const up = await store.all('up'); return { ups: vals(up).filter(x => x.sid === s.id) }; }
        const tid = String(b.tid || ''); if (!/^[a-z0-9]{8,30}$/.test(tid)) throw E(400, 'Mã tải lên không hợp lệ.');
        if (action === 'upart') {
          const n = Number(b.part); const data = String(b.data || '');
          if (!(n >= 0 && n < MAXPARTS) || !/^[A-Za-z0-9+/=]*$/.test(data) || data.length > PART) throw E(400, 'Phần tệp không hợp lệ.');
          await store.setBlob('up:' + s.id + '_' + tid + ':' + n, data); return { ok: true };
        }
        const parts = Number(b.parts); if (!(parts >= 1 && parts <= MAXPARTS)) throw E(400, 'Tệp không hợp lệ.');
        const id = (s.id + '_' + tid).slice(0, 90);
        const up = await store.all('up');
        const today = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
        const todayCount = vals(up).filter(x => x.sid === s.id && x.day === today && x.bonus).length;
        const skill = SKILLS.includes(b.skill) ? b.skill : '';
        const bonus = todayCount < 3 ? 5 : 0;
        const rec = { sid: s.id, name: s.name, title: str(b.title, 120) || str(b.fname, 120), fname: str(b.fname, 120), mime: str(b.mime, 80), size: Number(b.size) || 0, skill, parts, at: Date.now(), day: today, status: 'cho', score: 0, note: '', bonus, sample: !!(admin && b.sample) };
        await store.put('up', id, rec);
        if (bonus) {
          s.points = (Number(s.points) || 0) + bonus; s.skills = s.skills || {}; if (skill) s.skills[skill] = (Number(s.skills[skill]) || 0) + bonus;
          s.log = [{ t: Date.now(), d: bonus, s: skill, n: 'Nộp bài: ' + rec.title }, ...(Array.isArray(s.log) ? s.log : [])].slice(0, 40);
          await store.put('st', s.id, s);
        }
        return { up: { ...rec, id }, bonus };
      }
      case 'ufile': {
        const id = String(b.id || '').slice(0, 90); const u = (await store.all('up'))[id]; if (!u) throw E(404, 'Không tìm thấy tệp.');
        if (!admin) { const s = (await store.all('st'))[u.sid]; if (!s || ph(s.phone) !== ph(b.phone)) throw E(403, 'Không có quyền tải tệp này.'); }
        const n = Number(b.part) || 0; return { data: (await store.getBlob('up:' + id + ':' + n)) || '', parts: u.parts };
      }
      case 'file': {
        const id = String(b.id || '').slice(0, 90);
        if (b.kind === 'starter') { const as = await store.all('as'); if (!as[id] || !as[id].starter) throw E(404, 'Không có bài mẫu.'); return { data: await store.getBlob('as:' + id) || '' }; }
        const sb = await store.all('sb'); const r = sb[id]; if (!r) throw E(404, 'Không tìm thấy bài nộp.');
        if (!admin) { const st = await store.all('st'); const s = st[r.sid]; if (!s || ph(s.phone) !== ph(b.phone)) throw E(403, 'Không có quyền xem bài này.'); }
        return { data: await store.getBlob('sb:' + id) || '' };
      }
      case 'login':
        if (!admin) throw E(401, 'Tên đăng nhập hoặc mật khẩu chưa đúng.');
        return { ok: true, role: admin.role || admin, name: admin.name || '' };
    }
    if (!admin) throw E(401, 'Cần đăng nhập quản trị.');
    const role = admin.role || admin;
    const full = role === 'owner' || role === 'admin';
    const deny = () => { throw E(403, 'Tài khoản của bạn không có quyền thao tác này.'); };
    const can = { st: ['owner', 'admin', 'gv'], rg: ['owner', 'admin', 'ke-toan'], co: ['owner', 'admin'], as: ['owner', 'admin', 'gv'], sb: ['owner', 'admin', 'gv'], up: ['owner', 'admin', 'gv'] };
    switch (action) {
      case 'all': {
        const [center, co, st, rg, as, sb] = await Promise.all([store.center(), store.all('co'), store.all('st'), store.all('rg'), store.all('as'), store.all('sb')]);
        const up = await store.all('up');
        return { center: pubCenter(center), courses: vals(co), students: vals(st), regs: vals(rg), tasks: vals(as), subs: vals(sb), ups: vals(up) };
      }
      case 'put': {
        if (!(can[b.kind] || []).includes(role)) deny();
        if (!KINDS.includes(b.kind) || !/^[A-Za-z0-9_.:-]{1,80}$/.test(String(b.id || ''))) throw E(400, 'Dữ liệu không hợp lệ.');
        const d = b.data && typeof b.data === 'object' ? b.data : null; if (!d) throw E(400, 'Dữ liệu không hợp lệ.');
        if (JSON.stringify(d).length > 200000) throw E(413, 'Dữ liệu quá lớn (ảnh quá nặng?).');
        await store.put(b.kind, b.id, d); return { ok: true };
      }
      case 'del':
        if (!(full || (role === 'gv' && ['as', 'sb', 'up'].includes(b.kind)) || (role === 'ke-toan' && b.kind === 'rg'))) deny();
        if (b.kind === 'as') await store.delBlob('as:' + String(b.id)); if (b.kind === 'sb') await store.delBlob('sb:' + String(b.id));
        if (b.kind === 'up') { const u = (await store.all('up'))[String(b.id)]; for (let i = 0; i < ((u && u.parts) || MAXPARTS); i++) await store.delBlob('up:' + String(b.id) + ':' + i); }
        if (!KINDS.includes(b.kind)) throw E(400, 'Dữ liệu không hợp lệ.');
        await store.del(b.kind, String(b.id)); return { ok: true };
      case 'backup': {
        if (!full) deny();
        const st = await store.all('st'); await store.setBlob('bk:students', JSON.stringify(st));
        const c = await store.center(); await store.setCenter({ ...pubCenter(c), sampleAt: Date.now() }); return { ok: true, n: Object.keys(st).length };
      }
      case 'restore': {
        if (!full) deny();
        const raw = await store.getBlob('bk:students'); if (!raw) throw E(404, 'Không có bản sao lưu.');
        const bk = JSON.parse(raw); const st = await store.all('st'); let n = 0;
        for (const [id, cur] of Object.entries(st)) {
          const old = bk[id]; const keep = b.keepLearning !== false ? cur.learning : (old ? old.learning : []);
          const nx = old ? { ...cur, points: old.points || 0, skills: old.skills || {}, prog: old.prog || {}, log: old.log || [], rewards: old.rewards || {}, learning: keep } : { ...cur, points: 0, skills: {}, prog: {}, log: [], rewards: {}, learning: keep };
          await store.put('st', id, nx); n++;
        }
        for (const k of ['sb', 'up', 'rg']) { const all = await store.all(k); for (const [id, r] of Object.entries(all)) if (r.sample) { await store.del(k, id); if (k !== 'rg') for (let i = 0; i < MAXPARTS; i++) await store.delBlob(k + ':' + id + (k === 'up' ? ':' + i : '')); } }
        const c = await store.center(); await store.setCenter({ ...pubCenter(c), sampleAt: 0 }); return { ok: true, n };
      }
      case 'starter': {
        if (!can.as.includes(role)) deny();
        const id = String(b.aid || ''); const as = await store.all('as'); if (!as[id]) throw E(404, 'Bài tập không tồn tại.');
        const data = String(b.data || '');
        if (data && (!/^[A-Za-z0-9+/=]+$/.test(data) || data.length > MAXSB)) throw E(413, 'Tệp mẫu không hợp lệ hoặc quá lớn (tối đa khoảng 700 KB).');
        if (data) await store.setBlob('as:' + id, data); else await store.delBlob('as:' + id);
        await store.put('as', id, { ...as[id], starter: !!data }); return { ok: true };
      }
      case 'center':
        if (!full) deny();
        await store.setCenter(pubCenter(b.data)); return { ok: true };
      case 'seed': {
        if (!full) deny();
        const co = await store.all('co');
        for (const c of COURSES) if (!co[c.id]) await store.put('co', c.id, c);
        if (b.samples) { const st = await store.all('st'); for (const s of SAMPLES) if (!st[s.id]) await store.put('st', s.id, { ...s, at: Date.now() }); }
        const center = await store.center(); if (!center || !center.name) await store.setCenter(pubCenter({}));
        return { ok: true };
      }
    }
    throw E(400, 'Thao tác không hợp lệ.');
  }

  const Core = { handle, COURSES, SAMPLES, MILESTONES, TRACKS, trackPts, ph, plain, norm, uid, img };
  if (typeof module !== 'undefined' && module.exports) module.exports = Core; else root.Core = Core;
})(typeof globalThis !== 'undefined' ? globalThis : this);
