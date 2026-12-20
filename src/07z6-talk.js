// ============================================================
//  溝通區（12/20 定案）：第 6 個分頁
//  我想說說（選心情→說說看→要不要先暫停）、收到了、和好儀式（火漆封印、和好章）、
//  吵架後訂約定、我們的約定、我們的紀錄
//  資料：talks（每一次說說）、pacts（約定）
// ============================================================

// ---------- 情緒卡 ----------
const EMO_COL = { 受傷: '#8a9bc4', 生氣: '#d9534f', 委屈: '#9b8ec4', 焦慮: '#c9a227', 不安: '#7f9c96', 難過: '#5f86b8', 想被理解: '#5f9ea3', 想被抱抱: '#d48aa0', 需要安靜: '#6e7b8b', 說不出來: '#a08e7a', 吃醋: '#7fa850', 失望: '#8c8c9e', 好累: '#b08a66', 被忽略: '#a39cb8', 對不起: '#c97b6b',
  開心: '#f0a033', 感動: '#e98aa6', 幸福: '#e8b53a', 被照顧: '#6fb98d', 被在乎: '#f08f7a', 安心: '#7fb6d3', 驕傲: '#b97fd6', 謝謝你: '#d9a35f', 想你: '#ff6f91', 心動: '#e5556f', 好好笑: '#e6bd2e', 期待: '#45b3a2' };
// 開心的排前面，相鄰不同隻；不舒服的照定案表
const EMO_GOOD = ['開心', '感動', '謝謝你', '期待', '好好笑', '驕傲', '想你', '被照顧', '幸福', '安心', '心動', '被在乎'];
const EMO_BAD = ['受傷', '生氣', '委屈', '焦慮', '不安', '難過', '想被理解', '想被抱抱', '需要安靜', '說不出來', '吃醋', '失望', '好累', '被忽略', '對不起'];
const EMO_PREVIEW = ['開心', '感動', '謝謝你', '期待', '好好笑', '驕傲', '想你', '心動', '對不起', '委屈'];   // 入口兩排：十隻都出現
const emoArt = (n) => (EMO.good[n] || EMO.bad[n] || (() => ''))();
const emoIsBad = (n) => EMO_BAD.includes(n);
function emoBadge(n, { size = 62, sel = null, label = true, act = '' } = {}) {
  const c = EMO_COL[n] || '#999', on = sel === true;
  return `<div class="emo-b${sel === false ? ' dim' : ''}" ${act ? `data-act="${act}"` : ''} data-n="${n}" style="--ec:${c};--es:${size}px">
    <div class="emo-ring${on ? ' on' : ''}"><div class="emo-in"><div class="emo-art">${emoArt(n)}</div></div>${on ? '<i class="emo-ok">✓</i>' : ''}</div>
    ${label ? `<div class="emo-n">${n}</div>` : ''}</div>`;
}

// ---------- 分頁 ----------
IC.talk = '<path d="M4 6.5 Q4 4.5 6 4.5 H18 Q20 4.5 20 6.5 V14 Q20 16 18 16 H10.5 L6.5 19.5 V16 H6 Q4 16 4 14 Z"/><path d="M12 13.2 C9.2 11.4 8.6 9.4 10 8.5 C11 7.9 12 8.5 12 9.4 C12 8.5 13 7.9 14 8.5 C15.4 9.4 14.8 11.4 12 13.2 Z"/>';
if (!TABS.some((t) => t.id === 'talk')) TABS.splice(3, 0, { id: 'talk', icon: '<i data-ic="talk"></i>', name: '溝通區' });
EV_ICON.talk = '<i data-ic="talk"></i>'; EV_CAT.talk = 'us';
EV_ICON.pact = '<i data-ic="check"></i>'; EV_CAT.pact = 'us';

const talks = () => list('talks').slice().sort((a, b) => b.at - a.at);
const pacts = () => list('pacts').slice().sort((a, b) => (a.okAt || a.at) - (b.okAt || b.at));
const talkById = (id) => list('talks').find((t) => t.id === id);
const pactById = (id) => list('pacts').find((p) => p.id === id);
const talkPaused = (t) => t.kind === 'bad' && !t.done && t.pauseUntil && now() < t.pauseUntil;
const talkOpen = (t) => t.kind === 'bad' && !t.done && !talkPaused(t);
const pactOk = (p) => { const ms = S.couple?.members || []; return ms.length > 1 && ms.every((u) => (p.agree || {})[u]); };
const PACT_TOPICS = [['money', '錢和花費', 'coins'], ['home', '家事和生活習慣', 'house'], ['people', '家人和朋友', 'users'], ['future', '未來規劃', 'shooting']];
const HALF_YEAR = 182 * 86400000;

