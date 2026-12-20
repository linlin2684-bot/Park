// ============================================================
//  溝通區補上：存錢系列卡冊＋溝通區 14 個成就（12/20）
// ============================================================
// ---------- 存錢系列卡冊：自己的封面、9 格、只看自己那張 ----------
BOOK_META['存錢系列'] = { pal: 'F-queen', motif: 'savejar', pat: 'grid', sub: '一起存滿的目標', how: '在溝通區「一起存錢」存滿一個目標，兩人各掉一張' };
SERIES_SLOTS['存錢系列'] = () => Object.entries(SAVE_TYPES).map(([t, x]) => ({ title: x.title, rarity: 'SSR', how: `「${t}」的存錢目標存滿` }));
{
  const _bm = bookMotif;
  bookMotif = function (kind) { return kind === 'savejar' ? saveArtSVG('star') : _bm(kind); };
}

// ---------- 成就 ----------
ACH_CAT_MOTIF.talk = '<g class="e-ink-s" stroke-width="1.3" fill="none" stroke-linejoin="round"><path d="M-6.5 -5 H6.5 V3 H-1 L-4 6 V3 H-6.5 Z"/></g><path d="M0 1.6 C-1.6 .4 -3 -.6 -3 -2 C-3 -3 -2.2 -3.6 -1.4 -3.6 C-.8 -3.6 -.3 -3.2 0 -2.7 C.3 -3.2 .8 -3.6 1.4 -3.6 C2.2 -3.6 3 -3 3 -2 C3 -.6 1.6 .4 0 1.6 Z" class="e-ink-f"/>';
const TALK_ACH = [
  { id: 'tk_make1', name: '和好了', desc: '第一次一起蓋和好章', m: 'tkMake', goal: 1, tier: 's', mark: '和' },
  { id: 'tk_good1', name: '說出口', desc: '送出第一張開心的情緒卡', m: 'tkGood', goal: 1, tier: 'b', mark: '說' },
  { id: 'tk_good50', name: '甜言蜜語', desc: '累計送出 50 張開心的情緒卡', m: 'tkGood', goal: 50, tier: 's', mark: '甜' },
  { id: 'tk_chore10', name: '家事小幫手', desc: '收到 10 個「家」章', m: 'tkChore', goal: 10, tier: 'b', mark: '家' },
  { id: 'tk_chore100', name: '家事達人', desc: '收到 100 個「家」章', m: 'tkChore', goal: 100, tier: 'g', mark: '家' },
  { id: 'tk_wk1', name: '第一封小聊', desc: '兩個人第一次都答完每週小聊', m: 'tkWeekly', goal: 1, tier: 'b', mark: '聊' },
  { id: 'tk_wk10', name: '小聊十週', desc: '累計 10 週兩個人都答完', m: 'tkWeekly', goal: 10, tier: 's', mark: '週' },
  { id: 'tk_wk52', name: '聊了一整年', desc: '累計 52 週兩個人都答完', m: 'tkWeekly', goal: 52, tier: 'g', mark: '年' },
  { id: 'tk_topic1', name: '聊開了', desc: '聊完一個主題', m: 'tkTopic', goal: 1, tier: 'b', mark: '開' },
  { id: 'tk_topic4', name: '無話不談', desc: '四個主題都聊完', m: 'tkTopic', goal: 4, tier: 'g', mark: '談' },
  { id: 'tk_pact1', name: '第一條約定', desc: '兩個人一起同意第一條約定', m: 'tkPact', goal: 1, tier: 'b', mark: '約' },
  { id: 'tk_pact10', name: '說好了喔', desc: '一起同意 10 條約定', m: 'tkPact', goal: 10, tier: 's', mark: '好' },
  { id: 'tk_save1', name: '存滿了', desc: '第一個存錢目標存滿', m: 'tkSave', goal: 1, tier: 's', mark: '存' },
  { id: 'tk_save3', name: '存錢高手', desc: '存滿 3 個存錢目標', m: 'tkSave', goal: 3, tier: 'g', mark: '錢' },
].map((a) => ({ ...a, cat: 'talk' }));
TALK_ACH.forEach((a) => { if (!D.ACHIEVEMENTS.some((x) => x.id === a.id)) D.ACHIEVEMENTS.push(a); });
{
  const _am = achMetrics;
  achMetrics = function () {
    const base = _am();
    const ms = S.couple?.members || [];
    const both = (o) => ms.length === 2 && ms.every((u) => o && o[u]);
    let tkTopic = 0;
    try { tkTopic = TOPICS.filter((tp) => tp.q.every((_, i) => topicQState(tp.k, i) === 'both')).length; } catch (e) { /* 資料還沒載好 */ }
    return {
      ...base,
      tkMake: list('talks').filter((t) => t.kind !== 'good' && t.done).length,
      tkGood: list('talks').filter((t) => t.kind === 'good').length,
      tkChore: sum(list('chores'), (c) => c.stamps || 0),
      tkWeekly: list('weekly').filter((w) => both(w.ans)).length,
      tkTopic,
      tkPact: list('pacts').filter((p) => p.okAt).length,
      tkSave: (S.couple?.fundsDone || 0) + list('saves').filter((g) => g.done).length,
    };
  };
}

