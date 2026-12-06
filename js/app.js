const DAYS = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์', 'อาทิตย์'], KEY = 'slyth-sched-v2';
const IC = { chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>', right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>', pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 0114 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>', star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.9-4.7 4.5 1.2 6.4L12 17.4 6.3 20.5l1.2-6.4L2.8 9.6l6.4-.9z"/></svg>' };
const W0 = new Date(2026, 10, 16), dnum = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - W0) / 864e5), MN = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
let wk = Math.min(15, Math.max(1, Math.floor(dnum(new Date()) / 7) + 1));
const rng = () => { const a = new Date(2026, 10, 16 + (wk - 1) * 7), b = new Date(2026, 10, 22 + (wk - 1) * 7); return `${a.getDate()} ${MN[a.getMonth()]} – ${b.getDate()} ${MN[b.getMonth()]} ${b.getFullYear() + 543}` };
const wbar = () => `<div class="wbar"><button class="ghost" data-w="-1">‹</button><div class="wpick"><h1 style="margin:0" data-wm="1">สัปดาห์ที่ ${wk} <span class="chev${wOpen ? ' up' : ''}">${IC.chev}</span></h1><div class="sub" style="margin:0" data-wm="1">${rng()}</div>${wOpen ? `<div class="wmenu">${Array.from({ length: 15 }, (_, i) => `<button data-wk="${i + 1}"${i + 1 == wk ? ' class="on"' : ''}>สัปดาห์ที่ ${i + 1}</button>`).join('')}</div>` : ''}</div><button class="ghost" data-w="1">›</button></div>`;
let D = null, year = 1, dayi = (new Date().getDay() + 6) % 7, page = 'home', editing = null;
const seed = () => {
    const s = {}; for (let y = 1; y <= 7; y++)s[y] = []; let id = 1;
    const a = (y, d, t, sj, tp, n) => s[y].push({ id: id++, wk: 3, day: d, time: t + ' น.', subject: sj, topic: tp || '', teacher: '', loc: '', note: n || '', type: 'คลาสหลัก', imgs: [] });
    const MZ = '🦎 สัตว์วิเศษวิทยา', PT = '🫖 ปรุงยา', AS = '🌙 ดาราศาสตร์', PN = 'เวลาอาจมีการเปลี่ยนแปลงตามความเหมาะสม', AN = 'โปรดติดตามประกาศเพื่อทราบสถานที่เรียนของคลาสนั้นๆ';
    [[5, 2, '22:00'], [6, 3, '22:00'], [7, 3, '23:00'], [1, 5, '22:00'], [3, 5, '23:00'], [2, 6, '22:00'], [4, 6, '23:00']].forEach(([y, d, t]) => a(y, d, t, MZ));
    [[1, 5, '22:15'], [1, 6, '20:30'], [2, 3, '20:00'], [2, 5, '23:15'], [3, 2, '23:15'], [3, 6, '19:30'], [4, 3, '22:15'], [4, 5, '00:30'], [5, 2, '22:15'], [5, 6, '22:15'], [6, 2, '20:00'], [6, 3, '23:15'], [7, 5, '20:30'], [7, 6, '23:15']].forEach(([y, d, t]) => a(y, d, t, PT, '', PN));
    [[1, 0, '22:10'], [1, 1, '22:10'], [2, 0, '21:10'], [2, 1, '21:10']].forEach(([y, d, t]) => a(y, d, t, AS, '', AN));
    [3, 4, 5, 6, 7].forEach(y => { [['ดวงดาว', 2, '21:10'], ['ดวงดาว', 3, '21:10'], ['สภาพอากาศ', 4, '22:10'], ['สภาพอากาศ', 6, '22:10'], ['จักรวาลวิทยา', 4, '23:10'], ['จักรวาลวิทยา', 5, '22:10']].forEach(([tp, d, t]) => a(y, d, t, AS, tp, AN)) });
    return s
};
const seedOld = () => {
    const s = {}; for (let y = 1; y <= 7; y++)s[y] = []; let id = 1; const a = (y, d, t, sj, tp, te, l, n) => s[y].push({ id: id++, day: d, time: t, subject: sj, topic: tp, teacher: te, loc: l, note: n || '', imgs: [] });
    a(1, 0, '09:00 - 10:30', 'ปรุงยา', 'ยาแก้ฝี', 'ศ.สเนป', 'ห้องใต้ดิน 3'); a(1, 2, '13:00 - 14:30', 'คาถา', 'คาถาเสกลอย', 'ศ.ฟลิตวิก', 'หอคอย 2', 'นำไม้กายสิทธิ์มาด้วย'); a(1, 4, '10:00 - 11:30', 'ป้องกันศาสตร์มืด', 'พื้นฐานการป้องกันตัว', 'ศ.ควีเรลล์', 'ห้อง 5');
    a(2, 1, '09:00 - 10:30', 'ปรุงยา', 'ยาเสน่ห์', 'ศ.สเนป', 'ห้องใต้ดิน 3'); a(2, 3, '14:00 - 15:30', 'สมุนไพรศาสตร์', 'มันดราก', 'ศ.สเปราต์', 'เรือนกระจก 1');
    a(3, 0, '11:00 - 12:30', 'แปลงร่าง', 'แปลงสัตว์เป็นของใช้', 'ศ.มักกอนนากัล', 'ห้อง 7'); a(3, 2, '09:00 - 10:30', 'ปรุงยา', 'ยาเพิ่มพลัง', 'ศ.สเนป', 'ห้องใต้ดิน 3'); a(3, 5, '10:00 - 12:00', 'การดูแลสัตว์วิเศษ', 'ฮิปโปกริฟฟ์', 'ศ.แฮกริด', 'สนามหน้าป่า');
    a(4, 1, '13:00 - 14:30', 'ศาสตร์ดวงดาว', 'ตำแหน่งดาวอังคาร', 'ศ.ซินิสตรา', 'หอดูดาว'); a(5, 3, '09:00 - 11:00', 'ปรุงยา', 'ยาที่ซับซ้อน', 'ศ.สเนป', 'ห้องใต้ดิน 3'); a(6, 4, '10:00 - 11:30', 'ป้องกันศาสตร์มืด', 'คำสาปอันตราย', 'ศ.มู้ดดี้', 'ห้อง 5'); a(7, 0, '13:00 - 15:00', 'คาถา', 'คาถาขั้นสูง', 'ศ.ฟลิตวิก', 'หอคอย 2'); a(7, 6, '09:00 - 10:30', 'ทบทวน O.W.L.', 'ติวสอบรวม', 'ศ.สเนป', 'ห้องสมุด');
    return s
};
try { D = JSON.parse(localStorage.getItem(KEY)) } catch (e) { }
if (!D) D = seed();
const isAs = s => /ดาราศาสตร์/.test(s || '') && !/เวทมนตร์/.test(s || ''), MJ = ['ดวงดาว', 'สภาพอากาศ', 'จักรวาลวิทยา'];
for (let y = 1; y <= 7; y++)(D[y] = D[y] || []).forEach(x => { if (!x.wk) x.wk = 3; if (isAs(x.subject) && !x.major && MJ.includes(x.topic)) { x.major = x.topic; x.topic = '' } });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)) } catch (e) { toast('พื้นที่เก็บข้อมูลเต็ม ลองลดจำนวนรูป') } };
const $ = s => document.querySelector(s), esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const past = x => { const n = new Date(), t = dnum(n), a = ((x.wk || 3) - 1) * 7 + x.day; if (a < t) return 1; if (a > t) return 0; const m = String(x.time).match(/\d{1,2}[:.]\d{2}/g); if (!m) return 0; const [h, mi] = m[m.length - 1].split(/[:.]/).map(Number); const e = (h < 5 ? h + 24 : h) * 60 + mi + (m.length == 1 ? 60 : 0); return n.getHours() * 60 + n.getMinutes() >= e ? 1 : 0 };
const sortT = (a, b) => past(a) - past(b) || a.day - b.day || a.time.localeCompare(b.time);