// 要我處理的事（首頁「有人在等你」、分頁紅點）
function talkTodos() {
  const t = [], p = partner();
  if (!p) return t;
  for (const x of talks()) {
    if (x.kind === 'good' && x.to === me() && !(x.seen || {})[me()]) t.push({ icon: '<i data-ic="talk"></i>', text: `${nick(x.by)} 傳了心情給你`, act: 'talkView', id: x.id, btn: '看看' });
    if (x.kind === 'bad' && x.to === me() && talkPaused(x) && !x.ack) t.push({ icon: '<i data-ic="talk"></i>', text: `${nick(x.by)} 想跟你說說`, act: 'talkView', id: x.id, btn: '看看' });
    if (talkOpen(x)) t.push({ icon: '<i data-ic="heart"></i>', text: (x.ready || {})[me()] ? `等 ${nick(p)} 準備好和好` : '暫停結束了，準備好就來和好', act: 'talkRitual', id: x.id, btn: '去和好' });
  }
  for (const x of pacts()) if (!pactOk(x) && !(x.agree || {})[me()] && !x.no) t.push({ icon: '<i data-ic="check"></i>', text: `${nick(x.by)} 寫了一條約定，要同意嗎？`, act: 'pactView', id: x.id, btn: '看看' });
  if (pactReviewDue().length) t.push({ icon: '<i data-ic="check"></i>', text: '有約定滿半年了，看一下還適用嗎', act: 'pacts', btn: '看看' });
  return t;
}
{ const _ht = homeTodos; homeTodos = function () { return [...talkTodos(), ..._ht()]; }; }
{ const _nb = navBadges; navBadges = function () { const b = _nb(); b.talk = talkTodos().length; return b; }; }

const medal = (inner) => `<span class="ic-medal"><svg viewBox="0 0 48 48" class="ic-ring" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray="1.2 2.4" opacity=".7"/></svg>${inner}</span>`;
PAGES.talk = {
  html() {
    const live = talks().find((x) => x.kind === 'bad' && !x.done);
    let liveCard = '';
    if (live) {
      const mins = talkPaused(live) ? Math.max(1, Math.ceil((live.pauseUntil - now()) / 60000)) : 0;
      liveCard = `<div class="card talk-live" data-act="${talkPaused(live) ? 'talkView' : 'talkRitual'}" data-id="${live.id}">
        <div class="tl-cards">${(live.cards || []).slice(0, 3).map((n) => emoBadge(n, { size: 42, label: false })).join('')}</div>
        <div class="grow"><b>${talkPaused(live) ? '先暫停一下' : '可以和好了'}</b><br><span class="small muted">${talkPaused(live) ? `還有 ${mins >= 60 ? Math.floor(mins / 60) + ' 小時' + (mins % 60 ? ' ' + (mins % 60) + ' 分' : '') : mins + ' 分鐘'}${live.pauseMin === -1 ? '（明天再聊）' : ''}` : '兩個人都按「我準備好了」就開始'}</span></div><span style="font-size:22px">›</span></div>`;
    }
    return `<div class="page-title"><h2><i data-ic="talk"></i> 溝通區</h2><span></span></div>
      ${liveCard}
      <div class="game-tiles">
        ${typeof choreTileHTML === 'function' ? choreTileHTML() : ''}
        <button class="game-tile wide talk-say" data-act="talkSay">
          <div class="ts-top">${medal(ic('talk'))}<div class="grow"><b>我想說說</b><br><span>選心情 → 說說看 → 要不要先暫停一下</span></div><span style="font-size:22px">›</span></div>
          <div class="ts-prev">${EMO_PREVIEW.map((n) => emoBadge(n, { size: 54 })).join('')}</div>
        </button>
        ${typeof weeklyTileHTML === 'function' ? weeklyTileHTML() : ''}
      </div>
      ${typeof topicTilesHTML === 'function' ? topicTilesHTML() : ''}
      <div class="game-tiles">
        <button class="game-tile wide" data-act="pacts">${medal(ic('check'))}<div class="grow"><b>我們的約定</b><br><span>一起同意的事都在這裡</span></div><span style="font-size:22px">›</span></button>
        ${typeof saveTileHTML === 'function' ? saveTileHTML() : ''}
        <button class="game-tile${typeof saveTileHTML === 'function' ? '' : ' wide'}" data-act="talkRecords">${medal(ic('book'))}${typeof saveTileHTML === 'function' ? '<b>我們的紀錄</b><span>開心的、和好的都留著</span>' : '<div class="grow"><b>我們的紀錄</b><br><span>開心的、和好的都留著</span></div><span style="font-size:22px">›</span>'}</button>
      </div>`;
  },
};

