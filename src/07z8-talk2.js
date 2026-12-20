// ============================================================
//  溝通區第 2 批（12/20 定案）：家事章、每週小聊、固定主題
//  資料：chores（我做了家事）、weekly（每週一份，id＝那週五的日期）、topics（每個主題一份）
// ============================================================

// ---------- 家事章 ----------
const choreOpts = () => [...CHORES, ...((S.couple && S.couple.choreOpts) || [])];
function choreTileHTML() {
  if (!partner()) return '';
  return `<button class="game-tile wide chore-tile" data-act="choreSay">${medal(ic('house'))}<div class="grow"><b>我做了家事</b><br><span>跟${esc(nick(partner()))}說一聲，他會幫你蓋章</span></div><span style="font-size:22px">›</span></button>`;
}
ACT.choreSay = () => {
  const p = partner(); if (!p) return;
  const sel = new Set();
  const m = openModal('', {});
  const draw = () => {
    m.querySelector('.modal').innerHTML = `${mhead('我做了家事')}<div class="muted small" style="margin:-4px 0 8px">做了哪些？可以選好幾個</div>
      <div class="rt-lines">${choreOpts().map((c) => `<button class="chip${sel.has(c) ? ' on' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <div class="add-row"><input id="cw" placeholder="我自己寫…"><button class="btn ghost" id="ca">加上去</button></div>
      <div class="small muted" style="margin-top:6px">自己寫的會留下來，下次也能選</div>
      <button class="btn wide" id="go" ${sel.size ? '' : 'disabled'}>跟${esc(nick(p))}說</button>`;
    m.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => { const c = b.dataset.c; sel.has(c) ? sel.delete(c) : sel.add(c); draw(); });
    $('#ca', m).onclick = async () => {
      const v = $('#cw', m).value.trim(); if (!v) return;
      if (!choreOpts().includes(v)) await S.store.coupleTx(S.cid, (c) => ({ choreOpts: [...((c && c.choreOpts) || []).filter((x) => x !== v), v] }));
      sel.add(v); setTimeout(draw, 80);
    };
    $('#go', m).onclick = async (e) => {
      e.target.disabled = true;
      await col('chores').add({ by: me(), to: p, items: [...sel], at: now(), stamps: 0, closed: false });
      await notify(p, 'stamp', `${nick(me())} 幫忙做家事了`, [...sel].join('、'));
      closeModal(m); sfx('pop'); toast(`跟${nick(p)}說了`); render();
    };
  };
  draw();
};
const choresForMe = () => list('chores').filter((c) => c.to === me() && !c.closed).sort((a, b) => a.at - b.at);
const NUM_SEAL = (n, rot) => `<svg viewBox="0 0 100 100" class="seal emb-C" style="transform:rotate(${rot}deg)"><circle cx="50" cy="50" r="46" class="e-ink-s" stroke-width="3.2" fill="none"/><circle cx="50" cy="50" r="39" class="e-ink-s" stroke-width="1" fill="none"/>${Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `<circle cx="${(50 + Math.cos(a) * 42.5).toFixed(1)}" cy="${(50 + Math.sin(a) * 42.5).toFixed(1)}" r="${i % 6 ? 0.9 : 1.6}" class="e-ink-f"/>`; }).join('')}<circle cx="50" cy="50" r="29" class="e-acc-s" stroke-width="1" fill="none" stroke-dasharray="2.5 3"/><path d="M50 14 l1.6 3.6 l3.6 1.6 l-3.6 1.6 l-1.6 3.6 l-1.6 -3.6 l-3.6 -1.6 l3.6 -1.6 z" class="e-ink-f"/><text x="50" y="63" text-anchor="middle" class="e-ink-f seal-ch" style="font-size:34px">${n}</text></svg>`;
const STAMPER = '<svg viewBox="0 0 60 80" style="width:100%"><ellipse cx="30" cy="14" rx="11" ry="11" fill="#c98a4b" stroke="#8a5a2a" stroke-width="1.4"/><ellipse cx="27" cy="10" rx="4" ry="3" fill="#fff" opacity=".35"/><path d="M24 22 h12 v22 h-12z" fill="#b97a3e" stroke="#8a5a2a" stroke-width="1.4"/><path d="M12 44 h36 q4 0 4 4 v8 h-44 v-8 q0 -4 4 -4z" fill="#8f2c4a" stroke="#5e1a30" stroke-width="1.4"/><rect x="8" y="56" width="44" height="7" rx="2" fill="#5e1a30"/></svg>';
const ROTS = [-8, 5, -3, 9, -11, 4, -6, 8, -2, 6];
ACT.choreStamp = (el) => {
  const c = list('chores').find((x) => x.id === el.dataset.id) || choresForMe()[0]; if (!c) return;
  let n = 0, busy = false;
  const m = openModal('', { center: true, cls: 'chore-pop' });
  const slots = () => Math.max(5, Math.ceil((n + 1) / 5) * 5);
  m.querySelector('.modal').innerHTML = `<div class="cp-top"><div class="cp-cat">${EMO.good['被照顧']()}</div>
      ${[[18, 30, '#f2b33d', 0], [78, 14, '#ff8fab', .4], [10, 70, '#ff8fab', .8], [88, 64, '#f2b33d', .2]].map(([x, y, col, d]) => `<svg class="cp-tw" viewBox="-6 -6 12 12" style="left:${x}%;top:${y}%;animation-delay:${d}s"><path d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6Z" fill="${col}"/></svg>`).join('')}</div>
    <div class="cp-fade"><h2 class="center" style="font-size:21px">${esc(nick(c.by))}幫忙做家事了！</h2><div class="cp-items">${(c.items || []).map((x) => `<span class="chip on">${esc(x)}</span>`).join('')}</div></div>
    <div class="cp-fade" style="animation-delay:.25s"><div class="center small muted" style="margin:12px 0 8px">這次蓋的</div><div class="cp-row emb-C" id="row"></div></div>
    <div class="center small muted" id="msg" style="min-height:36px;margin-top:10px">想謝謝他幾次就蓋幾個</div>
    <div class="btn-row"><button class="btn ghost" id="later">晚點再蓋</button><button class="btn" id="st" style="flex:2">蓋章</button></div>`;
  const row = $('#row', m), stp = document.createElement('div'); stp.className = 'cp-stamper'; stp.innerHTML = STAMPER;
  const drawRow = () => { row.innerHTML = Array.from({ length: slots() }, (_, i) => `<div class="stamp-slot${i < n ? ' on' : ''}">${i < n ? NUM_SEAL(i + 1, ROTS[i % 10]) : `<span>${i + 1}</span>`}</div>`).join(''); row.appendChild(stp); place(); };
  const place = () => { const s = row.children[n]; if (s) { stp.style.left = (s.offsetLeft + s.offsetWidth / 2 - 23) + 'px'; stp.style.top = (s.offsetTop - 50) + 'px'; } };
  drawRow();
  $('#st', m).onclick = async () => {
    if (busy) return; busy = true; m.dataset.busy = '1';
    stp.classList.remove('down'); void stp.offsetWidth; stp.classList.add('down');
    await sleep(210);
    n++; sfx('stamp'); vibrate(40);
    m.querySelector('.modal').classList.remove('shake'); void m.offsetWidth; m.querySelector('.modal').classList.add('shake');
    drawRow(); const s = row.children[n - 1]; s.classList.add('fresh');
    const b = document.createElement('div'); b.className = 'cp-burst'; b.innerHTML = Array.from({ length: 8 }, (_, k) => { const a = k / 8 * Math.PI * 2; return `<i style="--x:${Math.cos(a) * 34}px;--y:${Math.sin(a) * 34}px;background:${k % 2 ? '#f2b33d' : '#eb8aa4'}"></i>`; }).join(''); s.appendChild(b);
    $('#msg', m).innerHTML = `這次蓋了 <b class="cp-n">${n}</b> 個章給${esc(nick(c.by))}<br><span class="small">${esc(nick(c.by))}的集點章會多 ${n} 個「家」章</span>`;
    $('#st', m).textContent = '再蓋一個'; $('#later', m).textContent = '好了';
    await addStamp(c.by, '蓋章：做家事', { notifyText: `${nick(me())} 幫你蓋了家事章 📮` });
    await col('chores').update(c.id, { stamps: n });
    busy = false; delete m.dataset.busy;
  };
  $('#later', m).onclick = async () => {
    if (n) { await col('chores').update(c.id, { closed: true, stampedAt: now() }); toast(`蓋了 ${n} 個章給${nick(c.by)}`); }
    closeModal(m); render();
  };
};
const chorePopped = new Set();
{ const _dr = doRender; doRender = function () { _dr(); const c = choresForMe()[0]; if (c && !chorePopped.has(c.id) && !document.querySelector('.modal-back, .anniv-intro, .tour, .story')) setTimeout(() => { if (chorePopped.has(c.id) || document.querySelector('.modal-back, .anniv-intro, .tour, .story')) return; chorePopped.add(c.id); ACT.choreStamp({ dataset: { id: c.id } }); }, 1200); }; }

// ---------- 每週小聊 ----------
const DAY = 86400000;
function weeklyFri(d = new Date()) { const x = new Date(d); x.setHours(0, 0, 0, 0); const back = (x.getDay() + 2) % 7; x.setDate(x.getDate() - back); return x; }   // 星期五＝0、六＝1、日＝2、一＝3…
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const weeklyOpen = () => [5, 6, 0].includes(new Date().getDay());
const weeklyKey = () => ymd(weeklyFri());
const weeklyDoc = (k = weeklyKey()) => list('weekly').find((w) => w.id === k) || { id: k, ans: {}, seen: {} };
const weeklyRot = (k) => WEEKLY_ROT[Math.floor(new Date(k).getTime() / (7 * DAY)) % WEEKLY_ROT.length];
const weeklyQs = (k) => [...WEEKLY_FIXED, weeklyRot(k)];
// 信封要不要出現：星期五～日還沒寫→亮；寫完熄掉；兩個人都寫完→亮到看了；過了星期天只有對方寫→亮給你看
function weeklyState() {
  const p = partner(); if (!p) return '';
  const k = weeklyKey(), w = weeklyDoc(k), a = w.ans || {};
  if (weeklyOpen() && !a[me()]) return 'write';
  if (a[me()] && a[p] && !(w.seen || {})[me()]) return 'reveal';
  if (!weeklyOpen() && a[p] && !a[me()] && !(w.seen || {})[me()]) return 'reveal';
  return '';
}
const ENV_SVG = '<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3.5 7 L12 13 L20.5 7"/><path d="M12 11.2 c-1.6-1.2-2.4-2.4-1.6-3.2 c.6-.6 1.3-.2 1.6.4 c.3-.6 1-1 1.6-.4 c.8.8 0 2-1.6 3.2z" fill="currentColor" stroke="none"/></svg>';
{ const _rt = renderTop; renderTop = function () { _rt(); const st = weeklyState(); const pill = document.querySelector('#top .pill2'); if (st && pill && S.tab === 'home') pill.insertAdjacentHTML('afterend', `<button class="icon-btn wk-env" data-act="weekly" aria-label="每週小聊">${ENV_SVG}</button>`); }; }
function weeklyTileHTML() {
  if (!partner()) return '';
  const st = weeklyState();
  return `<button class="game-tile wide wk-tile" data-act="weekly">${medal(ic('letter'))}<div class="grow"><b>每週小聊</b><br><span>${st === 'write' ? '這週的題目來了' : st === 'reveal' ? '兩個人的答案可以看了' : '星期五～星期天的小報告，兩個人都答完才看得到'}</span></div>${st ? '<span class="badge-dot">!</span>' : ''}<span style="font-size:22px">›</span></button>`;
}
{ const _ht = homeTodos; homeTodos = function () { const t = _ht(); const st = weeklyState(); if (st === 'reveal') t.unshift({ icon: '<i data-ic="letter"></i>', text: '這週的小聊可以看答案了', act: 'weekly', btn: '看看' });
  for (const c of choresForMe()) t.unshift({ icon: '<i data-ic="stamp"></i>', text: `${nick(c.by)} 幫忙做家事了`, act: 'choreStamp', id: c.id, btn: '蓋章' });
  for (const tp of TOPICS) { const d = topicDoc(tp.k); if (d.next && now() >= d.next) t.unshift({ icon: '<i data-ic="chat"></i>', text: `約好今天聊「${tp.name}」`, act: 'topic', k: tp.k, btn: '去聊' }); }
  return t; }; }
{ const _nb = navBadges; navBadges = function () { const b = _nb(); b.talk = (b.talk || 0) + choresForMe().length + (weeklyState() ? 1 : 0); return b; }; }

ACT.weekly = () => {
  const st = weeklyState();
  if (st === 'write') return weeklyWrite();
  if (st === 'reveal') return weeklyReveal(weeklyKey());
  weeklyHistory();
};
function weeklyWrite() {
  const k = weeklyKey(), qs = weeklyQs(k), p = partner();
  const ans = qs.map(() => new Set()), extra = qs.map(() => []);
  let mood = [];
  const m = openModal('', {});
  const d = weeklyFri();
  const draw = () => {
    const y = m.querySelector('.modal').scrollTop;
    m.querySelector('.modal').innerHTML = `${mhead('每週小聊')}<div class="muted small" style="margin:-4px 0 12px">${d.getMonth() + 1}/${d.getDate()} 星期五・兩個人都答完才看得到對方的・答完各 +10 點</div>
      ${qs.map(([q, opts], i) => `<div class="wk-q"><div class="wk-qt">${i === 4 ? '<span class="wk-rot">這週的題目</span>' : ''}${esc(q)}</div>
        ${opts.length ? `<div class="rt-lines">${[...opts, ...extra[i]].map((o) => `<button class="chip${ans[i].has(o) ? ' on' : ''}" data-i="${i}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}<button class="chip wk-add" data-add="${i}">＋ 自己寫</button></div>`
          : `<textarea data-t="${i}" rows="2" placeholder="寫下來…">${esc([...ans[i]][0] || '')}</textarea>`}</div>`).join('')}
      <div class="wk-q"><div class="wk-qt">這週的心情</div><div class="wk-mood">${mood.map((n) => emoBadge(n, { size: 54 })).join('')}<button class="chip wk-add" id="mood">${mood.length ? '換一下' : '選一張'}</button></div></div>
      <button class="btn wide" id="go">答好了</button><div class="center small muted" style="margin-top:8px">每一題都可以跳過</div>`;
    m.querySelector('.modal').scrollTop = y;
    m.querySelectorAll('[data-o]').forEach((b) => b.onclick = () => { const s = ans[+b.dataset.i]; s.has(b.dataset.o) ? s.delete(b.dataset.o) : s.add(b.dataset.o); draw(); });
    m.querySelectorAll('[data-add]').forEach((b) => b.onclick = async () => { const i = +b.dataset.add; const v = await promptBox('自己寫', { placeholder: '寫下來' }); if (v) { extra[i].push(v); ans[i].add(v); } draw(); });
    m.querySelectorAll('[data-t]').forEach((t) => t.oninput = () => { ans[+t.dataset.t] = new Set(t.value.trim() ? [t.value.trim()] : []); });
    $('#mood', m).onclick = async () => { mood = await emoPick(mood); draw(); };
    $('#go', m).onclick = async (e) => {
      e.target.disabled = true;
      const out = { at: now(), mood }; qs.forEach((_, i) => out['q' + i] = [...ans[i]]);
      await col('weekly').set(k, { id: k, wk: k }, true);
      await col('weekly').update(k, { [`ans.${me()}`]: out });
      const ok = await S.store.coupleTx(S.cid, (c) => ((c.drops || {})[`weekly-${k}-${me()}`] ? null : { [`drops.weekly-${k}-${me()}`]: now() }));
      if (ok) await addPoints(me(), 10, '每週小聊', 'weekly');
      await notify(p, 'talk', `${nick(me())} 答好了這週的小聊`);
      sfx('chime');
      const both = (weeklyDoc(k).ans || {})[p];
      if (both) { closeModal(m); weeklyReveal(k); render(); return; }
      m.querySelector('.modal').innerHTML = `${mhead('每週小聊')}<div class="center" style="padding:6px 0"><div style="width:130px;margin:0 auto">${EMO.good['期待']()}</div>
        <h2 style="font-size:20px;margin-top:6px">你答好了！</h2><div class="muted small" style="margin-top:6px;line-height:1.7">${esc(nick(p))}答完就能看到彼此的答案<br>已經跟${esc(nick(p))}說了</div>
        <div class="rt-lines" style="justify-content:center;margin-top:14px"><span class="chip on">${esc(nick(me()))} 答好了</span><span class="chip">${esc(nick(p))} 還沒答</span></div></div><button class="btn ghost wide" data-act="close">好</button>`;
      render();
    };
  };
  draw();
}
function emoPick(cur = []) {
  return new Promise((res) => {
    const sel = new Set(cur);
    const m = openModal('', { onClose: () => res([...sel]) });
    const draw = () => {
      m.querySelector('.modal').innerHTML = `${mhead('這週的心情')}<div class="muted small" style="margin:-4px 0 6px">可以選好幾張</div>
        <div class="emo-lab">開心感動的</div><div class="emo-grid">${EMO_GOOD.map((n) => emoBadge(n, { sel: sel.size ? sel.has(n) : null })).join('')}</div>
        <div class="emo-lab">不舒服的</div><div class="emo-grid">${EMO_BAD.map((n) => emoBadge(n, { sel: sel.size ? sel.has(n) : null })).join('')}</div>
        <button class="btn wide" id="ok">好了</button>`;
      m.querySelectorAll('.emo-b[data-n]').forEach((b) => b.onclick = () => { const n = b.dataset.n; sel.has(n) ? sel.delete(n) : sel.add(n); const y = m.querySelector('.modal').scrollTop; draw(); m.querySelector('.modal').scrollTop = y; });
      $('#ok', m).onclick = () => closeModal(m);
    };
    draw();
  });
}
function weeklyReveal(k) {
  const w = weeklyDoc(k), p = partner(), a = w.ans || {}, A = a[me()] || {}, B = a[p] || {};
  if (!(w.seen || {})[me()]) col('weekly').update(k, { [`seen.${me()}`]: now() });
  const qs = weeklyQs(k);
  const col2 = (who, L, cls, same) => `<div class="wk-ans ${cls}"><div class="small muted">${esc(nick(who))}</div>${L && L.length ? L.map((x) => `<div class="${same.includes(x) ? 'same' : ''}">${esc(x)}</div>`).join('') : '<div class="muted">（沒有答）</div>'}</div>`;
  const stuck = [[me(), A], [p, B]].find(([, X]) => (X.q2 || []).some((v) => v !== '完全沒有'));
  const d = new Date(k);
  openModal(`${mhead(`${d.getMonth() + 1}/${d.getDate()} 的小聊`)}<div class="muted small" style="margin:-4px 0 12px">${a[me()] && a[p] ? '兩個人都答好了・各 +10 點' : `${esc(nick(a[me()] ? me() : p))} 的答案`}</div>
    ${qs.map(([q], i) => { const L1 = A['q' + i] || [], L2 = B['q' + i] || [], same = L1.filter((x) => L2.includes(x));
      return `<div class="wk-q"><div class="wk-qt">${esc(q)}${same.length ? '<span class="wk-same">一樣！</span>' : ''}</div><div class="wk-two">${col2(me(), L1, 'me', same)}${col2(p, L2, 'him', same)}</div></div>`; }).join('')}
    <div class="wk-q"><div class="wk-qt">這週的心情</div><div class="wk-two"><div class="wk-mood">${(A.mood || []).map((n) => emoBadge(n, { size: 50 })).join('') || '<span class="muted small">沒有選</span>'}</div><div class="wk-mood">${(B.mood || []).map((n) => emoBadge(n, { size: 50 })).join('') || '<span class="muted small">沒有選</span>'}</div></div></div>
    ${stuck ? `<div class="talk-txt">${esc(nick(stuck[0]))}這週${(stuck[1].q2 || []).includes('想找時間聊聊') ? '想找時間聊聊' : '有一點點卡卡的'}，要不要找時間聊聊？<div class="btn-row"><button class="btn ghost" data-act="close">之後再說</button><button class="btn" data-act="talkSayFromWeekly">開一場「我想說說」</button></div></div>` : ''}`, {});
  render();
}
ACT.talkSayFromWeekly = () => { closeAll(); ACT.talkSay(); };
function weeklyHistory() {
  const L = list('weekly').filter((w) => Object.keys(w.ans || {}).length).sort((a, b) => (a.id < b.id ? 1 : -1));
  openModal(`${mhead('每週小聊')}<div class="muted small" style="margin:-4px 0 12px">${weeklyOpen() ? '這週的你答好了，等對方答完' : '星期五～星期天才能寫喔'}</div>
    ${L.length ? L.map((w) => { const d = new Date(w.id), n = Object.keys(w.ans || {}).length; return `<div class="rec-row" data-act="weeklyOpen" data-k="${w.id}"><div class="rr-d"><b>${d.getDate()}</b><span>${d.getMonth() + 1} 月</span></div><div class="grow">${n > 1 ? '兩個人都答了' : `${esc(nick(Object.keys(w.ans)[0]))} 答了`}</div><span class="muted">›</span></div>`; }).join('') : '<div class="muted center" style="padding:20px 0">還沒有小聊</div>'}`, {});
}
ACT.weeklyOpen = (el) => {
  const k = el.dataset.k, w = weeklyDoc(k), a = w.ans || {};
  if (k === weeklyKey() && weeklyOpen() && !(a[me()] && a[partner()])) return toast(a[me()] ? '等對方答完才看得到' : '先答完才看得到');
  closeAll(); weeklyReveal(k);
};

// ---------- 固定主題 ----------
const topicDoc = (k) => list('topics').find((t) => t.id === k) || { id: k, ans: {} };
const topicOpts = (k, i) => [...TOPICS.find((t) => t.k === k).q[i][1], ...(((S.couple || {}).topicOpts || {})[k] || {})[i] || []];
function topicQState(k, i) {
  const a = topicDoc(k).ans || {}, p = partner();
  const m1 = (a[me()] || {})[i], m2 = (a[p] || {})[i];
  return m1 && m2 ? 'both' : m1 ? 'me' : m2 ? 'him' : 'none';
}
function topicSub(tp) {
  const st = tp.q.map((_, i) => topicQState(tp.k, i));
  if (st.every((s) => s === 'none')) return '還沒開始聊';
  if (st.every((s) => s === 'both')) return '都聊完了';
  if (st.some((s) => s === 'him')) return `${nick(partner())}答了，換你`;
  return '聊到一半';
}
function topicTilesHTML() {
  if (!partner()) return '';
  return `<div class="talk-h">${ic('chat')} 我們來聊聊</div><div class="game-tiles">${TOPICS.map((tp) => `<button class="game-tile" data-act="topic" data-k="${tp.k}"><span class="gi">${medal(ic(tp.ic))}</span><b>${tp.name}</b><span>${esc(topicSub(tp))}</span></button>`).join('')}</div>`;
}
const ST_TXT = { both: ['兩個人都答了', 'b'], me: ['等{p}回答', 'm'], him: ['{p}答了，換你', 'h'], none: ['還沒答', 'n'] };
ACT.topic = (el) => {
  const k = el.dataset.k, tp = TOPICS.find((t) => t.k === k); if (!tp) return;
  const d = topicDoc(k); if (d.next && now() >= d.next) col('topics').set(k, { next: 0 }, true);
  const m = openModal('', {});
  const draw = () => {
    m.querySelector('.modal').innerHTML = `${mhead(tp.name)}<div class="muted small" style="margin:-4px 0 12px">不用一次聊完，想答哪題就答哪題</div>
      <div class="btn-row" style="margin-top:0"><button class="btn" id="go">接著答</button><button class="btn ghost" id="dr">看結論草稿</button></div>
      ${tp.q.map(([q], i) => { const s = topicQState(k, i), [t, c] = ST_TXT[s]; return `<div class="tq-row" data-i="${i}"><span class="tq-n">${i + 1}</span><div class="grow">${esc(q)}</div>${s === 'none' ? '' : `<span class="chip tq-${c}">${esc(t.replace('{p}', nick(partner())))}</span>`}</div>`; }).join('')}
      <button class="btn ghost wide" id="nx">下次再聊（選一天提醒我們）</button>`;
    $('#go', m).onclick = () => { const i = tp.q.findIndex((_, j) => !((topicDoc(k).ans || {})[me()] || {})[j]); topicAnswer(k, i < 0 ? 0 : i, draw); };
    $('#dr', m).onclick = () => topicDraft(k);
    $('#nx', m).onclick = async () => { const v = await promptDate('哪天再聊？'); if (!v) return; await col('topics').set(k, { id: k, next: v }, true); toast('到那天會提醒你們'); };
    m.querySelectorAll('.tq-row').forEach((r) => r.onclick = () => { const i = +r.dataset.i; topicQState(k, i) === 'both' ? topicCompare(k, i) : topicAnswer(k, i, draw); });
  };
  draw();
};
function promptDate(title) {
  return new Promise((res) => {
    const d = new Date(now() + 7 * DAY);
    const m = openModal(`${mhead(esc(title))}<input type="date" id="pd" value="${ymd(d)}"><div class="btn-row"><button class="btn" id="ok">好</button></div>`, { center: true, onClose: () => res(null) });
    $('#ok', m).onclick = () => { const v = $('#pd', m).value; m._onClose = null; m.remove(); if (!v) return res(null); const [y, mo, da] = v.split('-').map(Number); res(new Date(y, mo - 1, da, 8).getTime()); };
  });
}
function topicAnswer(k, i, back) {
  const tp = TOPICS.find((t) => t.k === k);
  const m = openModal('', {});
  const go = (i) => {
    const [q, , single] = tp.q[i];
    const cur = new Set(((topicDoc(k).ans || {})[me()] || {})[i] || []);
    const draw = () => {
      m.querySelector('.modal').innerHTML = `${mhead(esc(q))}<div class="muted small" style="margin:-4px 0 10px">${single ? '選一個' : '可以選好幾個'}</div>
        <div class="rt-lines">${topicOpts(k, i).map((o) => `<button class="chip${cur.has(o) ? ' on' : ''}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>
        <div class="add-row"><input id="cw" placeholder="我自己寫…"><button class="btn ghost" id="ca">加上去</button></div>
        <div class="small muted" style="margin-top:6px">自己寫的會留下來，下次也能選</div>
        <div class="btn-row"><button class="btn ghost" id="stop">先到這裡</button><button class="btn" id="nx" style="flex:2">${i < tp.q.length - 1 ? '下一題' : '好了'}</button></div>`;
      m.querySelectorAll('[data-o]').forEach((b) => b.onclick = () => { const o = b.dataset.o; if (single) { cur.clear(); cur.add(o); } else (cur.has(o) ? cur.delete(o) : cur.add(o)); draw(); });
      $('#ca', m).onclick = async () => {
        const v = $('#cw', m).value.trim(); if (!v) return;
        if (!topicOpts(k, i).includes(v)) await S.store.coupleTx(S.cid, (c) => { const L = (((c || {}).topicOpts || {})[k] || {})[i] || []; return { [`topicOpts.${k}.${i}`]: [...L.filter((x) => x !== v), v] }; });
        if (single) cur.clear(); cur.add(v); setTimeout(draw, 80);
      };
      const save = async () => {
        if (!cur.size) return;
        await col('topics').set(k, { id: k }, true);
        await col('topics').update(k, { [`ans.${me()}.${i}`]: [...cur] });
        if (topicQState(k, i) !== 'both') notify(partner(), 'talk', `${nick(me())} 在「${tp.name}」答了一題`);
        const mine = (topicDoc(k).ans || {})[me()] || {};
        if (tp.q.every((_, j) => (j === i ? cur.size : mine[j]))) {
          const ok = await S.store.coupleTx(S.cid, (c) => ((c.drops || {})[`topic-${k}-${me()}`] ? null : { [`drops.topic-${k}-${me()}`]: now() }));
          if (ok) { await addPoints(me(), 20, `「${tp.name}」全部答完`, 'topic'); toast(`「${tp.name}」全部答完了！+20 點`); confetti(40); }
        }
      };
      $('#stop', m).onclick = async () => { await save(); closeModal(m); back && back(); render(); };
      $('#nx', m).onclick = async () => {
        await save();
        if (topicQState(k, i) === 'both') { closeModal(m); back && back(); topicCompare(k, i, true); return; }
        if (i < tp.q.length - 1) go(i + 1); else { closeModal(m); back && back(); render(); }
      };
    };
    draw();
  };
  go(i);
}
function topicCompare(k, i, more) {
  const tp = TOPICS.find((t) => t.k === k), a = topicDoc(k).ans || {}, p = partner();
  const L1 = (a[me()] || {})[i] || [], L2 = (a[p] || {})[i] || [], same = L1.filter((x) => L2.includes(x));
  const diff = [...L1, ...L2].filter((x, j, arr) => !same.includes(x) && arr.indexOf(x) === j);
  const col2 = (who, L, cls) => `<div class="wk-ans ${cls}"><div class="small muted">${esc(nick(who))}</div>${L.map((x) => `<div class="${same.includes(x) ? 'same' : ''}">${same.includes(x) ? '✓ ' : ''}${esc(x)}</div>`).join('')}</div>`;
  const m = openModal(`${mhead(esc(tp.q[i][0]))}<div class="muted small" style="margin:-4px 0 10px">兩個人都答了</div><div class="wk-two">${col2(me(), L1, 'me')}${col2(p, L2, 'him')}</div>
    ${same.length ? `<div class="tc-same"><b>一樣的</b>：${same.map(esc).join('、')}<br><span class="small">已經放進結論草稿</span></div>` : ''}
    ${diff.length ? `<div class="tc-diff"><b>不一樣的</b>：${diff.map(esc).join('、')}<br><span class="small muted">可以聊聊，再一起寫進結論</span></div>` : ''}
    ${more && i < tp.q.length - 1 ? '<button class="btn wide" id="nx">下一題</button>' : '<button class="btn ghost wide" data-act="close">好</button>'}`, {});
  const nx = $('#nx', m); if (nx) nx.onclick = () => { closeModal(m); topicAnswer(k, i + 1); };
}
function topicDraftData(k) {
  const tp = TOPICS.find((t) => t.k === k), a = topicDoc(k).ans || {}, p = partner();
  const agree = [], diff = [];
  tp.q.forEach(([q], i) => {
    const L1 = (a[me()] || {})[i], L2 = (a[p] || {})[i]; if (!L1 || !L2) return;
    const same = L1.filter((x) => L2.includes(x));
    if (same.length) agree.push([q, same]);
    const o1 = L1.filter((x) => !same.includes(x)), o2 = L2.filter((x) => !same.includes(x));
    if (o1.length || o2.length) diff.push([q, o1, o2]);
  });
  return { tp, agree, diff };
}
function topicDraft(k) {
  const { tp, agree, diff } = topicDraftData(k), p = partner();
  const m = openModal(`${mhead('結論草稿')}<div class="muted small" style="margin:-4px 0 10px">${tp.name}</div>
    <div class="td-h g">我們一樣的</div>${agree.length ? agree.map(([q, L]) => `<div class="td-g"><div class="small">${esc(q)}</div><b>${L.map(esc).join('、')}</b></div>`).join('') : '<div class="small muted">還沒有兩個人都答的題目</div>'}
    <div class="td-h d">想法不一樣的</div>${diff.length ? diff.map(([q, A, B]) => `<div class="td-d"><div class="small muted">${esc(q)}</div><div class="wk-two"><div><span class="td-who me">${esc(nick(me()))}</span><br>${A.length ? A.map(esc).join('、') : '—'}</div><div><span class="td-who him">${esc(nick(p))}</span><br>${B.length ? B.map(esc).join('、') : '—'}</div></div></div>`).join('') : '<div class="small muted">沒有不一樣的</div>'}
    <button class="btn ghost wide" id="cp">複製全部文字</button>
    <div class="ts-f">寫進我們的約定</div><textarea id="pl" rows="3" placeholder="一行一條，例如：約會輪流請"></textarea>
    <div class="small muted" style="margin-top:6px">兩個人都按同意，就會變成「我們的約定」，半年後會問一次還適用嗎</div>
    <div class="btn-row"><button class="btn ghost" id="nx">下次再聊</button><button class="btn" id="go" style="flex:2">送出給${esc(nick(p))}同意</button></div>`, {});
  $('#cp', m).onclick = async () => {
    const txt = `【${tp.name}】結論草稿\n\n我們一樣的：\n${agree.map(([q, L]) => `・${q} ${L.join('、')}`).join('\n') || '（沒有）'}\n\n想法不一樣的：\n${diff.map(([q, A, B]) => `・${q}\n  ${nick(me())}：${A.join('、') || '—'}\n  ${nick(p)}：${B.join('、') || '—'}`).join('\n') || '（沒有）'}`;
    try { await navigator.clipboard.writeText(txt); toast('複製好了'); } catch (e) { await promptBox('複製下面的文字', { value: txt, multiline: true }); }
  };
  $('#nx', m).onclick = async () => { const v = await promptDate('哪天再聊？'); if (!v) return; await col('topics').set(k, { id: k, next: v }, true); toast('到那天會提醒你們'); };
  $('#go', m).onclick = async (e) => {
    const lines = $('#pl', m).value.split('\n').map((s) => s.trim()).filter(Boolean);
    if (!lines.length) return toast('寫一條約定');
    e.target.disabled = true;
    for (const text of lines) await col('pacts').add({ text, topic: k, by: me(), agree: { [me()]: now() }, at: now(), fromTalk: '', okAt: 0, fromTopic: k });
    await notify(p, 'pact', `${nick(me())} 寫了 ${lines.length} 條約定，要同意嗎？`, tp.name);
    closeModal(m); sfx('pop'); toast(`送給${nick(p)}了`); render();
    if (typeof topicSaveAsk === 'function' && k === 'money') topicSaveAsk(agree, lines);
  };
}