function home() {
    const t = dnum(new Date()) - (wk - 1) * 7, P = ['#2f9e55', '#4fb3a5', '#b8c2bc', '#c9b97a', '#7fa86a', '#6c8fb0'], col = s => P[(SUBJ.includes(s) ? SUBJ.indexOf(s) : [...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0)) % 6];
    let h = `<div style="text-align:center;padding:28px 0 32px"><div style="font-size:14px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ttl)">Slytherin 2015</div><div style="font-family:'Noto Serif Thai',Georgia,'Times New Roman',serif;font-size:clamp(30px,5vw,54px);font-weight:700;line-height:1.3;color:var(--ttl);margin-top:14px">ตารางเรียนบ้านสลิธีรินประจำปี 2015</div></div>${nxt()}${wbar()}${nbx()}<div class="bar"><div class="sub" style="margin:0">วิชาที่เรียนของแต่ละชั้นปี · แตะที่คลาสเพื่อดูตารางเรียนของวันนั้น<span class="ed-only"> · คลิกขวาเพื่อแก้ไข · กด + เพื่อเพิ่ม</span></div><div style="display:flex;gap:8px"><button class="ghost" id="nbtn">เพิ่มปักหมุด</button><button id="exp_home">บันทึกตาราง</button></div></div>${pills()}<div class="wrap"><table class="ov7"><tr><th>ชั้นปี</th>${DAYS.map((d, i) => `<th class="${i == t ? 'today' : ''}">${d}</th>`).join('')}</tr>`;
    for (const y of YS()) {
        h += `<tr><td class="yr${y == MY ? ' my' : ''}">ปี ${y}</td>`;
        for (let d = 0; d < 7; d++) {
            const l = D[y].filter(x => x.day == d && x.wk == wk && (!flt || x.subject == flt)).sort(sortT);
            h += `<td class="${d == t ? 'today' : ''}">${l.map(x => `<div class="chip${past(x) ? ' past' : ''}${x.cancel ? ' cx' : ''}" data-id="${x.id}" data-y="${y}" style="border-left-color:${col(x.subject)}"><div class="cs">${esc(x.subject)}</div>${(x.topic || x.major) ? `<div class="ct">${esc(x.topic || x.major)}</div>` : ''}<div class="cm">${esc(x.time.split('-')[0].trim())}</div>${x.cancel ? '<div class="cxl">ยกเลิกคลาส</div>' : ''}</div>`).join('')}<button class="addc" data-ac="${y}:${d}" title="เพิ่มคลาส">+</button></td>`
        } h += '</tr>'
    }

    if (mdi < 0) mdi = t >= 0 && t <= 6 ? t : 0;
    const SD = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'];
    let m = `<div class="mday"><div class="mchips">${DAYS.map((d, i) => `<div class="mchip${i == mdi ? ' on' : ''}${i == t ? ' td' : ''}" data-md="${i}"><small>${SD[i]}</small><b>${new Date(2026, 10, 16 + (wk - 1) * 7 + i).getDate()}</b></div>`).join('')}</div><h2 class="mh">วัน${DAYS[mdi]}</h2>`;
    for (const y of YS()) {
        const l = D[y].filter(x => x.day == mdi && x.wk == wk && (!flt || x.subject == flt)).sort(sortT);
        m += `<div class="mrow${y == MY ? ' my' : ''}"><div class="myr">ปี ${y}${y == MY ? ' ★' : ''}</div><div class="mcl">${l.length ? l.map(x => `<div class="chip${past(x) ? ' past' : ''}${x.cancel ? ' cx' : ''}" data-id="${x.id}" data-y="${y}" style="border-left-color:${col(x.subject)}"><div class="cs">${esc(x.subject)}</div>${(x.topic || x.major) ? `<div class="ct">${esc(x.topic || x.major)}</div>` : ''}<div class="cm">${esc(x.time.split('-')[0].trim())}</div>${x.cancel ? '<div class="cxl">ยกเลิกคลาส</div>' : ''}</div>`).join('') : '<div class="empty">ไม่มีเรียน</div>'}</div><button class="ra" data-ac="${y}:${mdi}" aria-label="เพิ่มคลาส ปี ${y}">＋</button></div>`
    }
    $('#m').innerHTML = h + '</table></div>' + m + '</div>'
}
function homeOld() {
    let h = `<h1>สัปดาห์ที่ 3</h1><div class="sub">วิชาที่เรียนของแต่ละชั้นปี</div><div class="wrap"><table><tr><th>ชั้นปี</th>${DAYS.map(d => `<th>${d}</th>`).join('')}</tr>`;
    for (let y = 1; y <= 7; y++) {
        h += `<tr><td class="yr">ปี ${y}</td>`;
        for (let d = 0; d < 7; d++) {
            const l = D[y].filter(x => x.day == d).sort(sortT);
            h += `<td>${l.map(x => `<div class="chip${past(x) ? ' past' : ''}">${esc(x.subject)}${x.topic ? ' (' + esc(x.topic) + ')' : ''} <b>${esc(x.time.split('-')[0].trim())}</b></div>`).join('')}</td>`
        } h += '</tr>'
    }
    $('#m').innerHTML = h + '</table></div>'
}

function sched() {
    let h = wbar() + `<div class="tabs">${DAYS.map((n, i) => `<div class="tab ${i == dayi ? 'on' : ''}" data-d="${i}">${n}</div>`).join('')}</div>
<div class="tabs ytabs">${(yOpen ? [1, 2, 3, 4, 5, 6, 7] : [year]).map(y => `<div class="tab ${y == year ? 'on' : ''}${y != year ? ' pop' : ''}" ${y == year ? `data-ym="1" role="button" aria-label="เลือกชั้นปี" aria-expanded="${yOpen ? 'true' : 'false'}"` : `data-y="${y}" style="animation-delay:${(y - 1) * 45}ms"`}>${STARB(y)}ชั้นปี ${y}${y == year ? `<span class="pcv${yOpen ? ' open' : ''}">${IC.right}</span>` : ''}</div>`).join('')}</div>
<div class="bar"><div class="sub" style="margin:0"><span class="ed-only">แตะ ✎ เพื่อแก้ไข · </span>แตะรูปเพื่อซูม · ปัดซ้าย-ขวาเพื่อเปลี่ยนวัน</div><div style="display:flex;gap:8px"><button id="exp">บันทึกตาราง</button></div></div>
<div id="sched" style="padding:0"><h1 style="margin-bottom:12px">ชั้นปี ${year} · วัน${DAYS[dayi]}</h1>`;
    const l = D[year].filter(x => x.day == dayi && x.wk == wk).sort(sortT);
    h += `<div class="items" style="padding:0">${l.length ? l.map(card).join('') : '<div class="empty">ไม่มีเรียน</div>'}</div></div><button data-add="${dayi}" style="margin-top:12px">+ เพิ่มรายการ</button>`;
    $('#m').innerHTML = h; const an = tabAnim; if (an) { tabAnim = 0; lastSig = ''; let k = 0; document.querySelectorAll('#m .wbar>*,#m .tabs>*,#m .bar>*').forEach(e => { e.style.animation = 'pin .3s ease both'; e.style.animationDelay = (k++ * 45) + 'ms' }) }
    const sg = year + '|' + dayi + '|' + wk; if (sg != lastSig) { lastSig = sg; const h1 = document.querySelector('#m #sched>h1'); if (h1) { h1.style.animation = 'pinr .35s ease both'; h1.style.animationDelay = (an ? 280 : 0) + 'ms' } document.querySelectorAll('#m .items>*,#m button[data-add]').forEach((e, i) => { e.style.animation = 'pinr .35s ease both'; e.style.animationDelay = ((an ? 280 : 0) + i * 80) + 'ms' }) }
}
const tp = t => t == 'คลาสรอง' || t == 'วิชารอง' ? 'คลาสรอง' : 'คลาสหลัก';
const fmtD = d => { const m = new Date(2026, 10, 16 + (wk - 1) * 7 + d); return `${m.getDate()}/${m.getMonth() + 1}/${m.getFullYear() + 543}` };
const card = x => `<div class="card${past(x) ? ' past' : ''}${x.cancel ? ' cx' : ''}" data-id="${x.id}"${past(x) || x.cancel ? '' : ` style="border-left-color:${scol(x.subject)}"`}>${x.cancel ? '<img class="cstamp" src="assets/cancel-stamp.png" alt="ยกเลิกคลาส">' : ''}<button class="rb" aria-label="แก้ไขรายการ">✎</button><div class="cl"><span class="badge">${esc(tp(x.type))}</span>
<div class="ln"><b>วิชา :</b> <span class="cxs">${esc(x.subject)}${x.major ? ` (เอก : ${esc(x.major)})` : ''}</span></div>${x.topic ? `<div class="ln"><b>หัวข้อ :</b> ${esc(x.topic)}</div>` : ''}
<div class="ln"><b>เวลา :</b> <span class="cxs">${esc(x.time) || '-'}</span></div><div class="ln"><b>วันที่ :</b> ${fmtD(x.day)}</div>
<div class="ln"><b>หมายเหตุ :</b> ${esc(x.note) || '-'}</div></div>
<div class="cr"><div class="ln"><b>สอนโดย :</b> ${esc(x.teacher) || '-'}</div><div class="ln"><b>สถานที่ :</b> ${esc(x.loc) || '-'}${x.loc ? `<button class="rtb" data-rt="${esc(x.loc)}">${IC.pin}<span>ดูเส้นทาง</span></button>` : ''}</div>
${x.imgs.length ? `<div class="thumbs">${x.imgs.map((s, i) => `<img src="${s}" alt="รูปสถานที่ ${i + 1}" onerror="imgErr(this)" data-zoom="${x.id}:${i}">`).join('')}</div>` : ''}</div></div>`;
const cardV2Old = x => `<div class="card" data-id="${x.id}"><div class="ch"><span class="badge">${esc(x.type || 'วิชาหลัก')}</span><span class="tc">สอนโดย : ${esc(x.teacher) || '-'}</span></div>
<div class="ln"><b>วิชา :</b> ${esc(x.subject)}</div>${x.topic ? `<div class="ln"><b>หัวข้อ :</b> ${esc(x.topic)}</div>` : ''}
<div class="ln"><b>เวลา :</b> ${esc(x.time) || '-'}</div><div class="ln"><b>สถานที่ :</b> ${esc(x.loc) || '-'}</div>
<div class="ln"><b>หมายเหตุ :</b> ${esc(x.note) || '-'}</div>
${x.imgs.length ? `<div class="thumbs">${x.imgs.map((s, i) => `<img src="${s}" alt="รูปสถานที่ ${i + 1}" onerror="imgErr(this)" data-zoom="${x.id}:${i}">`).join('')}</div>` : ''}</div>`;
const cardOld = x => `<div class="card" data-id="${x.id}"><div class="tm">${esc(x.time)}</div><div><div class="sj">${esc(x.subject)}${x.topic ? ' · ' + esc(x.topic) : ''}</div>
<div class="meta">สอนโดย ${esc(x.teacher) || '-'} · สถานที่ ${esc(x.loc) || '-'}</div>${x.note ? `<div class="note">หมายเหตุ: ${esc(x.note)}</div>` : ''}
${x.imgs.length ? `<div class="thumbs">${x.imgs.map((s, i) => `<img src="${s}" alt="รูปสถานที่ ${i + 1}" onerror="imgErr(this)" data-zoom="${x.id}:${i}">`).join('')}</div>` : ''}</div></div>`;