// ---------- 我想說說 ----------
ACT.talkSay = () => {
  if (!partner()) return toast('對方加入以後就能用囉');
  const sel = new Set();
  const m = openModal('', {});
  const s1 = () => {
    m.querySelector('.modal').innerHTML = `${mhead('現在的心情')}<div class="muted small" style="margin:-4px 0 6px">可以選好幾張</div>
      <div class="emo-lab">開心感動的</div><div class="emo-grid">${EMO_GOOD.map((n) => emoBadge(n, { sel: sel.size ? sel.has(n) : null })).join('')}</div>
      <div class="emo-lab">不舒服的</div><div class="emo-grid">${EMO_BAD.map((n) => emoBadge(n, { sel: sel.size ? sel.has(n) : null })).join('')}</div>
      <button class="btn wide" id="tn" ${sel.size ? '' : 'disabled'}>下一步</button>`;
    m.querySelectorAll('.emo-b[data-n]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); const n = b.dataset.n; sel.has(n) ? sel.delete(n) : sel.add(n); sfx('pop'); const y = m.querySelector('.modal').scrollTop; s1(); m.querySelector('.modal').scrollTop = y; });
    $('#tn', m).onclick = () => ([...sel].some(emoIsBad) ? s2() : sGood());
  };
  const picked = () => `<div class="emo-picked">${[...sel].map((n) => emoBadge(n, { size: 54 })).join('')}</div>`;
  const field = (id, t) => `<div class="ts-f">${t}</div><textarea id="${id}" placeholder="可以不寫" rows="2"></textarea>`;
  let txt = {};
  const s2 = () => {
    m.querySelector('.modal').innerHTML = `${mhead('說說看')}<div class="muted small" style="margin:-4px 0 6px">每一格都可以不寫</div>${picked()}
      ${field('tw', '發生什麼')}${field('tf', '我的感受')}${field('tnd', '我需要什麼')}
      <div class="btn-row"><button class="btn ghost" id="tb">上一步</button><button class="btn" id="tn">下一步</button></div>`;
    ['tw', 'tf', 'tnd'].forEach((k) => { if (txt[k]) $('#' + k, m).value = txt[k]; });
    const keep = () => ['tw', 'tf', 'tnd'].forEach((k) => txt[k] = $('#' + k, m).value.trim());
    $('#tb', m).onclick = () => { keep(); s1(); };
    $('#tn', m).onclick = () => { keep(); s3(); };
  };
  const s3 = () => {
    let pick = 30;
    const draw = () => {
      m.querySelector('.modal').innerHTML = `${mhead('要不要先暫停一下？')}<div class="muted small" style="margin:-4px 0 6px">先冷靜一下，時間到兩個人再一起和好</div>${picked()}
        <div class="ts-pause">${[[10, '10 分鐘'], [30, '30 分鐘'], [60, '1 小時'], [-1, '今天先到這裡']].map(([v, t]) => `<button class="btn ${pick === v ? '' : 'ghost'}" data-v="${v}">${t}</button>`).join('')}</div>
        <button class="btn ghost wide ts-nop ${pick === 0 ? 'on' : ''}" data-v="0">不用暫停，直接送出</button>
        <div class="btn-row"><button class="btn ghost" id="tb">上一步</button><button class="btn" id="go">送給${esc(nick(partner()))}</button></div>`;
      m.querySelectorAll('[data-v]').forEach((b) => b.onclick = () => { pick = +b.dataset.v; draw(); });
      $('#tb', m).onclick = s2;
      $('#go', m).onclick = async (e) => {
        e.target.disabled = true;
        let until = 0;
        if (pick > 0) until = now() + pick * 60000;
        if (pick === -1) { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(8, 0, 0, 0); until = d.getTime(); }
        const id = await col('talks').add({ kind: 'bad', by: me(), to: partner(), cards: [...sel], what: txt.tw || '', feel: txt.tf || '', need: txt.tnd || '', pauseMin: pick, pauseUntil: until, at: now(), ready: {}, lines: {}, hold: {} });
        await notify(partner(), 'talk', `${nick(me())} 想跟你說說`);
        closeModal(m); sfx('chime');
        toast(pick ? '送出了，先暫停一下' : '送出了');
        render();
        if (!pick) setTimeout(() => ACT.talkRitual({ dataset: { id } }), 400);
      };
    };
    draw();
  };
  const sGood = () => {
    m.querySelector('.modal').innerHTML = `${mhead('現在的心情')}<div class="muted small" style="margin:-4px 0 6px">可以選好幾張</div>${picked()}
      <div class="ts-f">想說的話</div><textarea id="tg" placeholder="可以不寫" rows="3"></textarea>
      <div class="muted small" style="margin-top:6px">只選了開心的心情，就不用暫停，直接送出</div>
      <div class="btn-row"><button class="btn ghost" id="tb">上一步</button><button class="btn" id="go">送給${esc(nick(partner()))}</button></div>`;
    $('#tb', m).onclick = s1;
    $('#go', m).onclick = async (e) => {
      e.target.disabled = true;
      await col('talks').add({ kind: 'good', by: me(), to: partner(), cards: [...sel], text: $('#tg', m).value.trim(), at: now(), seen: {} });
      await notify(partner(), 'talk', `${nick(me())} 傳了心情給你`);
      closeModal(m); sfx('chime'); floaty(innerWidth / 2, innerHeight / 2); toast('送出了');
      render();
    };
  };
  s1();
};

// ---------- 看一次說說（收到的人、送出的人都可以看） ----------
const talkTextHTML = (x) => x.kind === 'good'
  ? (x.text ? `<div class="talk-txt">${esc(x.text)}</div>` : '')
  : ([['發生什麼', x.what], ['我的感受', x.feel], ['我需要什麼', x.need]].filter(([, v]) => v).length
    ? `<div class="talk-txt">${[['發生什麼', x.what], ['我的感受', x.feel], ['我需要什麼', x.need]].filter(([, v]) => v).map(([k, v]) => `<div class="tt-k">${k}</div><div class="tt-v">${esc(v)}</div>`).join('')}</div>` : '');
ACT.talkView = async (el) => {
  const x = talkById(el.dataset.id); if (!x) return;
  if (x.kind === 'good' && x.to === me() && !(x.seen || {})[me()]) col('talks').update(x.id, { [`seen.${me()}`]: now() });
  if (talkOpen(x)) return ACT.talkRitual(el);
  const fromMe = x.by === me();
  const m = openModal('', { center: x.kind === 'good' });
  const draw = () => {
    const y = talkById(x.id) || x;
    const mins = talkPaused(y) ? Math.max(1, Math.ceil((y.pauseUntil - now()) / 60000)) : 0;
    m.querySelector('.modal').innerHTML = `${mhead(fromMe ? (y.kind === 'good' ? '你傳的心情' : '你想說的') : `${esc(nick(y.by))}${y.kind === 'good' ? '傳了心情給你' : '想跟你說說'}`)}
      <div class="emo-picked">${(y.cards || []).map((n) => emoBadge(n, { size: 58 })).join('')}</div>${talkTextHTML(y)}
      ${talkPaused(y) ? `<div class="center muted small" style="margin-top:14px">先暫停一下，還有</div><div class="talk-wait">${mins >= 60 ? `${Math.floor(mins / 60)} 小時${mins % 60 ? ` ${mins % 60} 分` : ''}` : `${mins} 分鐘`}</div>
        <div style="width:120px;margin:4px auto 0">${EMO.bad['需要安靜']()}</div>
        ${fromMe ? `<div class="center small muted">${y.ack ? `${esc(nick(y.to))} 收到了` : `等 ${esc(nick(y.to))} 看到`}</div>` : (y.ack ? '<div class="center small muted">你按了收到了</div>' : '<button class="btn wide" id="ack">收到了</button>')}
        <button class="btn ghost wide" disabled style="margin-top:8px">時間到才能按「我準備好了」</button>` : ''}
      ${y.done ? `<div class="talk-made"><div style="width:52px">${STAMP2(52, -6, 'cat')}</div><b>和好了</b></div>${pactLinkHTML(y)}` : ''}
      <div class="small muted center" style="margin-top:10px">${fmtFull(y.at)}</div>`;
    const a = $('#ack', m);
    if (a) a.onclick = async () => { await col('talks').update(x.id, { ack: now() }); await notify(x.by, 'talk', `${nick(me())} 收到了`); sfx('pop'); setTimeout(draw, 150); render(); };
  };
  draw();
  const tick = setInterval(() => { if (!document.body.contains(m)) return clearInterval(tick); const y = talkById(x.id); if (y && talkOpen(y)) { clearInterval(tick); closeModal(m); ACT.talkRitual(el); } }, 5000);
};
const pactLinkHTML = (t) => { const p = list('pacts').find((p) => p.fromTalk === t.id); return p ? `<div class="pact-link" data-act="pactView" data-id="${p.id}">${ic('check')} 這次訂的約定：${esc(p.text)} ›</div>` : ''; };

// ---------- 暫停時間到：自動跳出和好儀式 ----------
const talkPopped = new Set();
function talkPopup() {
  if (document.querySelector('.modal-back, .anniv-intro, .tour, .story')) return;
  const x = talks().find((t) => talkOpen(t) && !(t.ready || {})[me()] && !talkPopped.has(t.id));
  if (!x) return;
  setTimeout(() => { if (talkPopped.has(x.id) || document.querySelector('.modal-back, .anniv-intro, .tour, .story')) return; talkPopped.add(x.id); ACT.talkRitual({ dataset: { id: x.id } }); }, 900);
}
{ const _dr = doRender; doRender = function () { _dr(); talkPopup(); }; }
setInterval(() => { if (S.couple && talks().some((t) => t.kind === 'bad' && t.pauseUntil && Math.abs(t.pauseUntil - now()) < 16000)) render(); }, 15000);

// ---------- 和好儀式 ----------
const RITUAL_LINES = ['謝謝你願意聽我說', '剛剛我太大聲了，對不起', '我不是故意的', '我還是很愛你', '我們是同一隊的', '下次我會先說出來', '抱一下好不好', '我知道你也很難受'];
const HOLD_MS = 4000;
ACT.talkRitual = (el) => {
  const id = el.dataset.id;
  if (!talkById(id)) return;
  if ($(`.modal-back[data-ritual="${id}"]`)) return;
  const m = openModal('', { cls: 'ritual' }); m.dataset.ritual = id;
  let last = '', fill = 0, holding = false, pSeen = 0, pVal = 0, t0 = 0, raf = 0, wrote = false, lineSel = '', finishing = false, doneShown = false;
  const p = partner();
  const step = (x) => {
    if (x.done) return 'done';
    if (!(x.ready || {})[me()] || !(x.ready || {})[p]) return 'ready';
    if (!(x.lines || {})[me()] || !(x.lines || {})[p]) return 'line';
    return 'hold';
  };
  const avatarState = (u, ok) => `<div class="rt-av ${ok ? 'ok' : ''}">${avatar(u, 'big')}${ok ? '<i>✓</i>' : ''}<b>${esc(nick(u))}</b><span>${ok ? '準備好了' : '還在想'}</span></div>`;
  const draw = (force) => {
    const x = talkById(id); if (!x) return closeModal(m);
    const st = step(x);
    const sig = st + JSON.stringify([x.ready, x.lines, st === 'done' ? x.done : 0]);
    if (!force && sig === last) return;
    last = sig;
    const box = m.querySelector('.modal');
    if (st === 'ready') {
      const mine = (x.ready || {})[me()];
      box.innerHTML = `${mhead('暫停結束了')}<div class="muted small" style="margin:-4px 0 10px">準備好了就按，兩個人都按了就開始和好</div>
        <div class="rt-avs">${avatarState(me(), mine)}${avatarState(p, (x.ready || {})[p])}</div>
        <div style="width:140px;margin:0 auto">${EMO.bad['對不起']()}</div>
        <button class="btn wide" id="rd" ${mine ? 'disabled' : ''}>我準備好了</button>
        ${mine ? `<div class="center small muted" style="margin-top:8px">等 ${esc(nick(p))} 準備好…</div>` : ''}`;
      const b = $('#rd', m); if (b && !mine) b.onclick = async () => { b.disabled = true; await col('talks').update(id, { [`ready.${me()}`]: now() }); sfx('pop'); if (!(x.ready || {})[p]) notify(p, 'talk', `${nick(me())} 準備好和好了`); setTimeout(() => draw(true), 120); };
    } else if (st === 'line') {
      const mine = (x.lines || {})[me()];
      if (mine) {
        box.innerHTML = `${mhead(`寫一句話給${esc(nick(p))}`)}<div class="talk-txt" style="margin-top:4px"><div class="tt-k">你寫的</div><div class="tt-v">${esc(mine)}</div></div>
          <div style="width:120px;margin:10px auto 0">${EMO.good['期待']()}</div><div class="center small muted">等 ${esc(nick(p))} 寫好…</div>`;
      } else {
        box.innerHTML = `${mhead(`寫一句話給${esc(nick(p))}`)}<div class="muted small" style="margin:-4px 0 10px">選一句，或自己寫</div>
          <div class="rt-lines">${RITUAL_LINES.map((l) => `<button class="chip${lineSel === l ? ' on' : ''}" data-l="${esc(l)}">${esc(l)}</button>`).join('')}</div>
          <textarea id="rl" rows="2" placeholder="我自己寫…"></textarea><button class="btn wide" id="ok">好了</button>`;
        m.querySelectorAll('[data-l]').forEach((b) => b.onclick = () => { lineSel = b.dataset.l; $('#rl', m).value = ''; m.querySelectorAll('[data-l]').forEach((c) => c.classList.toggle('on', c === b)); });
        $('#rl', m).oninput = () => { lineSel = ''; m.querySelectorAll('[data-l]').forEach((c) => c.classList.remove('on')); };
        $('#ok', m).onclick = async () => { const v = $('#rl', m).value.trim() || lineSel; if (!v) return toast('選一句或寫一句'); if (wrote) return; wrote = true; await col('talks').update(id, { [`lines.${me()}`]: v }); sfx('pop'); setTimeout(() => draw(true), 120); };
      }
    } else if (st === 'hold') {
      box.innerHTML = `${mhead('一起按住封印')}<div class="muted small" style="margin:-4px 0 10px">兩個人同時按住，封印會慢慢變紅、亮起來，變成和好章</div>
        <div class="talk-txt"><div class="tt-k">${esc(nick(p))}說</div><div class="tt-v">${esc((x.lines || {})[p] || '')}</div></div>
        <div class="rt-seal" id="seal"><div class="rs-pale">${STAMP2(220, 0, 'cat')}</div><div class="rs-red" id="red">${STAMP2(220, 0, 'cat')}</div></div>
        <div class="center small muted">按住封印</div><div class="center rt-hint" id="hint">&nbsp;</div>`;
      holdWire();
    } else if (st === 'done') {
      if (doneShown) return; doneShown = true;
      cancelAnimationFrame(raf);
      const sk = RITUAL_SKITS[hash(id) % RITUAL_SKITS.length];
      box.innerHTML = `${mhead('我們和好了')}<div class="rt-skit" id="skit">${sk.art()}<div class="rt-bub" id="bub"></div></div>
        <div class="rt-stamp">${STAMP2(170, -6, 'cat')}</div>
        <div class="center small muted">${fmtDate(x.done)}　和好章蓋好了，收進我們的紀錄<br><b class="rt-pt">兩個人各 +10 點</b></div>
        <button class="btn wide" id="fin">好</button>`;
      sfx('stamp'); vibrate([30, 40, 60]);
      let i = 0; const bub = $('#bub', m);
      const next = () => { if (!document.body.contains(m) || i >= sk.lines.length) return; bub.textContent = sk.lines[i++]; bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop'); setTimeout(next, 1900); };
      next();
      $('#fin', m).onclick = () => { closeModal(m); render(); setTimeout(() => talkPactAsk(id), 250); };
    }
  };
  // 按住封印：兩支手機各自送「我還按著」，都按著才會慢慢變紅
  const holdWire = () => {
    const seal = $('#seal', m), red = $('#red', m), hint = $('#hint', m);
    let beat = 0;
    const send = (v) => col('talks').update(id, { [`hold.${me()}`]: v });
    const down = (e) => { e.preventDefault(); if (holding) return; holding = true; seal.classList.add('on'); send(now()); vibrate(15); beat = setInterval(() => send(now()), 700); };
    const up = () => { if (!holding) return; holding = false; seal.classList.remove('on'); clearInterval(beat); send(0); };
    seal.addEventListener('pointerdown', down); ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => seal.addEventListener(ev, up));
    m._onClose = () => { up(); cancelAnimationFrame(raf); };
    t0 = performance.now();
    const loop = (t) => {
      const dt = Math.min(100, t - t0); t0 = t;
      const x = talkById(id); if (!x) return;
      const pv = (x.hold || {})[p] || 0;
      if (pv !== pVal) { pVal = pv; pSeen = Date.now(); }
      const pHold = (pv > 0 && Date.now() - pSeen < 1800) || window.__holdPartner;
      if (holding && pHold) fill = Math.min(1, fill + dt / HOLD_MS); else fill = Math.max(0, fill - dt / (HOLD_MS * 3));
      red.style.opacity = fill.toFixed(3);
      seal.style.filter = `drop-shadow(0 0 ${(16 * fill).toFixed(1)}px rgba(200,40,60,${(.55 * fill).toFixed(2)}))`;
      hint.textContent = holding && pHold ? `${nick(p)}也按著了，不要放開～` : holding ? `等 ${nick(p)} 也按住…` : pHold ? `${nick(p)}按著了，快一起按～` : '\u00a0';
      if (fill >= 1 && !finishing) { finishing = true; up(); talkFinish(id); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  };
  draw(true);
  const tick = setInterval(() => { if (!document.body.contains(m)) return clearInterval(tick); draw(); }, 400);
};
async function talkFinish(id) {
  const x = talkById(id); if (!x || x.done) return;
  const ok = await S.store.coupleTx(S.cid, (c) => ((c.drops || {})[`talk-${id}`] ? null : { [`drops.talk-${id}`]: now() }));
  if (!ok) return;
  await col('talks').update(id, { done: now(), hold: {} });
  for (const u of S.couple.members || []) await addPoints(u, 10, '和好了', 'talk');
  await notify(partner(), 'talk', '我們和好了');
}
// 和好小劇場（三組隨機一組；台詞 12/20 她確認過）
const RITUAL_SKITS = [
  { art: () => `<div class="rs-two"><div style="transform:scaleX(-1)">${friendArt('orange')}</div><div>${friendArt('calico')}</div></div>`,
    lines: ['小魚乾：……你今天沒有撞我。', '晽晽貓貓：哼，今天放你一馬。', '小魚乾：那……我們和好？', '晽晽貓貓：和好可以，抱抱不行。'] },
  { art: () => `<div class="rs-one">${EMO.good['心動']()}</div>`, lines: ['小小黑：你們兩個都好了嗎？', '小小黑：那我要把你們的手放在一起喔。', '小小黑：好～和好成功！'] },
  { art: () => `<div class="rs-one">${EMO.bad['對不起']()}</div>`, lines: ['狗狗：汪！這朵給先說對不起的人。', '狗狗：……兩個都說了？那我再去叼一朵！'] },
];

// ---------- 和好後：要不要一起訂一條約定？ ----------
function talkPactAsk(id) {
  if (list('pacts').some((p) => p.fromTalk === id)) return;
  if (localStorage.getItem(`park-pactask-${id}-${me()}`)) return;
  localStorage.setItem(`park-pactask-${id}-${me()}`, '1');
  pactEditor({ fromTalk: id, title: '要不要一起訂一條約定？', sub: `可以跳過；寫好送給${nick(partner())}同意`, skip: true });
}
function pactEditor({ fromTalk = '', title = '新增一條約定', sub = '', skip = false, edit = null } = {}) {
  let topic = edit ? edit.topic : '';
  const m = openModal(`${mhead(title)}${sub ? `<div class="muted small" style="margin:-4px 0 10px">${esc(sub)}</div>` : ''}
    ${fromTalk ? `<div style="width:110px;margin:0 auto 6px">${STAMP2(110, -6, 'cat')}</div>` : ''}
    <textarea id="pt" rows="3" placeholder="例如：約好的事，前一天提醒對方一次">${edit ? esc(edit.text) : ''}</textarea>
    <div class="ts-f" style="font-size:13px">放在哪個主題</div><div class="rt-lines" id="tp">${PACT_TOPICS.map(([k, n]) => `<button class="chip${topic === k ? ' on' : ''}" data-k="${k}">${n}</button>`).join('')}</div>
    <div class="btn-row"><button class="btn ghost" id="sk">${skip ? '跳過' : '取消'}</button><button class="btn" id="go">送給${esc(nick(partner()))}同意</button></div>`, {});
  m.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { topic = b.dataset.k; m.querySelectorAll('[data-k]').forEach((c) => c.classList.toggle('on', c === b)); });
  $('#sk', m).onclick = () => closeModal(m);
  $('#go', m).onclick = async (e) => {
    const text = $('#pt', m).value.trim();
    if (!text) return toast('寫一條約定');
    if (!topic) return toast('選一個主題');
    e.target.disabled = true;
    if (edit) await col('pacts').update(edit.id, { text, topic, by: me(), agree: { [me()]: now() }, okAt: 0, no: false, at: now() });
    else await col('pacts').add({ text, topic, by: me(), agree: { [me()]: now() }, at: now(), fromTalk, okAt: 0 });
    await notify(partner(), 'pact', `${nick(me())} 寫了一條約定，要同意嗎？`, text);
    closeModal(m); sfx('pop'); toast(`送給${nick(partner())}了`); render();
  };
}

// ---------- 我們的約定 ----------
function pactReviewDue() { return pacts().filter((p) => pactOk(p) && now() > (p.reviewAt || ((p.okAt || p.at) + HALF_YEAR))); }
ACT.pacts = () => {
  const m = openModal('', {});
  const draw = () => {
    const due = pactReviewDue()[0];
    const pend = pacts().filter((p) => !pactOk(p) && !p.no);
    const ok = pacts().filter(pactOk);
    const row = (p) => `<div class="pact-row" data-act="pactView" data-id="${p.id}"><span class="pr-ok">${ic('check')}</span><div class="grow"><div>${esc(p.text)}</div><div class="small muted">${fmtDate(p.okAt || p.at)} 一起同意</div>
      ${p.fromTalk && talkById(p.fromTalk) ? `<div class="pr-from"><span style="width:20px;display:inline-block;vertical-align:middle">${STAMP2(20, 0, 'cat')}</span> 從 ${mdDate(talkById(p.fromTalk).done || talkById(p.fromTalk).at)} 那次和好來的</div>` : ''}</div></div>`;
    m.querySelector('.modal').innerHTML = `${mhead('我們的約定')}<div class="muted small" style="margin:-4px 0 12px">兩個人都同意的事</div>
      ${due ? `<div class="pact-due"><div class="pd-k">半年了，看一下這條</div><div class="pd-t">${esc(due.text)}</div><div class="btn-row"><button class="btn ghost" id="adj">想調整</button><button class="btn" id="keep">還適用</button></div></div>` : ''}
      ${pend.length ? `<div class="pact-h">等同意的</div>${pend.map((p) => `<div class="pact-row" data-act="pactView" data-id="${p.id}"><span class="pr-ok" style="opacity:.4">${ic('check')}</span><div class="grow"><div>${esc(p.text)}</div><div class="small muted">${(p.agree || {})[me()] ? `等 ${esc(nick(partner()))} 同意` : `${esc(nick(p.by))} 寫的，要同意嗎？`}</div></div><span class="muted">›</span></div>`).join('')}` : ''}
      ${PACT_TOPICS.map(([k, n, icn]) => { const L = ok.filter((p) => p.topic === k); return `<div class="pact-h">${ic(icn)} ${n}</div>${L.length ? L.map(row).join('') : '<div class="small muted" style="padding:6px 2px 4px">還沒有約定，聊完就會出現在這裡</div>'}`; }).join('')}
      <button class="btn ghost wide" id="add" style="border-style:dashed;margin-top:14px">＋ 新增一條約定</button>`;
    $('#add', m).onclick = () => pactEditor({});
    if (due) {
      $('#keep', m).onclick = async () => { await col('pacts').update(due.id, { reviewAt: now() + HALF_YEAR }); toast('好，再過半年問一次'); setTimeout(draw, 120); };
      $('#adj', m).onclick = () => { closeModal(m); pactEditor({ edit: due, title: '調整這條約定', sub: `改好送給${nick(partner())}同意` }); };
    }
  };
  draw();
  const tick = setInterval(() => { if (!document.body.contains(m)) return clearInterval(tick); }, 2000);
  m._onClose = () => clearInterval(tick);
};
const mdDate = (ts) => { const d = new Date(ts); return `${d.getMonth() + 1}/${d.getDate()}`; };
ACT.pactView = (el) => {
  const p = pactById(el.dataset.id); if (!p) return;
  const t = p.fromTalk && talkById(p.fromTalk);
  const mine = (p.agree || {})[me()];
  const m = openModal(`${mhead('約定')}<div class="pact-big">${esc(p.text)}</div>
    <div class="small muted center">${(PACT_TOPICS.find(([k]) => k === p.topic) || [, ''])[1]}</div>
    ${t ? `<div class="pact-link" data-act="talkView" data-id="${t.id}"><span style="width:22px;display:inline-block;vertical-align:middle">${STAMP2(22, 0, 'cat')}</span> 從 ${mdDate(t.done || t.at)} 那次和好來的 ›</div>` : ''}
    <div class="center small muted" style="margin-top:10px">${pactOk(p) ? `${fmtDate(p.okAt || p.at)} 一起同意` : mine ? `等 ${esc(nick(partner()))} 同意` : `${esc(nick(p.by))} 寫的`}</div>
    ${!pactOk(p) && !mine ? '<div class="btn-row"><button class="btn ghost" id="no">再想想</button><button class="btn" id="yes">同意</button></div>' : ''}
    ${pactOk(p) ? '<button class="btn ghost wide" id="ed" style="margin-top:12px">想調整</button>' : ''}`, { center: true });
  const y = $('#yes', m), n = $('#no', m), ed = $('#ed', m);
  if (y) y.onclick = async () => { await col('pacts').update(p.id, { [`agree.${me()}`]: now(), okAt: now(), reviewAt: now() + HALF_YEAR, no: false }); await notify(p.by, 'pact', `${nick(me())} 同意了約定`, p.text); sfx('chime'); toast('變成我們的約定了'); closeModal(m); render(); };
  if (n) n.onclick = async () => { await col('pacts').update(p.id, { no: true }); await notify(p.by, 'pact', `${nick(me())} 想再想想這條約定`, p.text); closeModal(m); render(); };
  if (ed) ed.onclick = () => { closeModal(m); pactEditor({ edit: p, title: '調整這條約定', sub: `改好送給${nick(partner())}同意` }); };
};

// ---------- 我們的紀錄 ----------
ACT.talkRecords = () => {
  let f = 'all';
  const m = openModal('', {});
  const draw = () => {
    const L = talks().filter((x) => f === 'all' || (f === 'good' ? x.kind === 'good' : x.kind === 'bad'));
    m.querySelector('.modal').innerHTML = `${mhead('我們的紀錄')}<div class="muted small" style="margin:-4px 0 10px">開心的、和好的，都留著</div>
      <div class="rt-lines">${[['all', '全部'], ['good', '開心的'], ['bad', '和好的']].map(([k, n]) => `<button class="chip${f === k ? ' on' : ''}" data-f="${k}">${n}</button>`).join('')}</div>
      ${L.length ? L.map((x) => { const d = new Date(x.at); return `<div class="rec-row" data-act="talkView" data-id="${x.id}"><div class="rr-d"><b>${d.getDate()}</b><span>${d.getMonth() + 1} 月</span></div>
        <div class="grow"><div class="small muted">${esc(nick(x.by))} → ${esc(nick(x.to))}</div><div class="rr-c">${(x.cards || []).map((n) => emoBadge(n, { size: 40, label: false })).join('')}</div>
        ${(x.kind === 'good' ? x.text : (x.what || x.feel || x.need)) ? `<div>${esc(x.kind === 'good' ? x.text : [x.what, x.feel, x.need].filter(Boolean).join('，'))}</div>` : ''}
        ${x.kind === 'bad' ? (x.done ? `<div class="talk-made sm"><div style="width:40px">${STAMP2(40, -6, 'cat')}</div><b>和好了</b></div>${pactLinkHTML(x)}` : `<div class="small muted">${talkPaused(x) ? '暫停中' : '還沒和好'}</div>`) : ''}</div></div>`; }).join('') : '<div class="muted center" style="padding:24px 0">還沒有紀錄</div>'}`;
    m.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { f = b.dataset.f; draw(); });
  };
  draw();
};
