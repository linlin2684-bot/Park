// ============================================================
//  一起存錢（溝通區第 3 批，12/20）：旅行基金搬進來＋好幾個存錢目標＋存滿限定卡
//  旅行目標＝原本的 couple.fund＋deposits（原封不動）；其他目標＝saves＋savedeps
// ============================================================
const SAVE_ART_IN = (() => {
const S1 = (d, w = 1.2, cls = 'e-ink-s') => `<path d="${d}" class="${cls}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// 郵票裡面的小圖（郵票內框 x:-18.5~18.5, y:-24.5~6.5）
const IN = {
  travel: `<circle cx="9" cy="-15" r="4.2" class="e-acc-f"/><path d="M-18.5 6.5 L-8 -8 L-2 -1 L5 -11 L18.5 6.5 Z" class="e-acc-f e-ink-s" stroke-width="1" stroke-linejoin="round" opacity=".9"/>`,
  house: `<path d="M-12 4 V-8 L0 -18 L12 -8 V4 Z" class="e-acc-f e-ink-s" stroke-width="1.1"/><path d="M-3 4 V-4 H3 V4" class="e-bg e-ink-s" stroke-width="1"/><rect x="5" y="-6" width="4" height="4" class="e-bg e-ink-s" stroke-width=".8"/><path d="M8 -15 V-11" class="e-ink-s" stroke-width="2"/>`,
  rings: `<circle cx="-5" cy="-6" r="8" class="e-ink-s" stroke-width="2.2" fill="none"/><circle cx="5" cy="-6" r="8" class="e-acc-s" stroke-width="2.2" fill="none"/><path d="M5 -17 l2 -3 l2 3 l-2 2z" class="e-acc-f e-ink-s" stroke-width=".6"/>`,
  umbrella: `<path d="M-14 -4 A14 14 0 0 1 14 -4 Q10 -7 7 -4 Q3.5 -7 0 -4 Q-3.5 -7 -7 -4 Q-10 -7 -14 -4Z" class="e-acc-f e-ink-s" stroke-width="1"/>${S1('M0 -4 V5 Q0 7.5 -2.5 7.5', 1.3)}<g class="e-ink-f"><circle cx="-11" cy="-19" r=".9"/><circle cx="-4" cy="-21" r=".9"/><circle cx="10" cy="-20" r=".9"/></g>`,
  car: `<path d="M-15 1 V-5 L-10 -6 L-6 -12 H6 L10 -6 L15 -5 V1 Z" class="e-acc-f e-ink-s" stroke-width="1.1"/><path d="M-4 -10.5 H4 L7 -6 H-7Z" class="e-bg e-ink-s" stroke-width=".8"/><circle cx="-8" cy="2" r="3" class="e-bg e-ink-s" stroke-width="1.2"/><circle cx="8" cy="2" r="3" class="e-bg e-ink-s" stroke-width="1.2"/>`,
  paw: `<ellipse cx="0" cy="-2" rx="7" ry="6" class="e-acc-f e-ink-s" stroke-width="1"/>${[[-8,-11],[-3,-15],[3,-15],[8,-11]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="3.2" class="e-acc-f e-ink-s" stroke-width=".9"/>`).join('')}`,
  teacup: `<path d="M-11 -9 H7 V-2 Q7 5 -2 5 Q-11 5 -11 -2Z" class="e-acc-f e-ink-s" stroke-width="1.1"/>${S1('M7 -7 Q12 -7 12 -3.5 Q12 0 7 0', 1.1)}${S1('M-6 -13 Q-4 -16 -6 -19 M-1 -13 Q1 -16 -1 -19', .9)}<path d="M-14 6 H10" class="e-ink-s" stroke-width="1"/>`,
  book: `<path d="M0 -14 Q-8 -18 -15 -15 V3 Q-8 0 0 4 Q8 0 15 3 V-15 Q8 -18 0 -14Z" class="e-acc-f e-ink-s" stroke-width="1.1"/>${S1('M0 -14 V4', 1)}${S1('M-11 -11 Q-6 -12 -3 -10 M-11 -6 Q-6 -7 -3 -5 M3 -10 Q6 -12 11 -11 M3 -5 Q6 -7 11 -6', .7)}`,
  star: `<path d="M0 -19 L3.5 -10 L13 -10 L5.5 -4 L8.5 5 L0 -.5 L-8.5 5 L-5.5 -4 L-13 -10 L-3.5 -10Z" class="e-acc-f e-ink-s" stroke-width="1"/><path d="M0 -6 c-2 -2 -4 -1 -3 1 l3 3 3 -3 c1 -2 -1 -3 -3 -1z" class="e-ink-f"/>`,
};
  return IN;
})();
function saveArtSVG(k) {
  const perf = [];
  for (let x = -22; x <= 22; x += 5.5) { perf.push([x, -30], [x, 12]); }
  for (let y = -24.5; y <= 7; y += 5.5) { perf.push([-24, y], [24, y]); }
  return `<g transform="rotate(-6 0 -9)"><rect x="-24" y="-30" width="48" height="42" class="e-bg e-ink-s" stroke-width="1.2"/>
    ${perf.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" class="e-bg"/>`).join('')}
    <rect x="-18.5" y="-24.5" width="37" height="31" class="e-ink-s" stroke-width="1" fill="none"/>${SAVE_ART_IN[k]}</g>
    <path d="M-2 36 Q26 36 30 12 Q32 -6 30 -24" fill="none" class="e-ink-s" stroke-width="1.3" stroke-dasharray="3 3.2" stroke-linecap="round"/><circle cx="-2" cy="36" r="2.2" class="e-ink-f"/>
    <g transform="translate(30 -31)"><circle r="4.6" class="e-acc-f e-ink-s" stroke-width=".9"/><path d="M-2 0 h4 M0 -2 v4" class="e-ink-s" stroke-width=".9"/></g>
    <g transform="translate(-20 20) rotate(-14)" opacity=".9"><circle r="12" class="e-bg e-ink-s" stroke-width="1.2"/><circle r="9" class="e-ink-s" stroke-width=".7" fill="none"/>
      <path d="M-4 -2.5 h8 M-4 0 h8 M-4 2.5 h8" class="e-ink-s" stroke-width=".8"/>
      <path d="M-12 -5 q-5 -3 -10 0 t-10 0 M-12 0 q-5 -3 -10 0 t-10 0 M-12 5 q-5 -3 -10 0 t-10 0" class="e-ink-s" stroke-width=".8" fill="none"/></g>`;
}
const SAVE_TYPES = {
  旅行: { k: 'travel', pal: 'travel', title: '旅行出發券', col: '#5fb3b5', desc: '旅行基金存滿了，出發吧' },
  買房: { k: 'house', pal: 'anniv', title: '我們的家', col: '#d4ae68', desc: '頭期款存到了，我們的家' },
  結婚: { k: 'rings', pal: 'valentine', title: '婚禮基金券', col: '#e5556f', desc: '婚禮的錢存好了' },
  緊急備用金: { k: 'umbrella', pal: 'whiteday', title: '安心小傘', col: '#7fb6d3', desc: '有備無患，安心了' },
  買車: { k: 'car', pal: 'king', title: '兜風出發券', col: '#f0a033', desc: '想去哪裡都可以' },
  養寵物: { k: 'paw', pal: 'newyear', title: '新家人報到', col: '#e98aa6', desc: '準備好迎接新家人' },
  退休: { k: 'teacup', pal: 'moon', title: '慢慢變老券', col: '#b97fd6', desc: '存給慢慢變老的我們' },
  一起學東西: { k: 'book', pal: 'qixi', title: '一起上課券', col: '#45b3a2', desc: '學費存好了，一起上課' },
  自己取名: { k: 'star', pal: 'miss', title: '願望達成券', col: '#f2b33d', desc: '我們的願望存滿了' },
};
// 存錢限定卡：顏色沿用原本節日的配色，標籤換成「存 錢 限 定」
for (const [, t] of Object.entries(SAVE_TYPES)) FESTS['save-' + t.k] = { label: '存 錢 限 定', foot: '存錢系列', pat: (FESTS[t.pal] || FESTS.travel).pat };
{
  const _fm = festMotif;
  festMotif = function (key, c) { if (c && c.saveK && String(key).startsWith('save-')) return saveArtSVG(c.saveK); return _fm(key, c); };
}
const saveCardTpl = (type) => { const t = SAVE_TYPES[type] || SAVE_TYPES.自己取名; return { title: t.title, desc: t.desc, rarity: 'SSR', kind: 'collect', fest: 'save-' + t.k, pal: 'F-' + t.pal, series: '存錢系列' }; };

// ---------- 資料 ----------
function saveGoals() {
  const f = S.couple.fund || { name: '旅行基金', goal: 30000, round: 1 };
  const fdeps = list('deposits').filter((d) => (d.round || 1) === (f.round || 1));
  const travel = { id: 'travel', type: '旅行', name: f.name || '旅行基金', goal: f.goal || 0, due: f.due || '', deps: fdeps.map((d) => ({ ...d, col: 'deposits' })), done: !!f.rewarded, at: 0 };
  const others = list('saves').filter((g) => !g.closed).map((g) => ({ ...g, deps: list('savedeps').filter((d) => d.gid === g.id).map((d) => ({ ...d, col: 'savedeps' })) }));
  return [travel, ...others.sort((a, b) => a.at - b.at)].map((g) => ({ ...g, total: sum(g.deps, (d) => d.amt) }));
}
const saveGoal = (id) => saveGoals().find((g) => g.id === id);
// 罐子：有目標照比例；沒設目標就慢慢變滿但不會滿
const saveLv = (g) => g.goal ? Math.max(0, Math.min(1, g.total / g.goal)) : Math.max(0, Math.min(.85, g.total / (g.total + 20000)));
// 罐子顏色：跟 App 一樣的粉嫩色，每個目標不一樣（[罐子, 蓋子]）
const JAR_COLS = [['#8fd0cf', '#4f9e9d'], ['#ff9fb6', '#d9607f'], ['#b8a6ee', '#7c66c4'], ['#9cc8f0', '#5a8fc4'], ['#ffb59c', '#de7b5f'], ['#a9dcb9', '#5fa77a'], ['#f5a9d8', '#c562a0'], ['#ffd08a', '#d99a3e'], ['#c7b3e6', '#8f73bf']];
function saveCols(gs) {
  const used = new Set(), out = {};
  for (const g of gs) {
    let i = g.id === 'travel' ? 0 : hash(g.id) % JAR_COLS.length;
    for (let n = 0; n < JAR_COLS.length && used.has(i); n++) i = (i + 1) % JAR_COLS.length;
    used.add(i); out[g.id] = JAR_COLS[i];
  }
  return out;
}
const saveCol = (g) => saveCols(saveGoals())[g.id] || JAR_COLS[0];
let jarSeq = 0;
function saveJar(lv, sz = 70, col = JAR_COLS[0]) {
  const [c, lid] = col, id = 'jc' + (++jarSeq), top = 30 + (1 - lv) * 64;
  return `<svg viewBox="0 0 80 100" width="${sz}" height="${sz * 1.25}" class="save-jar"><defs><clipPath id="${id}"><path d="M14 30 Q10 34 10 44 V84 Q10 94 22 94 H58 Q70 94 70 84 V44 Q70 34 66 30Z"/></clipPath>
    <linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="94"><stop offset="0" stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>
  <path d="M14 30 Q10 34 10 44 V84 Q10 94 22 94 H58 Q70 94 70 84 V44 Q70 34 66 30Z" fill="#fff" opacity=".55"/>
  <g clip-path="url(#${id})"><rect class="sj-fill" x="0" y="${top.toFixed(1)}" width="80" height="100" fill="url(#${id}g)"/>${lv > 0 ? `<path d="M0 ${top.toFixed(1)} Q20 ${(top - 3).toFixed(1)} 40 ${top.toFixed(1)} T80 ${top.toFixed(1)}" stroke="#fff" stroke-width="2" opacity=".6" fill="none"/>` + Array.from({ length: 7 }, (_, i) => `<circle cx="${18 + ((i * 23) % 46)}" cy="${(top + 8 + ((i * 17) % 26)).toFixed(1)}" r="${2 + (i % 3)}" fill="#fff" opacity=".4"/>`).join('') : ''}</g>
  <path d="M14 30 Q10 34 10 44 V84 Q10 94 22 94 H58 Q70 94 70 84 V44 Q70 34 66 30Z" fill="none" stroke="${lid}" stroke-opacity=".7" stroke-width="2.2"/>
  <rect x="16" y="18" width="48" height="12" rx="4" fill="${lid}"/><rect x="16" y="18" width="48" height="5" rx="3" fill="#fff" opacity=".25"/><path d="M33 23 h14" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
  <path d="M18 46 Q16 60 18 74" stroke="#fff" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/></svg>`;
}
const saveDue = (d) => { if (!d) return ''; const [y, m, dd] = d.split('-'); return `${y}/${+m}/${+dd}`; };
const saveSub = (g) => g.goal ? `目標 $${money(g.goal)}${g.due ? `・${saveDue(g.due)} 前` : ''}` : (g.due ? `想在 ${saveDue(g.due)} 前存到` : '想存就存');

// ---------- 溝通區的格子 ----------
function saveTileHTML() {
  const gs = saveGoals(), total = sum(gs, (g) => Math.max(0, g.total));
  return `<button class="game-tile save-tile" data-act="saves">${medal(ic('piggy'))}<b>一起存錢</b><span>${gs.length} 個目標・一起存了 $${money(total)}</span></button>`;
}

// ---------- 列表 ----------
ACT.saves = () => {
  const m = openModal('', {});
  const draw = () => {
    const gs = saveGoals();
    m.querySelector('.modal').innerHTML = `${mhead('一起存錢')}<div class="muted small" style="margin:-4px 0 14px">真的錢在你們自己的帳戶，這裡幫你們記</div>
      ${gs.map((g) => `<button class="card sv-goal" data-id="${g.id}">${saveJar(saveLv(g), 54, saveCol(g))}<div class="grow"><div class="sv-name">${esc(g.name)}${g.done ? ' <span class="chip sv-done">存滿了</span>' : ''}</div><div class="sv-amt">$${money(g.total)}</div><div class="small muted">${esc(saveSub(g))}</div></div><span style="font-size:22px;color:var(--muted)">›</span></button>`).join('')}
      <button class="btn ghost wide sv-new" id="nw">＋ 開一個新的存錢目標</button>`;
    $$('.sv-goal', m).forEach((b) => b.onclick = () => saveOpen(b.dataset.id, draw));
    $('#nw', m).onclick = () => saveNew({}, draw);
  };
  draw(); m._redraw = draw;
};
function saveOpen(id, after) {
  const m = openModal('', {});
  const draw = () => {
    const g = saveGoal(id); if (!g) { closeModal(m); return; }
    const deps = g.deps.slice().sort((a, b) => b.at - a.at);
    const pastHTML = id === 'travel' ? (() => {
      const f = S.couple.fund || {}, past = {};
      list('deposits').filter((d) => (d.round || 1) < (f.round || 1)).forEach((d) => { (past[d.round || 1] ||= { total: 0, name: d.fundName || `第 ${d.round || 1} 期` }).total += d.amt; });
      return Object.keys(past).length ? `<div class="sv-h">以前的基金</div>${Object.values(past).map((x) => `<div class="list-row"><span class="grow">${esc(x.name)}</span><b>$${money(x.total)}</b></div>`).join('')}` : '';
    })() : '';
    m.querySelector('.modal').innerHTML = `${mhead(esc(g.name))}
      <div class="sv-top"><span id="jar">${saveJar(saveLv(g), 96, saveCol(g))}</span><div><div class="small muted">一起存了</div><div class="sv-big">$${money(g.total)}</div><div class="small muted">${g.goal ? `目標 $${money(g.goal)}` : '想存就存'}${g.due ? `<br>想在 ${saveDue(g.due)} 前存到` : ''}</div></div></div>
      ${g.done ? `<div class="sv-full">存滿了！${id === 'travel' ? '' : ''}</div>` : ''}
      <div class="btn-row" style="margin:6px 0 14px"><button class="btn ghost" id="out">拿出來用</button><button class="btn" id="in" style="flex:2">存一筆</button></div>
      <div class="sv-h">紀錄</div>
      ${deps.length ? deps.slice(0, 60).map((d) => `<div class="sv-rec${d.uid === me() ? ' mine' : ''}" data-id="${d.id}" data-col="${d.col}">${avatar(d.uid)}<div class="grow"><div><b>${esc(nick(d.uid))}</b> ${d.amt < 0 ? '拿出來用了' : '存了'} <b class="${d.amt < 0 ? 'sv-out' : 'sv-in'}">${d.amt < 0 ? '−' : ''}$${money(Math.abs(d.amt))}</b></div>${d.note ? `<div class="small muted">${esc(d.note)}</div>` : ''}</div><div class="small muted">${fmtDate(d.at)}</div></div>`).join('')
        : '<div class="empty small">存下第一筆，就開始了</div>'}
      ${pastHTML}
      <div class="btn-row" style="margin-top:16px"><button class="btn ghost" id="ed">改名字、目標</button>${id === 'travel' ? (g.done ? '<button class="btn ghost" id="nf">開始新的旅行基金</button>' : '') : '<button class="btn ghost" id="cl">收起這個目標</button>'}</div>`;
    $('#in', m).onclick = () => saveDeposit(id, 1, draw);
    $('#out', m).onclick = () => saveDeposit(id, -1, draw);
    $('#ed', m).onclick = () => saveEdit(id, draw);
    $('#nf', m) && ($('#nf', m).onclick = async () => { await ACT.fundNew(); setTimeout(draw, 300); });
    $('#cl', m) && ($('#cl', m).onclick = async () => { if (!(await confirmBox(`把「${g.name}」收起來？\n紀錄不會刪掉`, '收起來'))) return; await col('saves').update(id, { closed: now() }); closeModal(m); after && after(); });
    $$('.sv-rec.mine', m).forEach((r) => r.onclick = async () => { if (!(await confirmBox('刪掉這一筆紀錄？', '刪掉'))) return; await col(r.dataset.col).remove(r.dataset.id); setTimeout(draw, 150); });
  };
  draw();
  m._onClose = () => after && after();
  return draw;
}
function saveDeposit(id, sign, after) {
  const g = saveGoal(id); if (!g) return;
  const m = openModal(`${mhead(sign > 0 ? '存一筆' : '拿出來用')}
    <label>金額</label><input id="sa" type="number" inputmode="numeric" placeholder="例如 500">
    <div class="row wrap mt">${[100, 500, 1000, 2000].map((v) => `<button class="chip" data-v="${v}">$${v}</button>`).join('')}</div>
    <label>寫一句話（可以不寫）</label><input id="sn" maxlength="30" placeholder="${sign > 0 ? '例如：這個月的獎金' : '例如：訂機票'}">
    <button class="btn block mt" id="ok">${sign > 0 ? '存進去' : '記下來'}</button>`, { center: true });
  $$('[data-v]', m).forEach((b) => b.onclick = () => { $('#sa', m).value = b.dataset.v; });
  $('#ok', m).onclick = async (e) => {
    const a = Math.round(+$('#sa', m).value);
    if (!a || a <= 0) return toast('輸入金額');
    e.target.disabled = true;
    const amt = a * sign, note = $('#sn', m).value.trim();
    if (id === 'travel') { const f = S.couple.fund || {}; await col('deposits').add({ uid: me(), amt, note, round: f.round || 1, fundName: f.name, at: now() }); }
    else await col('savedeps').add({ gid: id, uid: me(), amt, note, at: now() });
    await notify(partner(), 'fund', sign > 0 ? `${nick(me())} 存了 $${money(a)} 進「${g.name}」` : `${nick(me())} 從「${g.name}」拿出 $${money(a)}`);
    closeModal(m);
    if (sign > 0) { vibrate(30); sfx('chime'); confetti(24, ['#ffc75f', '#ffd36b', '#fff1a8']); }
    setTimeout(async () => { after && after(); const j = $('#jar'); if (j && sign > 0) { j.classList.remove('bounce'); void j.offsetWidth; j.classList.add('bounce'); } if (id !== 'travel') await saveCheck(id); }, 250);
  };
}
function saveForm(title, v, okText) {
  return new Promise((res) => {
    const types = Object.keys(SAVE_TYPES);
    let type = v.type || '';
    const m = openModal(`${mhead(title)}
      ${v.noType ? '' : `<div class="ts-f" style="margin-top:2px">要存給什麼？</div><div class="row wrap" id="tp">${types.map((t) => `<button class="chip${t === type ? ' on' : ''}" data-t="${t}">${t}</button>`).join('')}</div>`}
      <div class="ts-f">名字</div><input id="nm" maxlength="16" value="${esc(v.name || '')}" placeholder="例如：兜風基金">
      <div class="ts-f">目標金額（可以不設）</div><input id="gl" type="number" inputmode="numeric" value="${v.goal || ''}" placeholder="例如 300000">
      <div class="ts-f">想在哪天前存到（可以不設）</div><input id="du" type="date" value="${esc(v.due || '')}">
      <button class="btn block mt" id="ok">${okText}</button>`, { onClose: () => res(null) });
    const autoName = (t) => (t === '自己取名' ? '' : t === '緊急備用金' ? '緊急備用金' : t + '基金');
    $$('#tp .chip', m).forEach((b) => b.onclick = () => { const was = autoName(type); type = b.dataset.t; $$('#tp .chip', m).forEach((x) => x.classList.toggle('on', x === b)); const n = $('#nm', m); if (!n.value || n.value === was) n.value = autoName(type); });
    $('#ok', m).onclick = () => {
      if (!v.noType && !type) return toast('選一個要存給什麼');
      const name = $('#nm', m).value.trim() || (type === '自己取名' ? '' : autoName(type));
      if (!name) return toast('取一個名字');
      const goal = Math.max(0, Math.round(+$('#gl', m).value || 0));
      m._onClose = null; closeModal(m);
      res({ type, name, goal, due: $('#du', m).value || '' });
    };
  });
}
async function saveNew(pre = {}, after) {
  const v = await saveForm('開一個新的存錢目標', pre, '開始存'); if (!v) return;
  const id = 'sv' + now().toString(36);
  await col('saves').set(id, { id, ...v, by: me(), at: now(), done: 0, seen: {} });
  await notify(partner(), 'fund', `${nick(me())} 開了一個存錢目標「${v.name}」`);
  sfx('pop'); toast('開始存囉');
  setTimeout(() => { after && after(); saveOpen(id); }, 250);
}
async function saveEdit(id, after) {
  const g = saveGoal(id); if (!g) return;
  const v = await saveForm('改名字、目標', { ...g, noType: true }, '儲存'); if (!v) return;
  if (id === 'travel') {
    if (!v.goal) return toast('旅行基金要有目標金額');
    await S.store.updateCouple(S.cid, { 'fund.name': v.name, 'fund.goal': v.goal, 'fund.due': v.due });
    setTimeout(() => { after && after(); checkFund(); }, 300);
  } else { await col('saves').update(id, { name: v.name, goal: v.goal, due: v.due }); setTimeout(async () => { after && after(); await saveCheck(id); }, 300); }
}

// ---------- 存滿 ----------
async function saveCheck(id) {
  const g = saveGoal(id);
  if (!g || id === 'travel' || !g.goal || g.done || g.total < g.goal) return;
  if (!S.couple || (S.couple.members || []).length < 2) return;
  const ok = await S.store.coupleTx(S.cid, (c) => (c.drops && c.drops['save-' + id] ? null : { ['drops.save-' + id]: true }));
  if (!ok) return;
  await col('saves').update(id, { done: now(), doneTotal: g.total });
  for (const u of S.couple.members) {
    await col('cards').add(cardDoc(saveCardTpl(g.type), u, 'sys', { saveK: (SAVE_TYPES[g.type] || SAVE_TYPES.自己取名).k, saveName: g.name }));
    await col('events').add({ to: u, by: 'sys', type: 'fund', text: `「${g.name}」存滿了！掉落一張存錢限定卡`, at: now(), read: false });
  }
}
// 旅行基金存滿：沿用原本的出發卡，另外記一下存滿時間，讓兩個人都看到慶祝
{
  const _cf = checkFund;
  checkFund = async function () {
    const was = S.couple && S.couple.fund && S.couple.fund.rewarded;
    await _cf();
    const f = S.couple && S.couple.fund;
    if (!was && f && f.rewarded && !f.doneAt) await S.store.updateCouple(S.cid, { 'fund.doneAt': now() });
  };
}
const SAVE_CHEER = ['開心', '好好笑', '期待', '驕傲'];
function saveCelebrate(g, card) {
  const m = openModal(`<div class="sv-cele">
      <div class="sv-conf">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 53) % 60}%;background:${['#ff8fab', '#f2b33d', '#5fb3b5', '#b97fd6'][i % 4]};transform:rotate(${i * 29}deg);animation-delay:${(i % 7) * .12}s"></i>`).join('')}</div>
      <h2>${esc(g.name)}存滿了！</h2><div class="small muted" style="margin:4px 0 6px">兩個人一起存了 $${money(g.total)}</div>
      <div class="sv-cardwrap">${bigCardHTML(card)}</div>
      <div class="sv-cheer">${SAVE_CHEER.map((n, i) => `<div style="animation-delay:${i * .15}s">${EMO.good[n]()}</div>`).join('')}</div>
      <button class="btn block" data-act="close">收進票夾</button></div>`, { center: true, cls: 'sv-cele-m' });
  confetti(140); sfx('chime'); vibrate([30, 40, 30]);
  return m;
}
const saveCelePopped = new Set();
function saveCeleDue() {
  const u = me();
  for (const g of list('saves')) if (g.done && !(g.seen || {})[u]) return { g: { ...g, total: g.doneTotal || g.goal }, mark: () => col('saves').update(g.id, { [`seen.${u}`]: now() }), card: { ...saveCardTpl(g.type), saveK: (SAVE_TYPES[g.type] || SAVE_TYPES.自己取名).k, owner: u, from: 'sys', at: g.done } };
  const f = S.couple && S.couple.fund;
  if (f && f.rewarded && f.doneAt && !(f.seen || {})[u]) return { g: { name: f.name || '旅行基金', total: f.goal }, mark: () => S.store.updateCouple(S.cid, { [`fund.seen.${u}`]: now() }), card: { ...D.TRAVEL_CARD, title: (f.name || D.TRAVEL_CARD.title).slice(0, 14), desc: `存滿 $${money(f.goal)} 了，出發吧！`, owner: u, from: 'sys', fundDone: f.name || '旅行基金', fundGoal: f.goal, series: '旅行系列', kind: 'collect', at: f.doneAt } };
  return null;
}
{
  const _dr = doRender;
  doRender = function (...a) {
    const r = _dr.apply(this, a);
    const due = S.couple && saveCeleDue();
    const key = due && due.g.name + (due.card.at || '');
    if (due && !saveCelePopped.has(key) && !document.querySelector('.modal-back, .anniv-intro, .tour, .story')) setTimeout(() => {
      if (saveCelePopped.has(key) || document.querySelector('.modal-back, .anniv-intro, .tour, .story')) return;
      saveCelePopped.add(key); due.mark(); saveCelebrate(due.g, due.card);
    }, 700);
    return r;
  };
}

// ---------- 約會分頁：旅行基金留一個捷徑 ----------
travelFund = function () {
  const g = saveGoal('travel');
  return `<div class="card center sv-short"><span>${saveJar(saveLv(g), 80, saveCol(g))}</span>
    <h3 style="justify-content:center">${esc(g.name)}</h3><div class="fund-num">$${money(g.total)}</div><div class="small muted">${esc(saveSub(g))}</div>
    <div class="small muted" style="margin-top:10px">旅行基金搬到溝通區的「一起存錢」了</div>
    <button class="btn block mt" data-act="saveGoTravel">去一起存錢</button></div>`;
};
ACT.saveGoTravel = () => { S.tab = 'talk'; render(); window.scrollTo(0, 0); setTimeout(() => { ACT.saves(); saveOpen('travel'); }, 200); };

// ---------- 錢和花費聊完：要不要開成存錢目標 ----------
function topicSaveAsk(agree, lines = []) {
  const qSave = (TOPICS.find((t) => t.k === 'money') || { q: [] }).q.find(([q]) => /存錢給什麼/.test(q));
  const hit = agree.find(([q]) => qSave && q === qSave[0]);
  const types = (hit ? hit[1] : []).filter((t) => SAVE_TYPES[t]);
  const saveLines = lines.filter((s) => /存/.test(s));
  if (!types.length && !saveLines.length) return;
  setTimeout(() => {
    const m = openModal(`${mhead('要不要開成存錢目標？')}<div class="muted small" style="margin:-4px 0 12px">你們聊到想一起存錢</div>
      ${types.length ? `<div class="row wrap">${types.map((t, i) => `<button class="chip${i ? '' : ' on'}" data-t="${t}">${t}</button>`).join('')}</div>` : ''}
      ${saveLines.length ? `<div class="sv-lines">${saveLines.map((s) => `<div>・${esc(s)}</div>`).join('')}</div>` : ''}
      <div class="btn-row"><button class="btn ghost" data-act="close">之後再說</button><button class="btn" id="go" style="flex:2">開一個存錢目標</button></div>`, { center: true });
    let pick = types[0] || '';
    $$('[data-t]', m).forEach((b) => b.onclick = () => { pick = b.dataset.t; $$('[data-t]', m).forEach((x) => x.classList.toggle('on', x === b)); });
    $('#go', m).onclick = () => { closeModal(m); saveNew(pick ? { type: pick, name: pick === '自己取名' ? '' : pick === '緊急備用金' ? '緊急備用金' : pick + '基金' } : {}); };
  }, 500);
}