const nz = s => String(s == null ? '' : s).toLowerCase().replace(/\s+/g, '').replace(/\./g, ':');
const hayOf = (y, x) => { const d = new Date(2026, 10, 16 + ((x.wk || 3) - 1) * 7 + x.day); return nz([x.subject, x.major, x.topic, x.teacher, x.loc, x.note, x.time, tp(x.type), DAYS[x.day], 'วัน' + DAYS[x.day], 'ปี' + y, 'ชั้นปี' + y, 'ปีที่' + y, 'year' + y, 'สัปดาห์ที่' + x.wk, 'สัปดาห์' + x.wk, 'wk' + x.wk, 'week' + x.wk, d.getDate() + '/' + (d.getMonth() + 1) + '/' + (d.getFullYear() + 543), d.getDate() + MN[d.getMonth()]].join('|')) };
function search(t) {
    const raw = t; t = t.toLowerCase(); const all = []; for (let y = 1; y <= 7; y++)D[y].forEach(x => all.push([y, x, hayOf(y, x)]));
    const whole = nz(raw), toks = raw.split(/\s+/).filter(Boolean).map(nz);
    let r = all.filter(a => a[2].includes(whole));
    if (!r.length && toks.length > 1) r = all.filter(a => toks.every(k => a[2].includes(k)));
    r = r.map(a => [a[0], a[1]]);
    $('#m').innerHTML = `<h1>ผลการค้นหา “${esc(t)}”</h1><div class="sub">พบ ${r.length} รายการ</div>` + r.map(([y, x]) => `<div class="res" data-go="${y}" data-gw="${x.wk}"><b>สัปดาห์ที่ ${x.wk} · ปี ${y} · ${DAYS[x.day]} ${esc(x.time)}</b><div>${esc(x.subject)} ${esc(x.topic || x.major)} — ${esc(x.teacher)} (${esc(x.loc)})</div></div>`).join('')
}

function render() {
    document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.p == page));
    const q = $('#q').value.trim(); if (q) return search(q); page == 'home' ? home() : sched(); if (page == 'home' && homeAnim) { homeAnim = 0; document.querySelectorAll('#m>*').forEach((e, i) => { e.style.animation = 'pind .4s ease both'; e.style.animationDelay = (i * 90) + 'ms' }) }
}
function go(p) { page = p; if (p == 'schedule') tabAnim = 1; if (p == 'home') homeAnim = 1; location.hash = p; $('#q').value = ''; render() }
document.querySelectorAll('nav a').forEach(a => a.onclick = () => go(a.dataset.p));
$('#q').oninput = render;

