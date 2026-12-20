// ============================================================
//  小動物送心情（12/20）：對方傳心情卡，卡上那隻小動物叼著卡走進來，
//  停在底下分頁上方等你點；沒點不會走。不舒服的走慢一點、比較安靜。
// ============================================================
const EMO_WHO = {
  開心: 'gungun', 感動: 'tuxedo', 幸福: 'black', 被照顧: 'black', 被在乎: 'black', 安心: 'haohao', 驕傲: 'abian', 謝謝你: 'white', 想你: 'orange', 心動: 'black', 好好笑: 'shark', 期待: 'haohao',
  受傷: 'black', 生氣: 'orange', 委屈: 'calico', 焦慮: 'haohao', 不安: 'white', 難過: 'doggy', 想被理解: 'abian', 想被抱抱: 'gungun', 需要安靜: 'shark', 說不出來: 'haohao', 吃醋: 'white', 失望: 'black', 好累: 'haohao', 被忽略: 'calico', 對不起: 'doggy',
};
function courierDue() {
  if (!partner()) return [];
  return talks().filter((x) => x.to === me() && !(x.seen || {})[me()] && (x.kind === 'good' || (!x.ack && !x.done))).reverse();
}
function courierSync() {
  const due = courierDue(), cur = document.querySelector('.mood-courier');
  if (!due.length || document.querySelector('.modal-back, .anniv-intro, .story, .tour')) { if (cur && !due.length) cur.remove(); return; }
  const x = due[0], key = x.id + ':' + due.length;
  if (cur && cur.dataset.key === key) return;
  if (cur) cur.remove();
  const n = (x.cards || [])[0] || (x.kind === 'good' ? '開心' : '說不出來');
  const k = FRIENDS[EMO_WHO[n]] ? EMO_WHO[n] : 'haohao';
  const el = walker(k, `mood-courier ${x.kind === 'good' ? 'good' : 'bad'}${cur ? ' here' : ''}`);
  el.dataset.key = key;
  el.insertAdjacentHTML('beforeend', `<span class="mc-card">${emoBadge(n, { size: 24, label: false })}${due.length > 1 ? `<i class="mc-n">${due.length}</i>` : ''}</span>
    <span class="mc-say">${esc(nick(x.by))}${x.kind === 'good' ? '傳了心情給你' : '想跟你說說'}<small>點我看看</small></span>`);
  el.onclick = () => {
    if (x.kind !== 'good') col('talks').update(x.id, { [`seen.${me()}`]: now() });
    el.classList.add('caught'); vibrate(20); sfx('pop');
    setTimeout(() => el.remove(), 500);
    ACT.talkView({ dataset: { id: x.id } });
  };
  document.body.appendChild(el);
  courierPlace(el, k);
}
// 卡片放在嘴巴前面（跟小劇場拿道具同一個位置），不要擋到臉
function courierPlace(el, k) {
  const c = el.querySelector('.mc-card'); if (!c) return;
  let x = .9, y = .55;
  try { const g = sfxGeo(el, k); [x, y] = g.front; } catch (e) { /* 用預設位置 */ }
  c.style.left = (x * 100) + '%'; c.style.top = (y * 100) + '%';
}
{
  const _dr = doRender;
  doRender = function (...a) { const r = _dr.apply(this, a); setTimeout(courierSync, 900); return r; };
  setInterval(() => { try { courierSync(); } catch (e) { /* 還沒載好 */ } }, 4000);
}
