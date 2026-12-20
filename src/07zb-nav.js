// ============================================================
//  底下分頁變 5 個（12/20）：票夾收進遊樂區，扭蛋機旁邊開一格「票夾」
//  （跟首頁「藏一張小紙條」旁邊的「紙條盒」同一種樣子）
// ============================================================
{ const i = TABS.findIndex((t) => t.id === 'wallet'); if (i >= 0) TABS.splice(i, 1); }
// 在票夾裡時，底下亮「遊樂區」；票夾的數字算進遊樂區
{
  const _rn = renderNav;
  renderNav = function () {
    _rn();
    if (S.tab === 'wallet') { const b = document.querySelector('#nav [data-tab="play"]'); if (b) b.classList.add('on'); }
  };
  const _nb = navBadges;
  navBadges = function () { const b = _nb(); b.play = (b.play || 0) + (b.wallet || 0); return b; };
}
const walletCount = () => list('cards').filter((c) => c.owner === me() && !c.scratched).length + list('wishes').filter((w) => w.status === 'pending' && w.by !== me()).length;
{
  const _ph = PAGES.play.html;
  PAGES.play.html = function () {
    const h = _ph.call(this);
    const a = h.indexOf('<button class="game-tile wide" data-act="gacha"');
    if (a < 0) return h;
    const b = h.indexOf('</button>', a) + '</button>'.length;
    const n = walletCount();
    const gacha = h.slice(a, b).replace('class="game-tile wide"', 'class="gw-main"').replace(/ style="[^"]*"/, '');
    return h.slice(0, a) + `<div class="game-tile wide gacha-row">${gacha}<button class="gw-box" data-act="openWallet"><i data-ic="ticket"></i><small>票夾</small>${n ? `<span class="badge-dot">${n}</span>` : ''}</button></div>` + h.slice(b);
  };
  const _wh = PAGES.wallet.html;
  PAGES.wallet.html = function () { return `<button class="back-play" data-act="tab" data-tab="play">‹ 遊樂區</button>` + _wh.call(this); };
}
ACT.openWallet = () => { S.tab = 'wallet'; S.sub.wallet = 'mine'; S.walletFilter = 'ok'; window.scrollTo(0, 0); render(); };