const SUBJ = ['🦸‍♂️ แปลงกาย', '💀 ป้องกันตัวจากศาสตร์มืด', '🧹 การบิน', '🔷 อักษรรูน', '🧙‍♂️ เวทมนตร์คาถา', '⚗️ เล่นแร่แปรธาตุ', '🫖 ปรุงยา', '🦁 มักเกิ้ลศึกษา', '🌿 สมุนไพรศาสตร์', '🦎 สัตว์วิเศษวิทยา', '📜 ประวัติศาสตร์เวทมนตร์', '🔮 พยากรณ์ศาสตร์', '🔢 ตัวเลขมหัศจรรย์', '🌙 ดาราศาสตร์'];
let tmp = [];
const tm = () => { const on = isAs($('#f_subject').value); $('#f_major').style.display = $('#l_major').style.display = on ? '' : 'none' };
$('#f_subject').onchange = () => { tnew('subject'); tm(); tdel('subject') }; $('#f_teacher').onchange = () => { tnew('teacher'); tdel('teacher') };
const TEACHERS = ['Prof. Champius Serpentyne', 'Prof. Sylvan Amberline', 'Prof. Caroline Celeste Hestia', 'Prof. Aveline Capella Ravenshire', 'Prof. Eloise Serpentyne', 'Prof. Evelina Mireille Valen', 'Prof. Celestina White Chamberlain', 'Prof. Anais Selene De La Foret', 'Prof. Elise Selene De La Foret', 'Prof. Obsidrian Berkeley Leverett', 'Prof. Clint Alaric Gillard', 'Prof. Brett Weisenhorn', 'Prof. Pendragon Pesentria', 'Prof. Lokasunder De Gauvain', 'Prof. Maximilian Geminiolus', 'Prof. Matthew David William', 'Prof. Liliane Renée Blanchet', 'Prof. Sintier De Lunala', 'Prof. Alaric Greewell Haywood', 'Prof. Grant May Starr', 'Prof. Elody Moon Alberius', 'Prof. Chul Kim', 'Prof. Equinoctes Earnest Powell', 'Prof. Estelle Khione Chernyavskaya', 'Prof. Lythius Ivanov Zirkov', 'Prof. Mimimo Lumine Kaze']; const NEWT = TEACHERS.slice(13, 19), NEWT2 = TEACHERS.slice(19);
const OKEY = 'slyth-opts', EMP = { subject: '— เลือกวิชา —', teacher: '— ไม่ระบุ —' }; let OPTS = { subject: [...SUBJ], teacher: [...TEACHERS] };
try { const o = JSON.parse(localStorage.getItem(OKEY)); if (o && o.subject && o.teacher) OPTS = o; else['subject', 'teacher'].forEach(k => Object.values(D).flat().forEach(x => { const v = x[k]; if (v && !OPTS[k].includes(v)) OPTS[k].push(v) })) } catch (er) { }
const saveOpts = () => { try { localStorage.setItem(OKEY, JSON.stringify(OPTS)) } catch (er) { } }; try { if (!localStorage.getItem('slyth-t2')) { NEWT.forEach(n => { if (!OPTS.teacher.includes(n)) OPTS.teacher.push(n) }); saveOpts(); localStorage.setItem('slyth-t2', '1') } } catch (er) { } try { if (!localStorage.getItem('slyth-t3')) { NEWT2.forEach(n => { if (!OPTS.teacher.includes(n)) OPTS.teacher.push(n) }); saveOpts(); localStorage.setItem('slyth-t3', '1') } } catch (er) { } try { if (!localStorage.getItem('slyth-t4')) { const fx = s => /เวทมนตร์ดาราศาสตร์/.test(s) ? '🧙‍♂️ เวทมนตร์คาถา' : /^🧙\s*แปลงกาย/.test(s) ? '🦸‍♂️ แปลงกาย' : s; OPTS.subject = [...new Set(OPTS.subject.map(fx))]; saveOpts(); Object.values(D).flat().forEach(x => { x.subject = fx(x.subject) }); save(); localStorage.setItem('slyth-t4', '1') } } catch (er) { }
const fillSel = (k, cur) => { const l = OPTS[k].slice(); if (cur && !l.includes(cur)) l.push(cur); $('#f_' + k).innerHTML = `<option value="">${EMP[k]}</option><option value="__new">＋ เพิ่ม</option>` + l.map(s => `<option>${esc(s)}</option>`).join('') };
const tdel = k => { $('#f_' + k + '_del').style.display = 'none'; cdRefresh(k) }; const tdelOld = k => { const s = $('#f_' + k), b = $('#f_' + k + '_del'); const show = s.style.display != 'none' && s.value && s.value != '__new' && OPTS[k].includes(s.value); b.style.display = show ? 'inline-block' : 'none'; b.textContent = 'ลบ'; delete b.dataset.c; s.classList.toggle('hasdel', !!show) };
['subject', 'teacher'].forEach(k => { $('#f_' + k + '_del').onclick = () => { const s = $('#f_' + k), b = $('#f_' + k + '_del'); if (!b.dataset.c) { b.dataset.c = 1; b.textContent = 'ยืนยัน?'; return } OPTS[k] = OPTS[k].filter(v => v !== s.value); saveOpts(); fillSel(k, ''); s.value = ''; tnew(k); if (k == 'subject') tm(); tdel(k) } });
const tnew = k => { const e = $('#f_' + k + '_new'); e.style.display = $('#f_' + k).value == '__new' ? '' : 'none'; if (e.style.display === '') e.focus() };
function openEd(item, day) {
    editing = item; tmp = item ? [...item.imgs] : [];
    cdOpen = ''; fillSel('subject', item && item.subject); fillSel('teacher', item && item.teacher);
    $('#f_day').innerHTML = DAYS.map((d, i) => `<option value="${i}">${d}</option>`).join('');
    $('#et').textContent = item ? (page == 'home' ? 'แก้ไขวิชารายสัปดาห์' : 'แก้ไขรายการ') : 'เพิ่มรายการ';
    $('#f_day').value = item ? item.day : day;
    ['time', 'subject', 'topic', 'teacher', 'loc', 'note'].forEach(k => $('#f_' + k).value = item ? item[k] : ''); $('#f_major').value = item ? item.major || '' : ''; tm();['subject', 'teacher'].forEach(k => { $('#f_' + k + '_new').value = ''; tnew(k) });
    $('#f_years').innerHTML = [1, 2, 3, 4, 5, 6, 7].map(y => `<label class="yc"><input type="checkbox" value="${y}" ${y == year ? 'checked' : ''}>ปี ${y}</label>`).join('');
    $('#f_cancel').checked = !!(item && item.cancel); $('#cxrow').style.display = item ? '' : 'none'; $('#f_type').value = tp(item && item.type);['type', 'topic', 'teacher', 'loc', 'note'].forEach(k => { const e = $('#f_' + k); e.style.display = ''; e.previousElementSibling.style.display = '' }); $('#pv').style.display = '';
    $('#f_rep').innerHTML = `<option value="one">เฉพาะสัปดาห์ที่ ${wk}</option><option value="all">ทุกสัปดาห์ ตั้งแต่สัปดาห์ที่ ${wk} ถึง 15</option>`; $('#f_rep').style.display = item ? 'none' : ''; $('#f_rep').previousElementSibling.style.display = item ? 'none' : '';
    $('#b_del').style.display = item ? '' : 'none'; $('#b_del').textContent = 'ลบ'; delete $('#b_del').dataset.c; pv();
    if (item && page == 'home') { ['type', 'topic', 'teacher', 'loc', 'note', 'major'].forEach(k => { const e = $('#f_' + k); e.style.display = 'none'; e.previousElementSibling.style.display = 'none' }); $('#pv').style.display = 'none' }
    ['subject', 'teacher'].forEach(tdel); $('#ed').classList.add('on')
}
function pv() { $('#pv').innerHTML = tmp.map(s => `<div><img src="${s}"></div>`).join('') }
$('#pv').onclick = e => { if (e.target.dataset.rm != null) { tmp.splice(e.target.dataset.rm, 1); pv() } };
const PK = 'slyth-places'; let PL = null; try { PL = JSON.parse(localStorage.getItem(PK)) } catch (er) { }
if (!Array.isArray(PL)) PL = [{ id: 1, name: "ห้องใต้ดิน 3", img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMjAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMwZjJhMWEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMyZjllNTUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0idXJsKCNnKSIvPjx0ZXh0IHg9IjE1MCIgeT0iMTI1IiBmb250LXNpemU9IjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7wn5Wv77iPPC90ZXh0Pjwvc3ZnPg==" }, { id: 2, name: "หอดูดาว", img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMjAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMxMDE2MmIiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0YTVhOWEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0idXJsKCNnKSIvPjx0ZXh0IHg9IjE1MCIgeT0iMTI1IiBmb250LXNpemU9IjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7wn5StPC90ZXh0Pjwvc3ZnPg==" }, { id: 3, name: "เรือนกระจก", img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMjAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMxMjMwMWYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM3ZmE4NmEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0idXJsKCNnKSIvPjx0ZXh0IHg9IjE1MCIgeT0iMTI1IiBmb250LXNpemU9IjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7wn4y/PC90ZXh0Pjwvc3ZnPg==" }];
const savePL = () => { try { localStorage.setItem(PK, JSON.stringify(PL)) } catch (er) { toast('พื้นที่เก็บข้อมูลเต็ม ลองลดจำนวนรูป') } };
let paImg = '';
let plDel = false, plPick = -1, paEdit = -1; const plSel = new Set();
const plUi = () => { const pk = !plDel && PL[plPick]; $('#pl_crow').style.display = pk ? '' : 'none'; $('#pl_ct').textContent = pk ? `เลือก “${pk.name}” ใช่ไหม?` : ''; $('#pl_drow').style.display = plDel ? '' : 'none'; document.querySelector('#pl .row:not(#pl_drow)').style.display = (plDel || pk) ? 'none' : ''; $('#pl_add').style.display = plDel ? 'none' : ''; $('#pl_mode').style.display = plDel ? 'none' : ''; const b = $('#pl_dd'); b.textContent = `ลบที่เลือก (${plSel.size})`; b.disabled = !plSel.size; delete b.dataset.c; $('#pl_all').textContent = PL.length && plSel.size == PL.length ? 'ยกเลิกเลือกทั้งหมด' : 'เลือกทั้งหมด' };
const renderPL = () => { const cn = $('#f_loc').value, ci = tmp[0]; $('#pgrid').innerHTML = PL.length ? PL.map((p, i) => `<div class="pc${!plDel && p.name == cn && p.img == ci ? ' sel' : ''}${!plDel && plPick == i ? ' pend' : ''}${plDel && plSel.has(p.id) ? ' chk' : ''}" data-pi="${i}">${plDel ? '<span class="pk">✓</span>' : `<span class="pe" data-pe="${i}" role="button" aria-label="แก้ไขสถานที่">✎</span>`}<img src="${p.img}" alt=""><div>${esc(p.name)}</div></div>`).join('') : '<div class="empty" style="grid-column:1/-1">ยังไม่มีสถานที่ กด ＋ เพิ่มสถานที่</div>'; plUi() };
$('#f_loc').onclick = () => { plDel = false; plPick = -1; plSel.clear(); renderPL(); $('#pl').classList.add('on') };
$('#pgrid').onclick = e => { const pe = e.target.closest('[data-pe]'); if (pe) { openPA(+pe.dataset.pe); return } const c = e.target.closest('[data-pi]'); if (!c) return; const p = PL[+c.dataset.pi]; if (plDel) { plSel.has(p.id) ? plSel.delete(p.id) : plSel.add(p.id); renderPL(); return } plPick = +c.dataset.pi; renderPL() };
$('#pl_cy').onclick = () => { const p = PL[plPick]; if (!p) return; $('#f_loc').value = p.name; tmp = [p.img]; pv(); plPick = -1; $('#pl').classList.remove('on') };
$('#pl_cn').onclick = () => { plPick = -1; renderPL() };
function openPA(i) { const p = PL[i]; if (!p) return; paEdit = i; paImg = p.img; $('#pa_t').textContent = 'แก้ไขสถานที่'; $('#pa_pv').innerHTML = `<div><img src="${paImg}"></div>`; $('#pa_name').value = p.name; $('#pa_route').value = p.route || ''; paR = [...(p.rimgs || [])]; paRv(); $('#pa').classList.add('on') }
let rtBack = '', paR = [];
const paRv = () => { $('#pa_rv').innerHTML = paR.map((s, i) => `<div><img src="${s}" alt=""><span data-rrm="${i}" role="button" aria-label="ลบรูป">✕</span></div>`).join('') };
$('#pa_rv').onclick = e => { const r = e.target.closest('[data-rrm]'); if (r) { paR.splice(+r.dataset.rrm, 1); paRv() } };
$('#pa_radd').onclick = () => { $('#pa_rfile').value = ''; $('#pa_rfile').click() };
$('#pa_rfile').onchange = async e => { const fs = [...e.target.files]; for (const f of fs) paR.push(await shrink(f)); paRv() };
function carHTML(p) { const L = p ? ((p.rimgs && p.rimgs.length) ? p.rimgs : (p.img ? [p.img] : [])) : []; if (!L.length) return ''; return `<div class="car"><div class="ctr" data-n="${L.length}">${L.map((s, i) => `<img src="${s}" alt="รูปเส้นทาง ${i + 1}">`).join('')}</div>${L.length > 1 ? `<button class="cb cbp" data-cn="-1" aria-label="ก่อนหน้า">‹</button><button class="cb cbn" data-cn="1" aria-label="ถัดไป">›</button><span class="ccn">1 / ${L.length}</span>` : ''}</div>` }
$('#rt_b').onclick = e => { const b = e.target.closest('[data-cn]'); if (b) { const tr = b.parentNode.querySelector('.ctr'); tr.scrollBy({ left: +b.dataset.cn * tr.clientWidth, behavior: 'smooth' }); return } const im = e.target.closest('.ctr img'); if (im) { lbL = [...im.parentNode.children].map(x => x.src); lbShow([...im.parentNode.children].indexOf(im)); $('#lb').classList.add('on') } };
$('#rt_b').addEventListener('scroll', e => { const t = e.target; if (!t.classList || !t.classList.contains('ctr')) return; const c = t.parentNode.querySelector('.ccn'); if (c) c.textContent = (Math.round(t.scrollLeft / t.clientWidth) + 1) + ' / ' + t.dataset.n }, true);
function openRT(name) {
    const i = PL.findIndex(p => p.name == name), p = PL[i]; const steps = ((p && p.route) || '').split(/\r?\n/).map(s => s.trim().replace(/^\d+[.)]\s*/, '')).filter(Boolean);
    $('#rt_t').textContent = 'เส้นทางไป ' + name;
    $('#rt_b').innerHTML = carHTML(p) + (steps.length ? `<ol>${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : '<div class="rnone">ยังไม่มีเส้นทางสำหรับที่นี่' + (p && EDIT ? ' · กด “แก้ไขเส้นทาง” เพื่อเพิ่ม' : '') + '</div>');
    $('#rt_ed').dataset.i = i; $('#rt_ed').style.display = p ? '' : 'none'; $('#rt').classList.add('on')
}
$('#rt_x').onclick = () => $('#rt').classList.remove('on');
$('#rt_ed').onclick = () => { rtBack = $('#rt_t').textContent.replace('เส้นทางไป ', ''); $('#rt').classList.remove('on'); openPA(+$('#rt_ed').dataset.i) };
$('#pa_chg').onclick = () => { $('#pa_file').value = ''; $('#pa_file').click() };
$('#pl_none').onclick = () => { $('#f_loc').value = ''; tmp = []; pv(); $('#pl').classList.remove('on') };
$('#pl_close').onclick = () => $('#pl').classList.remove('on');
$('#pl_mode').onclick = () => { plDel = true; plPick = -1; plSel.clear(); renderPL() };
$('#pl_dc').onclick = () => { plDel = false; plSel.clear(); renderPL() };
$('#pl_all').onclick = () => { if (plSel.size == PL.length) plSel.clear(); else PL.forEach(p => plSel.add(p.id)); renderPL() };
$('#pl_dd').onclick = () => { const b = $('#pl_dd'); if (!plSel.size) return; if (!b.dataset.c) { b.dataset.c = 1; b.textContent = `ยืนยันลบ ${plSel.size} แห่ง?`; return } PL = PL.filter(p => !plSel.has(p.id)); savePL(); plSel.clear(); plDel = false; renderPL() };
$('#pl_add').onclick = () => { paEdit = -1; $('#pa_file').value = ''; $('#pa_file').click() };
$('#pa_file').onchange = async e => { const f = e.target.files[0]; if (!f) return; paImg = await shrink(f); $('#pa_pv').innerHTML = `<div><img src="${paImg}"></div>`; if (paEdit < 0) { $('#pa_name').value = ''; $('#pa_route').value = ''; paR = []; paRv(); $('#pa_t').textContent = 'เพิ่มสถานที่' } $('#pa').classList.add('on'); setTimeout(() => $('#pa_name').focus(), 50) };
$('#pa_cancel').onclick = () => { $('#pa').classList.remove('on'); paImg = ''; paEdit = -1; if (rtBack) { const b = rtBack; rtBack = ''; openRT(b) } };
$('#pa_save').onclick = () => { const n = $('#pa_name').value.trim(); if (!n) { toast('กรุณากรอกชื่อสถานที่'); return } if (paEdit >= 0 && PL[paEdit]) { const on = PL[paEdit].name, oi = PL[paEdit].img; for (let y = 1; y <= 7; y++)D[y].forEach(x => { if (x.loc == on) { x.loc = n; x.imgs = (x.imgs || []).map(s => s == oi ? paImg : s) } }); save(); if ($('#f_loc').value == on) { $('#f_loc').value = n; tmp = tmp.map(s => s == oi ? paImg : s); pv() } PL[paEdit].name = n; PL[paEdit].img = paImg; PL[paEdit].route = $('#pa_route').value.trim(); PL[paEdit].rimgs = [...paR]; toast('แก้ไขสถานที่แล้ว') } else PL.push({ id: Date.now(), name: n, img: paImg, route: $('#pa_route').value.trim(), rimgs: [...paR] }); paEdit = -1; savePL(); $('#pa').classList.remove('on'); paImg = ''; renderPL(); render(); if (rtBack) { rtBack = ''; openRT(n) } };
const shrink = f => new Promise(res => { const r = new FileReader(); r.onload = () => { const i = new Image(); i.onload = () => { const k = Math.min(1, 1000 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * k; c.height = i.height * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .72)) }; i.src = r.result }; r.readAsDataURL(f) });
$('#b_cancel').onclick = () => $('#ed').classList.remove('on');
$('#b_save').onclick = () => {
    const o = { day: +$('#f_day').value, type: $('#f_type').value, imgs: tmp };['time', 'subject', 'topic', 'teacher', 'loc', 'note'].forEach(k => o[k] = $('#f_' + k).value.trim());
    if (o.subject == '__new') { o.subject = $('#f_subject_new').value.trim(); if (o.subject && !OPTS.subject.includes(o.subject)) { OPTS.subject.push(o.subject); saveOpts() } } if (o.teacher == '__new') { o.teacher = $('#f_teacher_new').value.trim(); if (o.teacher && !OPTS.teacher.includes(o.teacher)) { OPTS.teacher.push(o.teacher); saveOpts() } }
    if (!o.subject) { toast('กรุณาใส่ชื่อวิชา'); return }
    o.major = isAs(o.subject) ? $('#f_major').value : ''; o.cancel = editing ? $('#f_cancel').checked : false;
    const ys = [...document.querySelectorAll('#f_years input:checked')].map(i => +i.value);
    if (!ys.length) { toast('กรุณาเลือกชั้นปีอย่างน้อย 1 ชั้นปี'); return }
    const ws = editing ? [editing.wk] : ($('#f_rep').value == 'all' ? Array.from({ length: 16 - wk }, (_, i) => wk + i) : [wk]);
    if (editing) { if (ys.includes(year)) Object.assign(editing, o); else D[year] = D[year].filter(x => x !== editing) }
    let cn = 0; ys.forEach(y => ws.forEach(w => { if (y != year || !editing) D[y].push({ id: Date.now() + (cn++), ...o, wk: w, imgs: [...tmp] }) }));
    save(); $('#ed').classList.remove('on'); render()
};
$('#b_del').onclick = () => { const b = $('#b_del'); if (!b.dataset.c) { b.dataset.c = 1; b.textContent = 'ยืนยันลบ?'; return } D[year] = D[year].filter(x => x !== editing); save(); $('#ed').classList.remove('on'); render() };

let sc = 1, px = 0, py = 0, drag = null;
const tf = () => $('#lbi').style.transform = `translate(${px}px,${py}px) scale(${sc})`;
const zset = v => { sc = Math.max(.5, Math.min(6, v)); tf() };
$('#zi').onclick = () => zset(sc * 1.3); $('#zo').onclick = () => zset(sc / 1.3); $('#zr').onclick = () => { sc = 1; px = py = 0; tf() };
let lbL = [], lbN = 0;
const lbUi = () => { const m = lbL.length > 1; $('#lbp').classList.toggle('off', !m || lbN <= 0); $('#lbnx').classList.toggle('off', !m || lbN >= lbL.length - 1); $('#lbcnt').textContent = m ? (lbN + 1) + ' / ' + lbL.length : '' };
const lbShow = n => { lbN = Math.max(0, Math.min(lbL.length - 1, n)); sc = 1; px = py = 0; tf(); $('#lbi').src = lbL[lbN]; lbUi() };
$('#lbp').onclick = e => { e.stopPropagation(); lbShow(lbN - 1) }; $('#lbnx').onclick = e => { e.stopPropagation(); lbShow(lbN + 1) };
$('#zc').onclick = () => { const tr = document.querySelector('#rt.on .ctr'); if (tr && lbL.length > 1) tr.scrollTo({ left: lbN * tr.clientWidth }); $('#lb').classList.remove('on'); lbL = []; lbUi() };
addEventListener('keydown', e => { if (!$('#lb').classList.contains('on') || lbL.length < 2) return; if (e.key == 'ArrowLeft') lbShow(lbN - 1); if (e.key == 'ArrowRight') lbShow(lbN + 1) });
let lsx = 0, lsy = 0; $('#lb').addEventListener('touchstart', e => { lsx = e.touches[0].clientX; lsy = e.touches[0].clientY }, { passive: true }); $('#lb').addEventListener('touchend', e => { if (sc > 1 || lbL.length < 2 || e.target.closest('.lbc')) return; const dx = e.changedTouches[0].clientX - lsx, dy = e.changedTouches[0].clientY - lsy; if (Math.abs(dx) > 60 && Math.abs(dy) < 60) lbShow(lbN + (dx < 0 ? 1 : -1)) }, { passive: true });
$('#lb').onwheel = e => { e.preventDefault(); zset(sc * (e.deltaY < 0 ? 1.15 : .87)) };
$('#lbi').onmousedown = e => { drag = [e.clientX - px, e.clientY - py]; e.preventDefault() };
onmousemove = e => { if (drag) { px = e.clientX - drag[0]; py = e.clientY - drag[1]; tf() } }; onmouseup = () => drag = null;
$('#lbi').ondblclick = () => zset(sc > 1 ? 1 : 2.5);

$('#m').onclick = async e => {
    const t = e.target; const md = t.closest('[data-md]'); if (t.closest('#nbtn')) { openNM(); return } if (md) { mdi = +md.dataset.md; return render() }
    if (wOpen && !t.closest('.wpick')) { wOpen = 0; render() }
    if (t.closest('[data-wm]')) { wOpen = wOpen ? 0 : 1; return render() }
    if (t.dataset.wk) { wk = +t.dataset.wk; wOpen = 0; return render() }
    const stz = t.closest('[data-star]'); if (stz) { const y = +stz.dataset.star; MY = MY == y ? 0 : y; try { localStorage.setItem('slyth-my', MY) } catch (er) { } render(); if (MY == y) document.querySelectorAll('#m [data-star="' + y + '"]').forEach(s => s.classList.add('spop')); return }
    if (hyOpen && !t.closest('.ypick')) { hyOpen = 0; render() }
    const hyi = t.closest('[data-hy]'); if (hyi) { hy = +hyi.dataset.hy; hyOpen = 0; return render() }
    if (t.closest('[data-hym]')) { hyOpen = hyOpen ? 0 : 1; return render() }
    if (t.dataset.nd) { noticeDel = 1; return render() }
    if (t.dataset.ndn) { noticeDel = 0; return render() }
    if (t.dataset.ndy) { NT = ''; noticeDel = 0; try { localStorage.setItem('slyth-notice', '') } catch (er) { } return render() }
    if (t.dataset.ne) { noticeEd = 1; return render() }
    if (t.dataset.nc) { noticeEd = 0; return render() }
    if (t.dataset.ns) { NT = $('#ntx').value.trim(); try { localStorage.setItem('slyth-notice', NT) } catch (er) { } noticeEd = 0; return render() }
    if (fOpen && !t.closest('.pills')) { fOpen = 0; render() }
    if (t.closest('[data-fm]')) { fOpen = fOpen ? 0 : 1; return render() }
    const fp = t.closest('[data-fl]'); if (fp) { flt = fp.dataset.fl; fOpen = 0; return render() }
    if (t.dataset.w) { wk = Math.min(15, Math.max(1, wk + +t.dataset.w)); return render() }
    if (t.dataset.cp) { const src = wk - 1; if (t.dataset.arm) { delete t.dataset.arm; let n = 0; for (let y = 1; y <= 7; y++)D[y].filter(x => x.wk == src).forEach(x => D[y].push({ ...x, id: Date.now() + (n++), wk, imgs: [...x.imgs] })); save(); render() } else { t.dataset.arm = 1; const o = t.textContent; t.textContent = 'กดอีกครั้งเพื่อยืนยัน'; setTimeout(() => { delete t.dataset.arm; t.textContent = o }, 3000) } return }
    if (yOpen && !t.closest('.ytabs')) { yOpen = 0; render() }
    if (t.closest('[data-ym]') && !t.closest('[data-star]')) { yOpen = yOpen ? 0 : 1; return render() }
    if (t.dataset.y) { year = +t.dataset.y; yOpen = 0; return render() }
    if (t.dataset.d != null) { dayi = +t.dataset.d; return render() }
    if (t.dataset.add != null) return EDIT ? openEd(null, +t.dataset.add) : 0;
    const rs = t.closest('.res'); if (rs) { year = +rs.dataset.go; wk = +rs.dataset.gw; page = 'schedule'; $('#q').value = ''; return render() }
    const rtb = t.closest('[data-rt]'); if (rtb) { openRT(rtb.dataset.rt); return }
    if (t.dataset.zoom) { const [id, i] = t.dataset.zoom.split(':'), x = D[year].find(v => v.id == id); sc = 1; px = py = 0; tf(); $('#lbi').src = x.imgs[i]; $('#lb').classList.add('on'); return }
    if (t.id == 'exp_home') { t.textContent = 'กำลังสร้างรูป…'; try { const w = document.createElement('div'); w.className = 'xp'; w.style.cssText = 'position:fixed;left:-9999px;top:0;width:1200px;padding:16px;background:var(--bg)'; w.innerHTML = `<h1 style="margin-bottom:4px">ตารางเรียนรวมทุกชั้นปี · สัปดาห์ที่ ${wk}</h1><div class="sub">${rng()}</div>` + document.querySelector('.wrap').innerHTML; w.querySelectorAll('.addc,.star').forEach(e => e.remove()); document.body.appendChild(w); const c = await html2canvas(w, { backgroundColor: getComputedStyle(document.body).backgroundColor, scale: 2 }); w.remove(); showImg(c.toDataURL('image/png')) } catch (err) { toast('ส่งออกไม่สำเร็จ') } t.textContent = 'บันทึกตาราง'; return }
    if (t.id == 'exp') { t.textContent = 'กำลังสร้างรูป…'; try { const w = document.createElement('div'); w.className = 'xp'; w.style.cssText = 'position:fixed;left:-9999px;top:0;width:900px;padding:16px;background:var(--bg)'; w.innerHTML = `<h1 style="margin-bottom:12px">ตารางเรียน ชั้นปี ${year} · สัปดาห์ที่ ${wk} (${rng()})</h1>` + DAYS.map((dn, d) => { const l = D[year].filter(x => x.day == d && x.wk == wk).sort(sortT); return `<div class="day"><div class="dn">${dn}</div><div class="items">${l.length ? l.map(card).join('') : '<div class="empty">ไม่มีเรียน</div>'}</div></div>` }).join(''); document.body.appendChild(w); const c = await html2canvas(w, { backgroundColor: getComputedStyle(document.body).backgroundColor, scale: 2 }); w.remove(); showImg(c.toDataURL('image/png')) } catch (err) { toast('ส่งออกไม่สำเร็จ') } t.textContent = 'บันทึกตาราง'; return }
    if (t.dataset.ac) { if (!EDIT) return; const [ay, ad] = t.dataset.ac.split(':'); year = +ay; return openEd(null, +ad) }
    const ch = t.closest('.chip'); if (ch && ch.dataset.id) { year = +ch.dataset.y; const it = D[year].find(v => v.id == ch.dataset.id); if (it) dayi = it.day; return go('schedule') }
    const c = t.closest('.card'); if (c && EDIT) openEd(D[year].find(v => v.id == c.dataset.id))
};
$('#m').onchange = e => { if (e.target.id == 'wsel') { wk = +e.target.value; render() } };
let hy = 0, hyOpen = 0; const YS = () => hy ? [hy] : [1, 2, 3, 4, 5, 6, 7];
const STARB = y => `<span class="tstar${y == MY ? ' fav' : ''}" data-star="${y}" role="button" title="ตั้งเป็นปีของฉัน" aria-label="ตั้งชั้นปี ${y} เป็นปีของฉัน">${IC.star}</span>`;
let EDIT = 0, mdi = -1, flt = '', noticeEd = 0, noticeDel = 0, wOpen = 0, fOpen = 0, yOpen = 0, tabAnim = 1, homeAnim = 1, lastSig = '', NT = '', MY = 0; try { NT = localStorage.getItem('slyth-notice') || ''; MY = +localStorage.getItem('slyth-my') || 0 } catch (er) { }
const scol = s => ['#2f9e55', '#4fb3a5', '#b8c2bc', '#c9b97a', '#7fa86a', '#6c8fb0'][(SUBJ.includes(s) ? SUBJ.indexOf(s) : [...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0)) % 6];
const yp = () => `<div class="ypick"><div class="ybtn${hy ? ' on' : ' ns'}" data-hym="1" role="button" aria-haspopup="listbox" aria-expanded="${hyOpen ? 'true' : 'false'}">${hy ? STARB(hy) : ''}<span>${hy ? 'ชั้นปี ' + hy : 'ทุกชั้นปี'}</span><span class="ycv${hyOpen ? ' up' : ''}">${IC.chev}</span></div>${hyOpen ? `<div class="ymenu" role="listbox"><div class="yi${hy ? '' : ' on'}" data-hy="0"><span class="ysp"></span><span class="yl">ทุกชั้นปี</span></div>${[1, 2, 3, 4, 5, 6, 7].map(y => `<div class="yi${y == hy ? ' on' : ''}" data-hy="${y}">${STARB(y)}<span class="yl">ชั้นปี ${y}</span></div>`).join('')}</div>` : ''}</div>`;
const pills = () => { const used = [...new Set(Object.values(D).flat().filter(x => x.wk == wk).map(x => x.subject))]; const ss = SUBJ.filter(s => used.includes(s)).concat(used.filter(s => s && !SUBJ.includes(s))); const all = ['', ...ss]; if (flt && !all.includes(flt)) all.push(flt); return `<div class="pills">${yp()}${(fOpen ? all : [flt]).map((s, i) => { const cur = s == flt; return `<span class="pill${cur ? ' on' : ' pop'}" ${cur ? 'data-fm="1"' : `data-fl="${esc(s)}"`} style="${s ? '--c:' + scol(s) + ';' : ''}${cur ? '' : 'animation-delay:' + i * 45 + 'ms'}">${s ? esc(s) : 'วิชาทั้งหมด'}${cur ? `<span class="pcv${fOpen ? ' open' : ''}">${IC.right}</span>` : ''}</span>` }).join('')}</div>` };
const nb = () => noticeEd ? `<div class="nt"><textarea id="ntx" rows="3">${esc(NT)}</textarea><div class="row"><button class="ghost" data-nc="1">ยกเลิก</button><button data-ns="1">บันทึก</button></div></div>` : NT ? `<div class="nt"><div class="tx">📌 ${esc(NT)}</div><div class="nbtn">${noticeDel ? '<button class="ghost del" data-ndy="1">ยืนยันลบ</button><button class="ghost" data-ndn="1">ยกเลิก</button>' : '<button class="ghost" data-ne="1">แก้ไขประกาศ</button><button class="ghost del" data-nd="1">ลบประกาศ</button>'}</div></div>` : `<button class="ghost" data-ne="1" style="margin-bottom:14px">+ เพิ่มประกาศ</button>`;
const nxb = () => { if (!MY) return '☆ กดดาวที่ชั้นปีของคุณในหน้าตารางเรียน เพื่อดูคลาสถัดไปของปีนั้น'; const n = new Date(), now = dnum(n) * 1440 + n.getHours() * 60 + n.getMinutes(); let b = null; D[MY].forEach(x => { if (x.cancel) return; const m = String(x.time).match(/(\d{1,2})[:.](\d{2})/); if (!m) return; const h = +m[1], st = (((x.wk || 3) - 1) * 7 + x.day) * 1440 + (h < 5 ? h + 24 : h) * 60 + +m[2]; if (st > now && (!b || st < b.st)) b = { x, st } }); if (!b) return `⏰ ปี ${MY}: ไม่มีคลาสถัดไป`; const d = b.st - now, dd = Math.floor(d / 1440), hh = Math.floor(d % 1440 / 60); return `⏰ คลาสถัดไป (ปี ${MY}) : <b>${esc(b.x.subject)}${b.x.major ? ` (เอก : ${esc(b.x.major)})` : ''}</b> · ${DAYS[b.x.day]} ${esc(b.x.time)} · อีก ${dd ? dd + ' วัน ' : ''}${hh} ชม. ${d % 60} นาที` };
const nxm = () => `<span>${nxb()}</span><span>${nxb()}</span>`; const nxt = () => `<div class="nx" id="nx"><div class="mq">${nxm()}</div></div>`;
const nbx = () => NT ? `<div class="nt" style="border:0;background:none;padding:0;margin:0 0 12px"><div class="tx" style="margin:0">📌 ${esc(NT)}</div></div>` : '';
function openNM() { $('#nm_t').textContent = NT ? 'แก้ไขปักหมุด' : 'เพิ่มปักหมุด'; $('#nm_x').value = NT; const b = $('#nm_del'); b.style.display = NT ? '' : 'none'; b.textContent = 'ลบ'; delete b.dataset.c; $('#nm').classList.add('on'); setTimeout(() => $('#nm_x').focus(), 50) }
$('#nm_cancel').onclick = () => $('#nm').classList.remove('on');
$('#nm_save').onclick = () => { const v = $('#nm_x').value.trim(); if (!v) { toast('กรุณาพิมพ์ข้อความประกาศ'); return } NT = v; try { localStorage.setItem('slyth-notice', NT) } catch (er) { } $('#nm').classList.remove('on'); toast('บันทึกประกาศแล้ว'); render() };
$('#nm_del').onclick = () => { const b = $('#nm_del'); if (!b.dataset.c) { b.dataset.c = 1; b.textContent = 'ยืนยันลบ?'; return } NT = ''; try { localStorage.setItem('slyth-notice', '') } catch (er) { } $('#nm').classList.remove('on'); toast('ลบประกาศแล้ว'); render() };
setInterval(() => { const e = $('#nx .mq'); if (e) e.innerHTML = nxm() }, 30000);
const lg = document.querySelector('.logo'); lg.style.cursor = 'pointer'; lg.onclick = () => { go('home'); window.scrollTo(0, 0) };
$('#m').oncontextmenu = e => { const ch = e.target.closest('.chip'); if (EDIT && ch && ch.dataset.id) { e.preventDefault(); year = +ch.dataset.y; openEd(D[year].find(v => v.id == ch.dataset.id)) } };
if (MY) year = MY; if (location.hash == '#schedule' || (MY && !location.hash)) page = 'schedule';
render();
const ctxm = document.createElement('div'); ctxm.id = 'ctxm'; document.body.appendChild(ctxm);
const ctxHide = () => { ctxm.style.display = 'none' };
const ctxShow = (x, y, html) => { ctxm.innerHTML = html; ctxm.style.display = 'block'; ctxm.style.left = Math.max(8, Math.min(x, innerWidth - 230)) + 'px'; ctxm.style.top = Math.max(8, Math.min(y, innerHeight - 140)) + 'px' };
['subject', 'teacher'].forEach(k => { $('#f_' + k).addEventListener('contextmenu', e => { const v = $('#f_' + k).value; if (!v || v == '__new' || !OPTS[k].includes(v)) return; e.preventDefault(); ctxm.dataset.k = k; ctxm.dataset.v = v; ctxShow(e.clientX, e.clientY, `<div class="cx-t">${esc(v)}</div><button class="del" data-cx="del">ลบ</button><button class="ghost" data-cx="no">ยกเลิก</button>`) }) });
ctxm.onclick = e => {
    const a = e.target.dataset.cx; if (!a) return; const k = ctxm.dataset.k, v = ctxm.dataset.v;
    if (a == 'del') { ctxm.innerHTML = `<div class="cx-t">ยืนยันลบ “${esc(v)}” หรือไม่?</div><button class="del" data-cx="yes">ยืนยันลบ</button><button class="ghost" data-cx="no">ยกเลิก</button>`; return }
    if (a == 'yes') { OPTS[k] = OPTS[k].filter(x => x !== v); saveOpts(); const cu = $('#f_' + k).value, kp = cu == v ? '' : cu; fillSel(k, kp); $('#f_' + k).value = kp; tnew(k); if (k == 'subject') tm(); cdRefresh(k) }
    ctxHide()
};
document.addEventListener('mousedown', e => { if (!ctxm.contains(e.target)) ctxHide() });
addEventListener('scroll', ctxHide, true);
let cdOpen = ''; const cdQ = { subject: '', teacher: '' };
const cdRefresh = k => {
    const sel = $('#f_' + k), cd = $('#cd_' + k); if (!cd) return; cd.style.display = sel.style.display == 'none' ? 'none' : ''; const cur = sel.options[sel.selectedIndex];
    if (cdOpen != k) cdQ[k] = ''; const SV = '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>', op = cdOpen == k;
    cd.innerHTML = `<div class="cd-b${op ? ' open' : ''}">${op ? `<span class="cd-s">${SV}<input class="cd-q" type="text" autocomplete="off" placeholder="${k == 'subject' ? 'ค้นหาวิชา' : 'ค้นหาชื่อผู้สอน'}" value="${esc(cdQ[k])}"></span>` : `<span>${esc(cur ? cur.text : '')}</span>`}<span class="cd-r">${op ? '' : `<span class="cd-sv" title="ค้นหา">${SV}</span>`}</span></div>` + (op ? `<div class="cd-l"><div class="cd-sc">${cdItems(k)}</div>${cdAdd(k)}</div>` : ''); if (op && focusQ) { focusQ = 0; const q = cd.querySelector('.cd-q'); if (q) q.focus() }
};
let focusQ = 0; const hlq = (t, q) => { const i = q ? t.toLowerCase().indexOf(q.toLowerCase()) : -1; return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<mark>' + esc(t.slice(i, i + q.length)) + '</mark>' + esc(t.slice(i + q.length)) };
const cdAdd = k => { const o = [...$('#f_' + k).options].find(o => o.value == '__new'); return o ? `<div class="cd-i cd-add" data-v="__new"><span>${esc(o.text)}</span></div>` : '' }; const cdItems = k => { const sel = $('#f_' + k), q = cdQ[k].trim().toLowerCase(); let n = 0; const h = [...sel.options].filter(o => o.value != '__new' && (q ? o.value && o.text.toLowerCase().includes(q) : true)).map(o => { if (o.value && o.value != '__new') n++; return `<div class="cd-i${o.value == sel.value ? ' on' : ''}" data-v="${esc(o.value)}"><span>${o.value && o.value != '__new' ? hlq(o.text, cdQ[k].trim()) : esc(o.text)}</span>${o.value && o.value != '__new' ? '<span class="cd-x" aria-label="ลบตัวเลือก">✕</span>' : ''}</div>` }).join(''); return (q && !n ? `<div class="cd-no">ไม่พบ "${esc(cdQ[k])}"</div>` : '') + h };
['subject', 'teacher'].forEach(k => {
    const sel = $('#f_' + k), cd = document.createElement('div'); cd.className = 'cd'; cd.id = 'cd_' + k; sel.after(cd);
    cd.oninput = e => { if (!e.target.classList.contains('cd-q')) return; cdQ[k] = e.target.value; const l = cd.querySelector('.cd-sc'); if (l) l.innerHTML = cdItems(k) }; cd.onkeydown = e => { if (e.key == 'Escape' && cdOpen == k) { cdOpen = ''; cdRefresh(k) } }; cd.onclick = e => { if (e.target.closest('.cd-q')) return; const xb = e.target.closest('.cd-x'); if (xb) { const v = xb.parentNode.dataset.v; if (OPTS[k].includes(v)) { ctxm.dataset.k = k; ctxm.dataset.v = v; ctxShow(e.clientX, e.clientY, `<div class="cx-t">${esc(v)}</div><button class="del" data-cx="del">ลบ</button><button class="ghost" data-cx="no">ยกเลิก</button>`) } return } const it = e.target.closest('.cd-i'); if (it) { sel.value = it.dataset.v; cdOpen = ''; cdQ[k] = ''; sel.dispatchEvent(new Event('change')); cdRefresh(k); return } if (e.target.closest('.cd-b')) { cdOpen = cdOpen == k ? '' : k; focusQ = 1; cdRefresh(k) } };
    cd.oncontextmenu = e => { const it = e.target.closest('.cd-i'); if (!it) return; e.preventDefault(); const v = it.dataset.v; if (!v || v == '__new' || !OPTS[k].includes(v)) return; ctxm.dataset.k = k; ctxm.dataset.v = v; ctxShow(e.clientX, e.clientY, `<div class="cx-t">${esc(v)}</div><button class="del" data-cx="del">ลบ</button><button class="ghost" data-cx="no">ยกเลิก</button>`) }; cdRefresh(k)
});
document.addEventListener('mousedown', e => { if (cdOpen && !e.target.closest('.cd') && !ctxm.contains(e.target)) { const k = cdOpen; cdOpen = ''; cdRefresh(k) } });

window.alert = m => toast(m);
function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2200) }
function imgErr(i) { const d = document.createElement('div'); d.className = 'imgfail'; d.textContent = '🖼 รูปสถานที่ · โหลดไม่สำเร็จ'; i.replaceWith(d) }
function setEdit(v) { EDIT = v; document.body.classList.toggle('editing', !!v); $('#fed').textContent = v ? '✓' : '✎'; toast(v ? 'เข้าโหมดแก้ไขแล้ว' : 'กลับสู่โหมดดูอย่างเดียว'); render() }
$('#fed').onclick = () => setEdit(!EDIT); $('#edone').onclick = () => setEdit(0);
$('#fadd').onclick = () => openEd(null, page == 'schedule' ? dayi : Math.max(0, mdi));
let tx = 0, ty = 0; $('#m').addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY }, { passive: true });
$('#m').addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) < 70 || Math.abs(dy) > 45 || e.target.closest('.wrap,.thumbs,.wmenu')) return; const d = dx < 0 ? 1 : -1; if (page == 'home' && innerWidth <= 700) { mdi = Math.min(6, Math.max(0, mdi + d)); render() } else if (page == 'schedule') { dayi = Math.min(6, Math.max(0, dayi + d)); render() } }, { passive: true });

const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>', MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.5z"/></svg>';
let TH = document.documentElement.dataset.theme == 'light' ? 'light' : 'dark';
const applyTheme = t => { document.documentElement.dataset.theme = t; const b = $('#thm'); b.innerHTML = t == 'light' ? MOON : SUN; b.title = t == 'light' ? 'สลับเป็นโหมดมืด' : 'สลับเป็นโหมดสว่าง'; b.setAttribute('aria-label', b.title) };
applyTheme(TH);
$('#thm').onclick = () => { TH = TH == 'light' ? 'dark' : 'light'; applyTheme(TH); try { localStorage.setItem('slyth-theme', TH) } catch (e) { } };
