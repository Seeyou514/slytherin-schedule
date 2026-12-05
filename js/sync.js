(() => {
    const NAMES = ['y1', 'y2', 'y3', 'y4', 'y5', 'y6', 'y7', 'opts', 'places', 'notice'];
    const Q = s => document.querySelector(s);
    const msg = t => { const e = Q('#synmsg'); if (e) e.textContent = t };
    const RAW = {}, SEEN = {}, APP = {}, MISS = {}, IMGS = {}, dirty = new Set();
    let db = null, READY = 0, CAN = true, OWNER = false, apT = 0, flT = 0, busy = 0, FORCE = 0, NEW = {}, miss = 0;
    const hash = s => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = ((a << 5) + a + c) | 0; b = ((b << 5) ^ b ^ c) | 0 } return (a >>> 0).toString(36) + (b >>> 0).toString(36) + s.length.toString(36) };
    const isImg = v => typeof v == 'string' && /^data:image\/(jpeg|png|webp|gif)/.test(v);
    const ser = v => JSON.stringify(v, (k, x) => { if (isImg(x)) { const h = hash(x); if (!IMGS[h]) NEW[h] = x; return 'dbimg:' + h } return x });
    const de = raw => { miss = 0; return JSON.parse(raw, (k, x) => { if (typeof x == 'string' && x.startsWith('dbimg:')) { const d = IMGS[x.slice(6)]; if (d) return d; miss = 1 } return x }) };
    const cur = n => n[0] == 'y' ? D[+n[1]] : n == 'opts' ? OPTS : n == 'places' ? PL : NT;
    const fit = src => new Promise(res => { if (src.length <= 235000) return res(src); const im = new Image(); im.onload = () => { let k = Math.sqrt(235000 / src.length) * .9, q = .7, out = src; const c = document.createElement('canvas'); for (let t = 0; t < 6 && out.length > 235000; t++) { c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); out = c.toDataURL('image/jpeg', q); k *= .8; q = Math.max(.5, q - .05) } res(out) }; im.onerror = () => res(src); im.src = src });
    const lock = () => { CAN = false; document.body.classList.add('ro'); if (typeof EDIT != 'undefined' && EDIT) setEdit(0); msg('🟢 ข้อมูลกลาง · ดูอย่างเดียว (ไม่มีสิทธิ์แก้ไข)') };
    async function flush() {
        if (!db || !READY || !CAN || busy) return; busy = 1;
        const names = [...dirty]; dirty.clear(); const force = FORCE; FORCE = 0;
        const todo = [];
        for (const n of names) { NEW = {}; const s = ser(cur(n)); if (!force && s === SEEN[n]) continue; todo.push([n, s, NEW]) }
        for (const [n, s, nw] of todo) {
            const prev = SEEN[n];
            try {
                for (const h of Object.keys(nw)) { if (IMGS[h]) continue; const f = await fit(nw[h]); await db.doc('img/' + h).set({ d: f }); IMGS[h] = f }
                SEEN[n] = s;
                await db.doc('app/' + n).set({ j: s, t: Date.now() });
                RAW[n] = s; APP[n] = s;
            } catch (e) {
                SEEN[n] = prev; delete APP[n];
                if (e && (e.code == 'invalid_argument' || e.code == 'permission-denied')) { lock(); toast('ไม่มีสิทธิ์แก้ไขข้อมูลกลาง') } else toast('บันทึกข้อมูลกลางไม่สำเร็จ ลองใหม่อีกครั้ง');
                queueApply(); break;
            }
        }
        busy = 0; if (dirty.size) flT = setTimeout(flush, 300);
    }
    const mark = ns => { if (!db || !READY || !CAN) return; ns.forEach(n => dirty.add(n)); clearTimeout(flT); flT = setTimeout(flush, 700) };
    const KM = { 'slyth-sched-v2': NAMES.slice(0, 7), 'slyth-opts': ['opts'], 'slyth-places': ['places'], 'slyth-notice': ['notice'] };
    const _set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) { _set.call(this, k, v); if (this === localStorage && KM[k]) mark(KM[k]) };
    function queueApply() { clearTimeout(apT); apT = setTimeout(applyAll, 150) }
    function applyAll() {
        if (Q('.ov.on') || dirty.size || busy) { apT = setTimeout(applyAll, 1200); return }
        let any = 0;
        for (const n of NAMES) {
            const raw = RAW[n]; if (raw == null) continue; if (APP[n] === raw && !MISS[n]) continue;
            let v; try { v = de(raw) } catch (e) { continue }
            MISS[n] = miss; APP[n] = raw; any = 1;
            if (n[0] == 'y') { if (Array.isArray(v)) D[+n[1]] = v }
            else if (n == 'opts') { if (v && v.subject && v.teacher) OPTS = v }
            else if (n == 'places') { if (Array.isArray(v)) PL = v }
            else NT = typeof v == 'string' ? v : '';
        }
        if (any) { render(); try { renderPL() } catch (e) { } }
    }
    function onImg(snap) { snap.docs.forEach(d => { const x = d.data(); if (x && typeof x.d == 'string') IMGS[d.id] = x.d }); if (Object.values(MISS).some(Boolean)) queueApply() }
    function onApp(snap) {
        let ch = 0;
        snap.docs.forEach(d => { const x = d.data(), j = x && x.j; if (typeof j != 'string' || !NAMES.includes(d.id) || SEEN[d.id] === j) return; SEEN[d.id] = j; RAW[d.id] = j; ch = 1 });
        if (!READY && !snap.metadata.fromCache) {
            READY = 1;
            if (!NAMES.some(n => RAW[n] != null) && OWNER) { NAMES.forEach(n => dirty.add(n)); FORCE = 1; flush() } else if (ch) queueApply();
            msg(CAN ? '🟢 ข้อมูลกลาง · ทุกคนที่มีสิทธิ์แก้ไขเห็นตรงกัน' : '🟢 ข้อมูลกลาง · ดูอย่างเดียว'); toast('เชื่อมข้อมูลกลางแล้ว');
        } else if (ch) queueApply();
    }
    const dlFile = async (name, text) => { const b = new Blob([text], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000) };
    Q('#synexp').onclick = () => dlFile('slytherin-data.json', JSON.stringify({ v: 1, D, OPTS, PL, NT }));
    const fi = Q('#synfile'), ib = Q('#synimp'), it = ib.textContent;
    ib.onclick = () => { if (!ib.dataset.c) { ib.dataset.c = 1; ib.textContent = 'กดอีกครั้งเพื่อเลือกไฟล์ (เขียนทับข้อมูลเดิม)'; setTimeout(() => { delete ib.dataset.c; ib.textContent = it }, 4000); return } delete ib.dataset.c; ib.textContent = it; fi.value = ''; fi.click() };
    fi.onchange = async () => { const f = fi.files[0]; if (!f) return; try { const o = JSON.parse(await f.text()); if (!o || !o.D || !o.OPTS || !Array.isArray(o.PL)) throw 0; for (let y = 1; y <= 7; y++)D[y] = Array.isArray(o.D[y]) ? o.D[y] : []; OPTS = o.OPTS; PL = o.PL; NT = typeof o.NT == 'string' ? o.NT : ''; save(); saveOpts(); savePL(); try { localStorage.setItem('slyth-notice', NT) } catch (e) { } render(); try { renderPL() } catch (e) { } toast('นำเข้าข้อมูลแล้ว') } catch (e) { toast('ไฟล์ไม่ถูกต้อง นำเข้าไม่ได้') } };
    (async () => {
        const C = window.FIREBASE_CONFIG;
        if (!window.firebase || !C || !C.projectId || /YOUR_/.test((C.apiKey || '') + C.projectId)) { msg('ข้อมูลเก็บเฉพาะเครื่องนี้ · ยังไม่ได้ตั้งค่า Firebase (ดู README.md)'); return }
        try {
            firebase.initializeApp(C); const fs = firebase.firestore();
            db = { doc: p => ({ set: d => fs.doc(p).set(d) }), collection: c => ({ onSnapshot: (n, e) => fs.collection(c).onSnapshot(s => n({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })), metadata: { fromCache: s.metadata.fromCache } }), e) }) };
        } catch (e) { msg('เชื่อม Firebase ไม่สำเร็จ · ข้อมูลเก็บเฉพาะเครื่องนี้'); return }
        OWNER = true;
        const pb = Q('#synpush'); pb.style.display = ''; const t0 = pb.textContent;
        pb.onclick = () => { if (!pb.dataset.c) { pb.dataset.c = 1; pb.textContent = 'กดอีกครั้งเพื่อยืนยัน (เขียนทับข้อมูลกลาง)'; setTimeout(() => { delete pb.dataset.c; pb.textContent = t0 }, 4000); return } delete pb.dataset.c; pb.textContent = t0; NAMES.forEach(n => dirty.add(n)); FORCE = 1; flush(); toast('อัปโหลดข้อมูลในเครื่องนี้เป็นข้อมูลกลางแล้ว') };
        setTimeout(() => { if (!READY) msg('ยังเชื่อมข้อมูลกลางไม่ได้ · แสดงข้อมูลในเครื่องนี้ไปก่อน') }, 10000);
        db.collection('img').onSnapshot(onImg, () => { });
        db.collection('app').onSnapshot(onApp, e => { msg('เชื่อมข้อมูลกลางไม่สำเร็จ (' + (e && e.code) + ') · ใช้ข้อมูลในเครื่องนี้ชั่วคราว') });
    })();
})();