// ---------- 年度回顧：溝通區這一年（沒有資料的頁面不出現） ----------
function reviewTalk(Y, inY) {
  const out = [], ms = S.couple.members || [];
  const both = (o) => ms.length === 2 && ms.every((u) => o && o[u]);
  const top = (arr) => { const c = {}; arr.forEach((x) => { if (x) c[x] = (c[x] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1])[0]; };
  // 1 今年的心情
  const good = list('talks').filter((t) => t.kind === 'good' && inY(t.at));
  if (good.length) {
    const t = top(good.flatMap((x) => x.cards || []).filter((n) => EMO.good[n]));
    out.push({ i: t ? `<span class="rv-emo">${emoBadge(t[0], { size: 120, label: false })}</span>` : ic('heart'), n: t ? `「${esc(t[0])}」` : '', t: '今年最常送的心情', s: `今年送出 ${good.length} 張開心的情緒卡` });
  }
  // 2 家事章
  const ch = list('chores').filter((c) => inY(c.at));
  const stamps = sum(ch, (c) => c.stamps || 0);
  if (stamps) {
    const it = top(ch.flatMap((c) => c.items || []));
    out.push({ i: ic('stamp'), n: stamps, t: '今年收到的「家」章', s: it ? `最常幫忙的是「${esc(it[0])}」` : '' });
  }
  // 3 每週小聊
  const wk = list('weekly').filter((w) => String(w.wk || w.id).startsWith(String(Y)) && both(w.ans));
  if (wk.length) {
    const ani = top(wk.flatMap((w) => ms.flatMap((u) => (w.ans[u].q0 || []))));
    const fk = ani && Object.keys(FRIENDS).find((k) => FRIENDS[k].name === ani[0]);
    const same = {};
    wk.forEach((w) => WEEKLY_FIXED.forEach(([q], i) => { const A = w.ans[ms[0]]['q' + i] || [], B = w.ans[ms[1]]['q' + i] || []; if (A.some((x) => B.includes(x))) same[q] = (same[q] || 0) + 1; }));
    const sq = Object.entries(same).sort((a, b) => b[1] - a[1])[0];
    let art = ic('letter'); try { if (fk) art = `<span class="rv-fr">${friendArt(fk)}</span>`; } catch (e) { /* 沒有圖就用信封 */ }
    out.push({ i: art, n: '', t: `一起聊了 ${wk.length} 週`, s: [ani ? `我們最常像「${esc(ani[0])}」` : '', sq ? `最常「一樣！」的是「${esc(sq[0])}」` : ''].filter(Boolean).join('<br>') });
  }
  // 4 我們的約定
  const pk = list('pacts').filter((p) => p.okAt && inY(p.okAt)).sort((a, b) => a.okAt - b.okAt);
  if (pk.length) out.push({ i: ic('check'), n: '', t: `今年一起同意 ${pk.length} 條約定`, s: `第一條：「${esc(cut(pk[0].text, 24))}」` });
  // 5 一起存錢
  const saved = sum(list('deposits').filter((d) => inY(d.at) && d.amt > 0), (d) => d.amt) + sum(list('savedeps').filter((d) => inY(d.at) && d.amt > 0), (d) => d.amt);
  if (saved) {
    const done = list('saves').filter((g) => g.done && inY(g.done)).map((g) => g.name);
    const f = S.couple.fund || {}; if (f.doneAt && inY(f.doneAt)) done.unshift(f.name || '旅行基金');
    const g0 = saveGoals()[0];
    out.push({ i: saveJar(done.length ? 1 : .6, 90, g0 ? saveCol(g0) : JAR_COLS[0]), n: '', t: `今年一起存了 $${money(saved)}`, s: done.length ? `存滿了${done.map((n) => `「${esc(n)}」`).join('、')}` : '' });
  }
  // 6 聊完的主題
  let tdone = [];
  try { tdone = TOPICS.filter((tp) => tp.q.every((_, i) => topicQState(tp.k, i) === 'both')); } catch (e) { /* 還沒載好 */ }
  if (tdone.length) out.push({ i: ic('chat'), n: '', t: `今年聊完了${tdone.map((tp) => `「${tp.name}」`).join('')}`, s: '' });
  // 7 和好（不寫次數）
  if (list('talks').some((t) => t.kind !== 'good' && t.done && inY(t.done))) out.push({ i: `<span class="rv-seal">${STAMP2(130, -8, 'cat')}</span>`, n: '', t: '每一次，我們都有好好和好', s: '' });
  return out;
}
{
  const _rm = reviewMore;
  reviewMore = (Y, inY) => { const base = _rm(Y, inY); let extra = []; try { extra = reviewTalk(Y, inY); } catch (e) { console.warn(e); } return [...base, ...extra]; };
}
