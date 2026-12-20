// ============================================================
//  溝通區：情緒卡 27 張（App 原本畫風）＋小小黑火漆章（12/20 定案）
//  EMO.bad[名稱]() / EMO.good[名稱]() 回傳 SVG；STAMP2(大小, 角度, 'cat') 火漆章
// ============================================================
// 情緒卡專屬姿勢（草稿）— 正面畫，viewBox 0 0 100 100，地面 y≈90
window.EMO = (() => {
const INK = '#2b2633', CW = '#efe6f2', CP = '#ff9fb4', CE = '#c98aa0';
const COATS = {
  black: { base: INK, line: INK, eye: '#ffd970', ear: CE, whisker: CW, mouth: CW },
  white: { base: '#f7f4ef', line: '#cfc6bd', eye: '#8fd0f0', ear: '#f4b6c4', whisker: '#c9bfb6', mouth: '#8a6e66', crown: true },
  orange: { base: '#f2a65a', line: '#c97a35', eye: '#9ccc65', ear: '#f4b6a4', whisker: '#fff', mouth: '#8a6e66', fat: true,
    face: `<ellipse cx="0" cy="6" rx="8.5" ry="6" fill="#fffaf2"/><path d="M-6 -13 Q-3 -9 0 -13 Q3 -9 6 -13 M-8 -9 Q-4 -5 0 -9 Q4 -5 8 -9" fill="none" stroke="#d98a3e" stroke-width="1.4" stroke-linecap="round"/>`, belly: '#fffaf2' },
  calico: { base: '#fbf7f1', line: '#d6c9bc', eye: '#e8b23a', ear: '#f4b6c4', whisker: '#c9bfb6', mouth: '#8a6e66',
    face: `<path d="M-18 -4 Q-16 -18 -4 -14 Q-6 -4 -14 2 Z" fill="#e9984d"/><path d="M18 -4 Q16 -18 5 -14 Q6 -5 14 1 Z" fill="#3a3238"/>`, earL: '#e9984d', earR: '#3a3238',
    spots: `<ellipse cx="-9" cy="-4" rx="6" ry="5" fill="#e9984d"/><ellipse cx="9" cy="2" rx="5" ry="4" fill="#3a3238"/>`, tail: '#e9984d' },
  tuxedo: { base: INK, line: INK, eye: '#a5d86b', ear: CE, whisker: CW, mouth: '#8a6e66',
    face: `<path d="M0 -2 Q-6 2 -9 10 Q0 15 9 10 Q6 2 0 -2 Z" fill="#fbf7f1"/>`, belly: '#fbf7f1' },
};
const DOGS = {
  haohao: { base: '#e2b56a', line: '#b98a3e', ear: '#c99448', muzzle: '#f3d9a8', belly: '#f3d9a8', dark: '#2b2226' },
  doggy: { base: '#efd9ac', line: '#c7a66a', ear: '#e0bf85', muzzle: '#fbf0d8', belly: '#fbf0d8', dark: '#2b2226', curls: true },
  abian: { base: '#d9bd8c', line: '#a98a58', ear: '#f0e2c4', muzzle: '#ecdcbc', belly: '#ecdcbc', dark: '#2b2226', vest: true, bigNose: true },
};
const svg = (body, vb = '0 0 100 100') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">${body}</svg>`;
const g = (tf, body, cls = '') => `<g transform="${tf}"${cls ? ` class="${cls}"` : ''}>${body}</g>`;
const shadow = (cx = 50, w = 26, y = 91) => `<ellipse cx="${cx}" cy="${y}" rx="${w}" ry="3.2" fill="#000" opacity=".08"/>`;

// ---------- 貓臉 ----------
function catFace(c, o = {}) {
  const eL = c.earL || c.base, eR = c.earR || c.base, sw = c.line === c.base ? 0 : 1.2;
  const down = o.ears === 'down';
  const earPath = down ? ['M-17 -6 L-26 -14 L-9 -13 Z', 'M17 -6 L26 -14 L9 -13 Z', 'M-15 -9 L-22 -13 L-11 -12.5 Z', 'M15 -9 L22 -13 L11 -12.5 Z']
    : ['M-17 -5 L-15 -22 L-5 -12 Z', 'M17 -5 L15 -22 L5 -12 Z', 'M-13.5 -11 L-13 -18.5 L-8 -13.5 Z', 'M13.5 -11 L13 -18.5 L8 -13.5 Z'];
  const E = c.eye;
  const eyes = {
    open: `<ellipse cx="-7" cy="-1.5" rx="3.6" ry="4.2" fill="${E}"/><ellipse cx="7" cy="-1.5" rx="3.6" ry="4.2" fill="${E}"/><ellipse cx="-7" cy="-1" rx="1.2" ry="3" fill="${INK}"/><ellipse cx="7" cy="-1" rx="1.2" ry="3" fill="${INK}"/><circle cx="-6" cy="-3" r=".9" fill="#fff"/><circle cx="8" cy="-3" r=".9" fill="#fff"/>`,
    big: `<circle cx="-7" cy="-1" r="4.8" fill="${E}"/><circle cx="7" cy="-1" r="4.8" fill="${E}"/><circle cx="-7" cy="-.2" r="3.2" fill="${INK}"/><circle cx="7" cy="-.2" r="3.2" fill="${INK}"/><circle cx="-5.6" cy="-2.4" r="1.4" fill="#fff"/><circle cx="8.4" cy="-2.4" r="1.4" fill="#fff"/><circle cx="-8" cy=".9" r=".7" fill="#fff"/><circle cx="6" cy=".9" r=".7" fill="#fff"/>`,
    sad: `<path d="M-10.5 0 Q-7 -3 -3.5 0" fill="none" stroke="${c.base === INK ? CW : INK}" stroke-width="1.6" stroke-linecap="round" transform="rotate(180 -7 -1)"/><path d="M3.5 0 Q7 -3 10.5 0" fill="none" stroke="${c.base === INK ? CW : INK}" stroke-width="1.6" stroke-linecap="round" transform="rotate(180 7 -1)"/>`,
    closed: `<path d="M-10 -1 Q-7 2 -4 -1 M4 -1 Q7 2 10 -1" fill="none" stroke="${c.base === INK ? CW : INK}" stroke-width="1.6" stroke-linecap="round"/>`,
    happy: `<path d="M-10.5 0 Q-7 -4.5 -3.5 0 M3.5 0 Q7 -4.5 10.5 0" fill="none" stroke="${c.base === INK ? E : INK}" stroke-width="2" stroke-linecap="round"/>`,
    half: `<ellipse cx="-7" cy="-.5" rx="3.6" ry="3.2" fill="${E}"/><ellipse cx="7" cy="-.5" rx="3.6" ry="3.2" fill="${E}"/><ellipse cx="-7" cy="0" rx="1.2" ry="2.4" fill="${INK}"/><ellipse cx="7" cy="0" rx="1.2" ry="2.4" fill="${INK}"/><path d="M-11 -2.4 L-3 -1.6 M3 -1.6 L11 -2.4" stroke="${c.base}" stroke-width="3.4"/><path d="M-11 -1 L-3 -.6 M3 -.6 L11 -1" stroke="${c.base === INK ? CW : c.line}" stroke-width="1" stroke-linecap="round"/>`,
    angry: `<ellipse cx="-7" cy="-.5" rx="3.6" ry="3.4" fill="${E}"/><ellipse cx="7" cy="-.5" rx="3.6" ry="3.4" fill="${E}"/><ellipse cx="-7" cy="0" rx="1" ry="2.6" fill="${INK}"/><ellipse cx="7" cy="0" rx="1" ry="2.6" fill="${INK}"/><path d="M-12 -6 L-3 -3 M12 -6 L3 -3" stroke="${c.base === INK ? CW : '#7a3a1a'}" stroke-width="2" stroke-linecap="round"/>`,
    side: `<ellipse cx="-7" cy="-1.5" rx="3.6" ry="4.2" fill="${E}"/><ellipse cx="7" cy="-1.5" rx="3.6" ry="4.2" fill="${E}"/><ellipse cx="-9" cy="-1" rx="1.2" ry="3" fill="${INK}"/><ellipse cx="5" cy="-1" rx="1.2" ry="3" fill="${INK}"/><circle cx="-8" cy="-3" r=".8" fill="#fff"/><circle cx="6" cy="-3" r=".8" fill="#fff"/>`,
  }[o.eyes || 'open'];
  const mk = c.base === INK ? CW : c.mouth;
  const mouth = {
    norm: `<path d="M0 6 Q-2 8.5 -3.5 7.5 M0 6 Q2 8.5 3.5 7.5" fill="none" stroke="${mk}" stroke-width="1" stroke-linecap="round"/>`,
    wavy: `<path d="M-4 9 Q-2.5 7.5 -1 9 Q0 10 1 9 Q2.5 7.5 4 9" fill="none" stroke="${mk}" stroke-width="1.1" stroke-linecap="round"/>`,
    hiss: `<path d="M-5 7 Q0 5.5 5 7 Q4 13 0 13 Q-4 13 -5 7 Z" fill="#7a2a3a"/><path d="M-3.5 7 L-2.6 9.5 L-1.8 7 M1.8 7 L2.6 9.5 L3.5 7" fill="#fff"/>`,
    pout: `<path d="M-2.5 8.5 Q0 7 2.5 8.5" fill="none" stroke="${mk}" stroke-width="1.2" stroke-linecap="round"/>`,
    smile: `<path d="M-4 7 Q-2 10 0 7.5 Q2 10 4 7" fill="none" stroke="${mk}" stroke-width="1.2" stroke-linecap="round"/>`,
    open: `<path d="M-3.5 7 Q0 6 3.5 7 Q3 11.5 0 11.5 Q-3 11.5 -3.5 7Z" fill="#7a2a3a"/><path d="M-2 9.8 Q0 8.6 2 9.8 Q1.5 11.4 0 11.4 Q-1.5 11.4 -2 9.8Z" fill="#ff8f96"/>`,
  }[o.mouth || 'norm'];
  const brows = o.brows === 'worry' ? `<path d="M-11 -8 Q-7 -9.5 -4 -7 M11 -8 Q7 -9.5 4 -7" fill="none" stroke="${mk}" stroke-width="1.2" stroke-linecap="round" transform="translate(0 -1)"/>` : '';
  return `<path d="${earPath[0]}" fill="${eL}" stroke="${c.line}" stroke-width="1.6" stroke-linejoin="round"/><path d="${earPath[1]}" fill="${eR}" stroke="${c.line}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="${earPath[2]} ${earPath[3]}" fill="${c.ear}"/>
    <ellipse cx="0" cy="0" rx="${c.fat ? 19.5 : 18}" ry="15" fill="${c.base}" stroke="${c.line}" stroke-width="${sw}"/>
    ${c.face || ''}${eyes}${brows}
    <path d="M-1.5 4.5 L1.5 4.5 L0 6 Z" fill="${CP}"/>${mouth}
    <path d="M-19 2 L-11 3 M-19 6 L-11 5 M19 2 L11 3 M19 6 L11 5" stroke="${c.whisker}" stroke-width=".8" stroke-linecap="round"/>
    <ellipse cx="-10.5" cy="6" rx="${o.blush ? 3.6 : 2.4}" ry="${o.blush ? 2 : 1.3}" fill="${CP}" opacity="${o.blush ? .9 : .55}"/><ellipse cx="10.5" cy="6" rx="${o.blush ? 3.6 : 2.4}" ry="${o.blush ? 2 : 1.3}" fill="${CP}" opacity="${o.blush ? .9 : .55}"/>
    ${c.crown ? `<g transform="translate(0 -15)"><path d="M-8 2 L-6.5 -4 L-3 -.5 L0 -6 L3 -.5 L6.5 -4 L8 2 Z" fill="#ffd45c" stroke="#c9952e" stroke-width=".7" stroke-linejoin="round"/><circle cx="0" cy="-1" r="1.2" fill="#ff8fab"/></g>` : ''}`;
}
// 正面坐著的貓身體（頭另外放在 50,38）
function catSitBody(c, o = {}) {
  const sw = c.line === c.base ? 0 : 1.2, w = c.fat ? 24 : 20;
  const tail = o.tail === 'flat' ? `<path d="M64 86 Q80 89 94 88" fill="none" stroke="${c.line}" stroke-width="${5 + sw * 2}" stroke-linecap="round"/><path d="M64 86 Q80 89 94 88" fill="none" stroke="${c.tail || c.base}" stroke-width="5" stroke-linecap="round"/>`
    : o.tail === 'puff' ? `<path d="M64 80 Q82 72 80 50" fill="none" stroke="${c.line}" stroke-width="${11 + sw * 2}" stroke-linecap="round"/><path d="M64 80 Q82 72 80 50" fill="none" stroke="${c.tail || c.base}" stroke-width="11" stroke-linecap="round"/>`
    : `<path d="M64 84 Q84 84 82 66" fill="none" stroke="${c.line}" stroke-width="${5 + sw * 2}" stroke-linecap="round"/><path d="M64 84 Q84 84 82 66" fill="none" stroke="${c.tail || c.base}" stroke-width="5" stroke-linecap="round"/>`;
  const body = `<path d="M${50 - w} 88 Q${50 - w - 2} 58 50 50 Q${50 + w + 2} 58 ${50 + w} 88 Z" fill="${c.base}" stroke="${c.line}" stroke-width="${sw}"/>`;
  const belly = c.belly ? `<path d="M${50 - w * .45} 88 Q${50 - w * .5} 66 50 60 Q${50 + w * .5} 66 ${50 + w * .45} 88 Z" fill="${c.belly}"/>` : '';
  const spots = c.spots ? g('translate(50 72)', c.spots) : '';
  const paws = o.paws === false ? '' : `<ellipse cx="42" cy="88" rx="6" ry="3.6" fill="${c.base === INK && c.belly ? c.belly : c.base}" stroke="${c.line}" stroke-width="${sw || .8}"/><ellipse cx="58" cy="88" rx="6" ry="3.6" fill="${c.base === INK && c.belly ? c.belly : c.base}" stroke="${c.line}" stroke-width="${sw || .8}"/>`;
  return tail + body + belly + spots + paws;
}
const spikyOutline = (c) => { let d = ''; const n = 34; for (let i = 0; i <= n; i++) { const a = Math.PI * 2 * i / n; const r = i % 2 ? 1 : 1.22; let x = 50 + Math.cos(a) * 24 * r, y = 70 - Math.sin(a) * 22 * r; if (y > 89) y = 89; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' '; } return `<path d="${d} Z" fill="${c.base}" stroke="${c.line}" stroke-width="1.4" stroke-linejoin="round"/>`; };

// ---------- 狗臉（正面，圓臉垂耳） ----------
function dogFace(c, o = {}) {
  const d = c.dark;
  const earRot = o.ears === 'down' ? 18 : 0;
  const ears = `<g transform="rotate(${earRot} -14 -18)"><path d="M-15 -22 Q-28 -20 -26 0 Q-25 10 -18 8 Q-14 -6 -12 -18 Z" fill="${c.ear}" stroke="${c.line}" stroke-width="1.2" stroke-linejoin="round"/></g><g transform="rotate(${-earRot} 14 -18)"><path d="M15 -22 Q28 -20 26 0 Q25 10 18 8 Q14 -6 12 -18 Z" fill="${c.ear}" stroke="${c.line}" stroke-width="1.2" stroke-linejoin="round"/></g>`;
  const eyes = {
    open: `<ellipse cx="-8" cy="-9" rx="2.6" ry="3" fill="${d}"/><ellipse cx="8" cy="-9" rx="2.6" ry="3" fill="${d}"/><circle cx="-7.2" cy="-10" r=".9" fill="#fff"/><circle cx="8.8" cy="-10" r=".9" fill="#fff"/>`,
    big: `<circle cx="-8" cy="-9" r="4" fill="${d}"/><circle cx="8" cy="-9" r="4" fill="${d}"/><circle cx="-6.6" cy="-10.6" r="1.5" fill="#fff"/><circle cx="9.4" cy="-10.6" r="1.5" fill="#fff"/><circle cx="-9" cy="-7.6" r=".7" fill="#fff"/><circle cx="7" cy="-7.6" r=".7" fill="#fff"/>`,
    up: `<ellipse cx="-8" cy="-9" rx="3" ry="3.4" fill="${d}"/><ellipse cx="8" cy="-9" rx="3" ry="3.4" fill="${d}"/><circle cx="-7.2" cy="-11" r="1.2" fill="#fff"/><circle cx="8.8" cy="-11" r="1.2" fill="#fff"/>`,
    sleepy: `<path d="M-11 -9 Q-8 -6.5 -5 -9 M5 -9 Q8 -6.5 11 -9" fill="none" stroke="${d}" stroke-width="1.5" stroke-linecap="round"/>`,
    sad: `<path d="M-11 -8 Q-8 -11 -5 -8 M5 -8 Q8 -11 11 -8" fill="none" stroke="${d}" stroke-width="1.6" stroke-linecap="round"/>`,
    side: `<ellipse cx="-8" cy="-9" rx="2.8" ry="3.2" fill="#fff" stroke="${d}" stroke-width=".6"/><ellipse cx="8" cy="-9" rx="2.8" ry="3.2" fill="#fff" stroke="${d}" stroke-width=".6"/><circle cx="-9.4" cy="-8.4" r="1.8" fill="${d}"/><circle cx="6.6" cy="-8.4" r="1.8" fill="${d}"/>`,
    dizzy: `<path d="M-11 -12 L-5 -6 M-5 -12 L-11 -6 M5 -12 L11 -6 M11 -12 L5 -6" stroke="${d}" stroke-width="1.5" stroke-linecap="round"/>`,
    happy: `<path d="M-11 -8 Q-8 -12 -5 -8 M5 -8 Q8 -12 11 -8" fill="none" stroke="${d}" stroke-width="1.8" stroke-linecap="round"/>`,
  }[o.eyes || 'open'];
  const brows = o.brows === 'worry' ? `<path d="M-12 -14 Q-8 -15.5 -5 -13 M12 -14 Q8 -15.5 5 -13" fill="none" stroke="${c.line}" stroke-width="1.3" stroke-linecap="round" transform="rotate(0)"/>` : '';
  const mouth = {
    smile: `<path d="M0 3 L0 5 M-4 5.5 Q0 9 4 5.5" fill="none" stroke="${d}" stroke-width="1.3" stroke-linecap="round"/>`,
    open: `<path d="M-5 4 Q0 6 5 4 Q4.5 12 0 12.5 Q-4.5 12 -5 4 Z" fill="${d}"/><path d="M-3 8.5 Q0 6.5 3 8.5 Q2.8 13.5 0 14 Q-2.8 13.5 -3 8.5 Z" fill="#ff7f86"/>`,
    frown: `<path d="M0 3 L0 5 M-4 8 Q0 5 4 8" fill="none" stroke="${d}" stroke-width="1.3" stroke-linecap="round"/>`,
    wavy: `<path d="M0 3 L0 5 M-4.5 7 Q-2.2 5.5 0 7 Q2.2 8.5 4.5 7" fill="none" stroke="${d}" stroke-width="1.2" stroke-linecap="round"/>`,
    tongue: `<path d="M0 3 L0 5 M-4 5.5 Q0 8 4 5.5" fill="none" stroke="${d}" stroke-width="1.2" stroke-linecap="round"/><path d="M1 6.5 Q4 7 4.5 11 Q3 13 1.5 11.5 Z" fill="#ff7f86"/>`,
    none: '',
  }[o.mouth || 'smile'];
  const curls = c.curls ? `<path d="M-12 -24 q2 -5 6 -3 q2 -5 7 -3 q3 -4 7 -1 q4 -2 5 3" fill="none" stroke="${c.line}" stroke-width="1" stroke-linecap="round" opacity=".75"/>` : '';
  return `${ears}<path d="M-19 -8 Q-21 -30 0 -31 Q21 -30 19 -8 Q19 10 0 12 Q-19 10 -19 -8 Z" fill="${c.base}" stroke="${c.line}" stroke-width="1.2"/>${curls}
    <ellipse cx="0" cy="2" rx="11" ry="8.5" fill="${c.muzzle}"/>${eyes}${brows}
    <ellipse cx="0" cy="${c.bigNose ? -.5 : -1}" rx="${c.bigNose ? 6 : 4.6}" ry="${c.bigNose ? 4.6 : 3.6}" fill="${d}"/><ellipse cx="-1.6" cy="-2.4" rx="1.6" ry=".9" fill="#fff" opacity=".45"/>
    ${mouth}<ellipse cx="-12.5" cy="2" rx="${o.blush ? 3.6 : 2.6}" ry="${o.blush ? 2 : 1.4}" fill="#ff9fb4" opacity="${o.blush ? .9 : .55}"/><ellipse cx="12.5" cy="2" rx="${o.blush ? 3.6 : 2.6}" ry="${o.blush ? 2 : 1.4}" fill="#ff9fb4" opacity="${o.blush ? .9 : .55}"/>`;
}
function dogSitBody(c, o = {}) {
  const tail = o.tail === 'wag' ? `<g class="emo-wag" style="transform-origin:68px 82px"><path d="M66 84 Q86 80 88 62 Q89 58 85 60 Q82 74 64 78 Z" fill="${c.base}" stroke="${c.line}" stroke-width="1.2" stroke-linejoin="round"/></g>`
    : o.tail === 'down' ? `<path d="M64 84 Q80 88 92 89" fill="none" stroke="${c.line}" stroke-width="7" stroke-linecap="round"/><path d="M64 84 Q80 88 92 89" fill="none" stroke="${c.base}" stroke-width="5" stroke-linecap="round"/>`
    : `<path d="M66 84 Q84 84 86 68 Q86 64 83 66 Q80 78 64 80 Z" fill="${c.base}" stroke="${c.line}" stroke-width="1.2" stroke-linejoin="round"/>`;
  const body = `<path d="M28 88 Q26 58 50 52 Q74 58 72 88 Z" fill="${c.base}" stroke="${c.line}" stroke-width="1.2"/>`;
  const chest = c.vest ? `<path d="M34 88 Q33 64 50 58 Q67 64 66 88 Z" fill="#f8f4ec" stroke="#d6ccbb" stroke-width=".9"/><path d="M36 85 l3 2.4 3 -2.4 3 2.4 3 -2.4 3 2.4 3 -2.4 3 2.4 3 -2.4 3 2.4" fill="none" stroke="#2f4a6e" stroke-width="1.2"/>`
    : `<path d="M40 88 Q39 68 50 62 Q61 68 60 88 Z" fill="${c.belly}"/>`;
  const paws = o.paws === false ? '' : `<ellipse cx="41" cy="88" rx="7" ry="4" fill="${c.base}" stroke="${c.line}" stroke-width="1.1"/><ellipse cx="59" cy="88" rx="7" ry="4" fill="${c.base}" stroke="${c.line}" stroke-width="1.1"/>`;
  const neck = `<path d="M37 62 Q36 46 50 45 Q64 46 63 62 Z" fill="${c.base}"/>`;
  return tail + body + chest + neck + paws;
}

// ---------- 小物 ----------
const P = {
  tear: (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 Q3.5 5 0 8 Q-3.5 5 0 0Z" fill="#7fc0ee" class="emo-drip"/>`,
  sweat: (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 Q4 6 0 9 Q-4 6 0 0Z" fill="#9fd0f2" stroke="#6fb0e0" stroke-width=".6"/>`,
  dots: (x, y, col = '#9a98aa') => `<g fill="${col}" class="emo-blink"><circle cx="${x}" cy="${y}" r="2.2"/><circle cx="${x + 7}" cy="${y}" r="2.2"/><circle cx="${x + 14}" cy="${y}" r="2.2"/></g>`,
  angry: (x, y) => `<g transform="translate(${x} ${y})" stroke="#e0485e" stroke-width="2.6" stroke-linecap="round" fill="none" class="emo-pulse"><path d="M-2 -8 Q0 -4 -2 -1 M4 -8 Q2 -4 4 -1 M-8 -2 Q-4 0 -1 -2 M-8 4 Q-4 2 -1 4"/></g>`,
  cloud: (x, y) => `<g transform="translate(${x} ${y})" class="emo-float"><g fill="#9aa7b8"><circle cx="0" cy="4" r="6"/><circle cx="8" cy="0" r="7.5"/><circle cx="17" cy="4" r="6"/><rect x="0" y="4" width="17" height="6"/></g><g stroke="#7aa2d6" stroke-width="2" stroke-linecap="round" class="emo-rain"><path d="M2 14 l-1 4 M9 14 l-1 4 M16 14 l-1 4"/></g></g>`,
  q: (x, y) => `<text x="${x}" y="${y}" font-size="18" font-weight="900" fill="#5f9ea3" font-family="Georgia,serif" class="emo-bob">?</text>`,
  gloom: (x, y) => `<g transform="translate(${x} ${y})" stroke="#9a98aa" stroke-width="1.8" stroke-linecap="round"><path d="M0 0 V9 M6 0 V12 M12 0 V9 M18 0 V12"/></g>`,
  z: (x, y, col = '#9fb7d9') => `<g font-family="sans-serif" font-weight="800" fill="${col}" class="emo-float"><text x="${x}" y="${y + 8}" font-size="8">z</text><text x="${x + 6}" y="${y + 2}" font-size="10">z</text><text x="${x + 13}" y="${y - 5}" font-size="12">z</text></g>`,
  box: `<path d="M18 62 H82 V92 H18 Z" fill="#c89a5e"/><path d="M18 62 L10 54 H32 L40 62 Z M82 62 L90 54 H68 L60 62 Z" fill="#d9ad72"/><path d="M18 62 H82" stroke="#a87b45" stroke-width="1.4"/><path d="M40 70 H60 M44 74 H56" stroke="#a87b45" stroke-width="1.4" stroke-linecap="round"/>`,
  fish: (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-12 0 Q-3 -7 8 0 Q-3 7 -12 0 Z" fill="#c9a26a" stroke="#9a7440" stroke-width=".8"/><path d="M8 0 L14 -5 L14 5 Z" fill="#c9a26a" stroke="#9a7440" stroke-width=".8"/><circle cx="-7" cy="-1" r="1.2" fill="#3a2a2a"/></g>`,
  flower: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g fill="#f7a8c0">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-4.6" rx="3.2" ry="4.6" transform="rotate(${a})"/>`).join('')}</g><circle r="2.8" fill="#ffd45c"/></g>`,
  stem: (x1, y1, x2, y2) => `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${y1 - 3} ${x2} ${y2}" stroke="#5fa86b" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  muzzle: `<g><path d="M-12 -5 Q0 -8 12 -5 L11 8 Q0 12.5 -11 8 Z" fill="rgba(255,255,255,.12)" stroke="#7a5a3a" stroke-width="1.8" stroke-linejoin="round"/><path d="M-4 -7 V11 M4 -7 V11 M-11.5 2 H11.5" stroke="#7a5a3a" stroke-width="1.3"/><path d="M-12 -4 Q-19 -6 -19 -10 M12 -4 Q19 -6 19 -10" stroke="#7a5a3a" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`,
  puff: (x, y) => `<g transform="translate(${x} ${y})" class="emo-pulse"><circle r="5" fill="#ffe0e6" stroke="#f3a3b8" stroke-width="1"/></g>`,
  hm: (x, y) => `<g transform="translate(${x} ${y})" stroke="#7fa850" stroke-width="1.8" fill="none" stroke-linecap="round" class="emo-pulse"><path d="M0 0 Q4 -3 8 0 M2 5 Q6 2 10 5"/></g>`,
};

// ---------- 15 個不舒服 ----------
const C = COATS, D = DOGS;
const bad = {
  受傷: () => svg(shadow(50, 30) +
    // 縮成一團：大圓身體＋尾巴繞前面＋頭埋低、耳朵垂下
    `<ellipse cx="50" cy="74" rx="30" ry="18" fill="${INK}"/>` +
    `<path d="M24 82 Q40 94 72 88" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
    g('translate(42 68) scale(.95)', catFace(C.black, { ears: 'down', eyes: 'sad', mouth: 'wavy' })) +
    P.tear(33, 70, .9) + P.dots(60, 44)),
  生氣: () => svg(shadow(50, 30) +
    catSitBody(C.orange, { tail: 'puff', paws: false }).replace(/<path d="M26 88[^>]*>/, '') +
    spikyOutline(C.orange) + `<path d="M34 88 Q32 70 50 62 Q68 70 66 88 Z" fill="#fffaf2"/>` +
    `<ellipse cx="41" cy="88" rx="6" ry="3.6" fill="${C.orange.base}" stroke="${C.orange.line}" stroke-width="1.2"/><ellipse cx="59" cy="88" rx="6" ry="3.6" fill="${C.orange.base}" stroke="${C.orange.line}" stroke-width="1.2"/>` +
    g('translate(50 40) scale(1.05)', catFace(C.orange, { eyes: 'angry', mouth: 'hiss' })) + P.angry(74, 22), '0 0 100 100'),
  委屈: () => svg(shadow() + catSitBody(C.calico) +
    P.fish(50, 70, -6, 1.3) +
    `<ellipse cx="38" cy="70" rx="5.5" ry="4" fill="${C.calico.base}" stroke="${C.calico.line}" stroke-width="1"/><ellipse cx="62" cy="71" rx="5.5" ry="4" fill="${C.calico.base}" stroke="${C.calico.line}" stroke-width="1"/>` +
    g('translate(50 40) scale(1.05)', catFace(C.calico, { eyes: 'big', mouth: 'wavy', brows: 'worry' })) +
    P.tear(39, 44, .8) + P.tear(61, 44, .8)),
  焦慮: () => svg(shadow() + dogSitBody(D.haohao) +
    g('translate(50 44) scale(1.02)', dogFace(D.haohao, { eyes: 'side', brows: 'worry', mouth: 'none' })) +
    // 吃手手：左手舉到嘴邊
    `<g class="emo-nibble"><path d="M43 72 Q41 64 46 59" fill="none" stroke="${D.haohao.line}" stroke-width="11" stroke-linecap="round"/><path d="M43 72 Q41 64 46 59" fill="none" stroke="${D.haohao.base}" stroke-width="9" stroke-linecap="round"/><ellipse cx="47" cy="57" rx="5.4" ry="4.2" fill="${D.haohao.base}" stroke="${D.haohao.line}" stroke-width="1.1"/><path d="M44.5 54.5 v2 M47.5 54 v2 M50.5 54.5 v2" stroke="${D.haohao.line}" stroke-width=".8" stroke-linecap="round"/></g>` +
    P.sweat(74, 20) + P.sweat(80, 28, .7)),
  不安: () => svg(shadow(50, 34) +
    g('translate(50 56) scale(1.05)', catFace(C.white, { eyes: 'side', mouth: 'norm' }), 'emo-peek') + P.box + `<ellipse cx="41" cy="62" rx="5.6" ry="3.6" fill="${C.white.base}" stroke="${C.white.line}" stroke-width="1.1"/><ellipse cx="59" cy="62" rx="5.6" ry="3.6" fill="${C.white.base}" stroke="${C.white.line}" stroke-width="1.1"/>`),
  難過: () => svg(shadow(50, 32) +
    // 趴著：身體橫躺在後面，頭擱在前腳上
    `<path d="M22 88 Q20 70 44 68 L72 68 Q90 70 88 86 Z" fill="${D.doggy.base}" stroke="${D.doggy.line}" stroke-width="1.2"/>` +
    `<path d="M84 80 Q94 84 96 90" fill="none" stroke="${D.doggy.line}" stroke-width="6" stroke-linecap="round"/><path d="M84 80 Q94 84 96 90" fill="none" stroke="${D.doggy.base}" stroke-width="4" stroke-linecap="round"/>` +
    `<ellipse cx="38" cy="89" rx="10" ry="4" fill="${D.doggy.base}" stroke="${D.doggy.line}" stroke-width="1.1"/><ellipse cx="60" cy="89" rx="10" ry="4" fill="${D.doggy.base}" stroke="${D.doggy.line}" stroke-width="1.1"/>` +
    g('translate(49 66) scale(.95)', dogFace(D.doggy, { eyes: 'sad', mouth: 'frown', ears: 'down' })) + P.cloud(38, 16)),
  想被理解: () => svg(shadow() + dogSitBody(D.abian) +
    g('translate(50 44)', g('rotate(-14 0 12)', dogFace(D.abian, { eyes: 'up', mouth: 'smile' }))) + P.q(72, 22)),
  想被抱抱: () => svg(shadow(50, 22) + (() => {
    const R = '#c7612a', RL = '#9a4518', W = '#fbf3e6', Dk = '#2e211e', T = '#e59a5e';
    return `<g class="emo-arms">` +
      // 尾巴在後面
      `<path d="M60 84 Q84 86 88 66 Q90 56 82 58 Q80 74 62 76 Z" fill="${R}" stroke="${RL}" stroke-width="1"/><path d="M80 62 Q84 66 82 72 M70 74 Q74 78 72 82" stroke="${T}" stroke-width="3.4" fill="none" stroke-linecap="round"/>` +
      // 威嚇：兩隻手往旁邊舉起（短短的）
      `<path d="M44 72 Q30 66 27 53" stroke="${RL}" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M44 72 Q30 66 27 53" stroke="${R}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M56 72 Q70 66 73 53" stroke="${RL}" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M56 72 Q70 66 73 53" stroke="${R}" stroke-width="10" stroke-linecap="round" fill="none"/>` +
      `<g fill="${Dk}"><ellipse cx="26.5" cy="50" rx="5.4" ry="4.8"/><ellipse cx="73.5" cy="50" rx="5.4" ry="4.8"/></g><g stroke="#fbf3e6" stroke-width="1" stroke-linecap="round"><path d="M23.5 47.5 l-1 -2.6 M26.5 46 v-2.6 M29.5 47.5 l1 -2.6 M70.5 47.5 l-1 -2.6 M73.5 46 v-2.6 M76.5 47.5 l1 -2.6"/></g></g>` +
      // 站起來的身體（黑肚子、黑腿）
      `<path d="M40 82 L39 91 M60 82 L61 91" stroke="${Dk}" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M30 86 Q26 58 50 48 Q74 58 70 86 Q50 92 30 86 Z" fill="${R}" stroke="${RL}" stroke-width="1"/><path d="M38 86 Q36 64 50 58 Q64 64 62 86 Q50 90 38 86 Z" fill="${Dk}"/>` +
      g('translate(50 40)', `<path d="M-14 -11 L-17 -25 L-4 -19 Z M14 -11 L17 -25 L4 -19 Z" fill="${R}" stroke="${RL}" stroke-width="1" stroke-linejoin="round"/><path d="M-13.2 -13.5 L-15 -22.5 L-7 -18.6 Z M13.2 -13.5 L15 -22.5 L7 -18.6 Z" fill="${W}"/>
        <ellipse cx="0" cy="-3" rx="19" ry="16" fill="${R}" stroke="${RL}" stroke-width="1"/>
        <path d="M-17.5 -1 Q-17 -7 -13 -7 Q-12 0 -14.5 5 Q-17 4 -17.5 -1 Z M17.5 -1 Q17 -7 13 -7 Q12 0 14.5 5 Q17 4 17.5 -1 Z" fill="${W}"/>
        <ellipse cx="0" cy="4.6" rx="6.4" ry="5.2" fill="${W}"/><ellipse cx="-6.5" cy="-13" rx="3.2" ry="2.2" fill="${W}"/><ellipse cx="6.5" cy="-13" rx="3.2" ry="2.2" fill="${W}"/>
        <circle cx="-7" cy="-4" r="3.6" fill="${Dk}"/><circle cx="7" cy="-4" r="3.6" fill="${Dk}"/><circle cx="-5.8" cy="-5.4" r="1.3" fill="#fff"/><circle cx="8.2" cy="-5.4" r="1.3" fill="#fff"/>
        <ellipse cx="0" cy="2.4" rx="2.8" ry="2" fill="${Dk}"/><path d="M-3 6 Q0 8.5 3 6" fill="#7a2a3a"/>
        <ellipse cx="-12" cy="4" rx="2.8" ry="1.6" fill="#ff9fb4" opacity=".8"/><ellipse cx="12" cy="4" rx="2.8" ry="1.6" fill="#ff9fb4" opacity=".8"/>`);
  })()),
  需要安靜: () => svg(shadow(50, 36) + (() => {
    const B = '#6f9cbc', BL = '#4f7c9c', W = '#f4efe4';
    // 翻肚倒在地上：白肚子朝上，眼睛是一條線
    return g('translate(50 76) scale(.62) rotate(180) translate(-66 -36)', `<path d="M104 36 L126 18 Q122 34 128 52 Z" fill="${B}" stroke="${BL}" stroke-width="1.2"/><path d="M56 18 L70 2 Q72 14 76 20 Z" fill="${B}" stroke="${BL}" stroke-width="1.2"/>
      <path d="M10 38 Q24 58 46 58 Q82 56 106 34 Q80 44 48 44 Q22 44 10 38 Z" fill="${W}" stroke="#d6cfc2" stroke-width="1.2"/>
      <path d="M10 38 Q12 18 44 16 Q80 14 106 34 Q80 44 48 44 Q22 44 10 38 Z" fill="${B}" stroke="${BL}" stroke-width="1.2"/>
      <path d="M23 29 L29 29" stroke="#2b2633" stroke-width="2" stroke-linecap="round"/><ellipse cx="20" cy="36" rx="2.6" ry="1.4" fill="#ff9fb4" opacity=".5"/>`) + P.z(64, 46);
  })()),
  說不出來: () => svg(shadow() + dogSitBody(D.haohao) +
    g('translate(50 44) scale(1.02)', dogFace(D.haohao, { eyes: 'big', brows: 'worry', mouth: 'smile' }) + `<path d="M-12 -1 Q0 -4 12 -1 Q13 10 0 14 Q-13 10 -12 -1 Z" fill="#f3e4cc" stroke="#b08a5e" stroke-width="1.3"/><path d="M-10 3 Q0 1 10 3 M-9 7 Q0 5 9 7" stroke="#d4b892" stroke-width="1" fill="none"/><path d="M-12 0 Q-18 -2 -20 -6 M12 0 Q18 -2 20 -6" stroke="#b08a5e" stroke-width="1.3" fill="none"/>`) + P.dots(66, 14)),
  吃醋: () => svg(shadow() + (() => {
    const c = C.white;
    // 背對你坐著，頭轉回來一半、鼓著臉
    return `<path d="M30 88 Q28 58 50 52 Q72 58 70 88 Z" fill="${c.base}" stroke="${c.line}" stroke-width="1.2"/>` +
      `<path d="M50 88 Q36 92 26 80" fill="none" stroke="${c.line}" stroke-width="7.4" stroke-linecap="round"/><path d="M50 88 Q36 92 26 80" fill="none" stroke="${c.base}" stroke-width="5" stroke-linecap="round"/>` +
      g('translate(54 40) scale(1.02)', `<path d="M-17 -5 L-15 -22 L-5 -12 Z M17 -5 L15 -22 L5 -12 Z" fill="${c.base}" stroke="${c.line}" stroke-width="1.6" stroke-linejoin="round"/>
        <ellipse cx="0" cy="0" rx="18" ry="15" fill="${c.base}" stroke="${c.line}" stroke-width="1.2"/>
        <ellipse cx="13" cy="-1.5" rx="3" ry="3.8" fill="${c.eye}"/><ellipse cx="14.2" cy="-1" rx="1" ry="2.8" fill="${INK}"/>
        <path d="M9 -6 L16 -4.5" stroke="#8a6e66" stroke-width="1.3" stroke-linecap="round"/>
        <ellipse cx="12" cy="6.5" rx="3" ry="1.7" fill="${CP}" opacity=".8"/>
        <g transform="translate(-2 -15)"><path d="M-8 2 L-6.5 -4 L-3 -.5 L0 -6 L3 -.5 L6.5 -4 L8 2 Z" fill="#ffd45c" stroke="#c9952e" stroke-width=".7" stroke-linejoin="round"/></g>`) +
      P.hm(76, 22);
  })()),
  失望: () => svg(shadow() + catSitBody(C.black, { tail: 'flat' }) +
    g('translate(50 41) scale(1.05)', catFace(C.black, { ears: 'down', eyes: 'half', mouth: 'pout' })) + P.gloom(41, 12)),
  好累: () => svg(shadow(50, 40, 92) +
    // 癱成一灘
    `<path d="M8 92 Q6 76 30 74 Q50 72 70 74 Q94 76 92 92 Z" fill="${D.haohao.base}" stroke="${D.haohao.line}" stroke-width="1.2" class="emo-melt"/>` +
    `<ellipse cx="18" cy="91" rx="7" ry="3" fill="${D.haohao.base}" stroke="${D.haohao.line}" stroke-width="1"/><ellipse cx="82" cy="91" rx="7" ry="3" fill="${D.haohao.base}" stroke="${D.haohao.line}" stroke-width="1"/>` +
    g('translate(50 78) scale(.9, .72)', dogFace(D.haohao, { eyes: 'dizzy', mouth: 'tongue', ears: 'down' })) + P.sweat(70, 50) + P.sweat(77, 58, .7)),
  被忽略: () => svg(
    `<path d="M74 8 L74 84 L100 96 L100 8 Z" fill="#ece8f3"/><path d="M74 84 L0 96 L100 96 Z" fill="#f3f0f7"/><path d="M74 8 V84 L100 96 M74 84 L0 96" stroke="#d8d2e6" stroke-width="1.2" fill="none"/>` +
    g('translate(36 30) scale(.66)', shadow(50, 24) + catSitBody(C.calico, { tail: 'flat' }) + g('translate(50 41)', catFace(C.calico, { ears: 'down', eyes: 'sad', mouth: 'pout' }))) + P.dots(30, 50)),
  對不起: () => svg(shadow() + dogSitBody(D.doggy) +
    g('translate(50 44) rotate(8)', dogFace(D.doggy, { eyes: 'sad', ears: 'down', mouth: 'none' }) + P.stem(-2, 7, -16, 14) + P.flower(-18, 15, 1.2), 'emo-bow')),
};
return { bad, svg, g, catFace, catSitBody, dogFace, dogSitBody, P, COATS, DOGS, shadow, INK };
})();

// 開心感動 12 張（原本 App 畫風，接在 poses_v1.js 後面）
(() => {
const { svg, g, catFace, catSitBody, dogFace, dogSitBody, P, COATS: C, DOGS: D, shadow, INK } = window.EMO;
const spark = (x, y, s = 1, col = '#f2b33d') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6Z" fill="${col}" class="emo-pulse"/>`;
const heart = (x, y, s = 1, col = '#ff6f91') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 3 C-5 -1 -6 -5 -3 -6.5 C-1.5 -7.2 0 -6 0 -4.6 C0 -6 1.5 -7.2 3 -6.5 C6 -5 5 -1 0 3Z" fill="${col}" class="emo-pulse"/>`;
const apple = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -4 C-6 -8 -10 -2 -8 3 C-6 9 -2 9 0 7 C2 9 6 9 8 3 C10 -2 6 -8 0 -4 Z" fill="#e2445f"/><path d="M0 -4 Q1 -8 3 -9" stroke="#7a4a2a" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M1 -7 Q5 -10 7 -7 Q4 -5 1 -7Z" fill="#7cc488"/></g>`;
const lines3 = (x, y, col = '#f2b33d') => `<g transform="translate(${x} ${y})" stroke="${col}" stroke-width="1.8" stroke-linecap="round"><path d="M-6 2 L-8 -3 M0 0 V-5 M6 2 L8 -3"/></g>`;
const paw = (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="5.6" ry="4.4" fill="${c.belly && c.base === INK ? c.belly : c.base}" stroke="${c.line}" stroke-width="${c.line === c.base ? .8 : 1.2}"/>`;
const R = '#c7612a', RL = '#9a4518', W = '#fbf3e6', Dk = '#2e211e', T = '#e59a5e';
const pandaHead = (eyes) => `<path d="M-14 -11 L-17 -25 L-4 -19 Z M14 -11 L17 -25 L4 -19 Z" fill="${R}" stroke="${RL}" stroke-width="1" stroke-linejoin="round"/><path d="M-13.2 -13.5 L-15 -22.5 L-7 -18.6 Z M13.2 -13.5 L15 -22.5 L7 -18.6 Z" fill="${W}"/>
  <ellipse cx="0" cy="-3" rx="19" ry="16" fill="${R}" stroke="${RL}" stroke-width="1"/>
  <path d="M-17.5 -1 Q-17 -7 -13 -7 Q-12 0 -14.5 5 Q-17 4 -17.5 -1 Z M17.5 -1 Q17 -7 13 -7 Q12 0 14.5 5 Q17 4 17.5 -1 Z" fill="${W}"/>
  <ellipse cx="0" cy="4.6" rx="6.4" ry="5.2" fill="${W}"/><ellipse cx="-6.5" cy="-13" rx="3.2" ry="2.2" fill="${W}"/><ellipse cx="6.5" cy="-13" rx="3.2" ry="2.2" fill="${W}"/>
  ${eyes}<ellipse cx="0" cy="2.4" rx="2.8" ry="2" fill="${Dk}"/><path d="M-3 6 Q0 9 3 6" fill="#7a2a3a"/>
  <ellipse cx="-12" cy="4" rx="2.8" ry="1.6" fill="#ff9fb4" opacity=".8"/><ellipse cx="12" cy="4" rx="2.8" ry="1.6" fill="#ff9fb4" opacity=".8"/>`;
const sharkBody = (face) => { const B = '#6f9cbc', BL = '#4f7c9c', Wh = '#f4efe4';
  return `<path d="M104 36 L126 18 Q122 34 128 52 Z" fill="${B}" stroke="${BL}" stroke-width="1.2" stroke-linejoin="round"/><path d="M56 18 L70 2 Q72 14 76 20 Z" fill="${B}" stroke="${BL}" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M10 38 Q24 58 46 58 Q82 56 106 34 Q80 44 48 44 Q22 44 10 38 Z" fill="${Wh}" stroke="#d6cfc2" stroke-width="1.2"/>
    <path d="M10 38 Q12 18 44 16 Q80 14 106 34 Q80 44 48 44 Q22 44 10 38 Z" fill="${B}" stroke="${BL}" stroke-width="1.2" stroke-linejoin="round"/>${face}`; };

window.EMO.good = {
  開心: () => svg(shadow(50, 22) +
    `<path d="M22 86 A28 9 0 0 1 78 86" fill="none" stroke="#f0a033" stroke-width="1.8" stroke-dasharray="3 4" opacity=".7"/>` +
    `<path d="M60 84 Q84 86 88 66 Q90 56 82 58 Q80 74 62 76 Z" fill="${R}" stroke="${RL}" stroke-width="1"/><path d="M80 62 Q84 66 82 72 M70 74 Q74 78 72 82" stroke="${T}" stroke-width="3.4" fill="none" stroke-linecap="round"/>` +
    `<path d="M40 82 L39 91 M60 82 L61 91" stroke="${Dk}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M30 86 Q26 58 50 48 Q74 58 70 86 Q50 92 30 86 Z" fill="${R}" stroke="${RL}" stroke-width="1"/><path d="M38 86 Q36 64 50 58 Q64 64 62 86 Q50 90 38 86 Z" fill="${Dk}"/>` +
    apple(50, 70, 1.35) + `<g fill="${Dk}"><ellipse cx="39" cy="70" rx="5.4" ry="4.6"/><ellipse cx="61" cy="70" rx="5.4" ry="4.6"/></g>` +
    g('translate(50 38)', pandaHead(`<path d="M-10 -4 Q-7 -7.5 -4 -4 M4 -4 Q7 -7.5 10 -4" fill="none" stroke="${Dk}" stroke-width="2" stroke-linecap="round"/>`)) + lines3(78, 18)),
  感動: () => svg(shadow() + catSitBody(C.tuxedo) +
    `<path d="M48 78 Q40 66 32 58" stroke="#5fa86b" stroke-width="1.6" fill="none" stroke-linecap="round"/>` + P.flower(31, 56, 1.4) + paw(44, 75, C.tuxedo) +
    g('translate(50 40) scale(1.05)', catFace(C.tuxedo, { eyes: 'big', mouth: 'smile' })) + P.tear(41, 46, .8) + P.tear(59, 46, .8) + spark(76, 16) + spark(84, 28, .6)),
  幸福: () => svg(shadow(50, 36) + `<g transform="translate(78 14)"><circle r="6" fill="#f6c744"/><g stroke="#f6c744" stroke-width="2" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="0" y1="-9" x2="0" y2="-11.5" transform="rotate(${a})"/>`).join('')}</g></g>` +
    g('translate(-12 8) scale(.84)', catSitBody(C.black) + g('translate(50 41) rotate(10)', catFace(C.black, { eyes: 'closed', mouth: 'smile' }))) +
    g('translate(30 12) scale(.78)', catSitBody(C.orange) + g('translate(50 41) rotate(-12)', catFace(C.orange, { eyes: 'happy', mouth: 'smile' }))) + heart(52, 28, .8)),
  被照顧: () => svg(shadow() + catSitBody(C.black) +
    g('translate(50 41) scale(1.05)', catFace(C.black, { eyes: 'happy', mouth: 'smile' }) + `<path d="M10 -16 Q14 -20 18 -19" stroke="#5fa86b" stroke-width="1.4" fill="none"/><path d="M11 -18 Q10 -23 14 -23 Q14 -19 11 -18Z" fill="#7cc488"/>` + P.flower(17, -19, 1.3)) + lines3(26, 20)),
  被在乎: () => svg(shadow(50, 30) +
    `<ellipse cx="52" cy="76" rx="30" ry="15" fill="${INK}"/><path d="M78 80 Q90 78 92 68" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
    g('translate(40 70) scale(.95)', catFace(C.black, { eyes: 'happy', mouth: 'smile', blush: true })) +
    `<g class="emo-pet"><path d="M96 4 L78 26 L86 32 L100 14 Z" fill="#fbf3e6" stroke="#d6cbbd" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M80 27 Q70 34 62 44 L58 48 L66 52 Q74 44 85 33 Z" fill="#f6d2b8" stroke="#d9a98a" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M60 46 Q50 44 40 48 Q32 51 30 55 Q32 57 36 56 Q32 59 35 61 Q39 61 41 59 Q40 62 44 62 Q48 61 49 58 Q54 59 60 56 Q66 53 66 51 Z" fill="#f6d2b8" stroke="#d9a98a" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M36 56 Q40 55 43 55 M41 59 Q44 58 47 57" stroke="#d9a98a" stroke-width=".9" fill="none" stroke-linecap="round"/></g>` + lines3(24, 50)),
  安心: () => svg(shadow(50, 34) +
    `<path d="M22 88 Q20 70 44 68 L72 68 Q90 70 88 86 Z" fill="${D.haohao.base}" stroke="${D.haohao.line}" stroke-width="1.2"/>` +
    `<path d="M84 80 Q94 84 96 90" fill="none" stroke="${D.haohao.line}" stroke-width="6" stroke-linecap="round"/><path d="M84 80 Q94 84 96 90" fill="none" stroke="${D.haohao.base}" stroke-width="4" stroke-linecap="round"/>` +
    `<ellipse cx="38" cy="89" rx="10" ry="4" fill="${D.haohao.base}" stroke="${D.haohao.line}" stroke-width="1.1"/><ellipse cx="60" cy="89" rx="10" ry="4" fill="${D.haohao.base}" stroke="${D.haohao.line}" stroke-width="1.1"/>` +
    g('translate(46 66) scale(.95) rotate(-6)', dogFace(D.haohao, { eyes: 'sleepy', mouth: 'smile', ears: 'down' })) + P.z(64, 26, '#7fb6d3')),
  驕傲: () => svg(shadow() + dogSitBody(D.abian) +
    `<g class="emo-clap"><ellipse cx="45.5" cy="70" rx="5.4" ry="4.6" fill="${D.abian.base}" stroke="${D.abian.line}" stroke-width="1.1" transform="rotate(30 45.5 70)"/><ellipse cx="54.5" cy="70" rx="5.4" ry="4.6" fill="${D.abian.base}" stroke="${D.abian.line}" stroke-width="1.1" transform="rotate(-30 54.5 70)"/></g>` +
    `<g stroke="#b97fd6" stroke-width="1.6" stroke-linecap="round"><path d="M36 66 L32 64 M35 72 L31 73 M64 66 L68 64 M65 72 L69 73"/></g>` +
    g('translate(50 44)', g('rotate(-10 0 12)', dogFace(D.abian, { eyes: 'happy', mouth: 'smile' }))) + spark(78, 16) + spark(86, 28, .6) + spark(18, 26, .7)),
  謝謝你: () => svg(shadow(52, 30) +
    `<path d="M66 84 Q84 82 84 62" fill="none" stroke="${C.white.line}" stroke-width="7.4" stroke-linecap="round"/><path d="M66 84 Q84 82 84 62" fill="none" stroke="${C.white.base}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M30 89 Q30 66 52 64 Q74 66 72 89 Z" fill="${C.white.base}" stroke="${C.white.line}" stroke-width="1.2"/>` +
    `<ellipse cx="35" cy="89" rx="6" ry="3.6" fill="${C.white.base}" stroke="${C.white.line}" stroke-width="1.2"/><ellipse cx="47" cy="89" rx="6" ry="3.6" fill="${C.white.base}" stroke="${C.white.line}" stroke-width="1.2"/>` +
    g('translate(36 64) rotate(24)', catFace(C.white, { eyes: 'closed', mouth: 'smile' })) +
    `<g transform="translate(46 6)"><rect x="0" y="0" width="46" height="17" rx="8.5" fill="#fff" stroke="#d9a35f" stroke-width="1.3"/><path d="M10 17 L8 23 L16 17" fill="#fff" stroke="#d9a35f" stroke-width="1.3" stroke-linejoin="round"/><path d="M9 16.4 H17" stroke="#fff" stroke-width="2"/><text x="23" y="12" text-anchor="middle" font-size="8.5" font-weight="800" fill="#8a5a2a" font-family="sans-serif">陷阱貓～</text></g>`),
  想你: () => svg(shadow() + catSitBody(C.orange) + `<rect x="29" y="62" width="42" height="26" rx="10" fill="#ffd1dc" stroke="#f3a3b8" stroke-width="1.4"/>` + heart(50, 77, 1.3, '#ff8fab') +
    paw(33, 70, C.orange) + paw(67, 70, C.orange) +
    g('translate(50 40) scale(1.05) rotate(-6)', catFace(C.orange, { eyes: 'closed', mouth: 'smile', blush: true })) + `<g stroke="#ff6f91" stroke-width="1.8" stroke-linecap="round"><path d="M20 30 L15 28 M19 37 L14 38"/></g>`),
  心動: () => svg(shadow() + catSitBody(C.black) + `<path d="M50 84 C38 76 34 66 41 63 C45 61 50 64 50 68 C50 64 55 61 59 63 C66 66 62 76 50 84Z" fill="#ff8fab" stroke="#e5556f" stroke-width="1.2"/>` +
    paw(39, 70, C.black) + paw(61, 70, C.black) +
    g('translate(50 41) scale(1.05)', catFace(C.black, { eyes: 'happy', mouth: 'smile', blush: true })) + heart(74, 14, 1.4, '#e5556f') + heart(84, 26, .9, '#ff8fab')),
  好好笑: () => svg(shadow(50, 36) + g('translate(50 66) scale(.64) rotate(14) translate(-66 -36)', sharkBody(
      `<path d="M21 28 Q24 24.5 27 28" fill="none" stroke="#2b2633" stroke-width="1.8" stroke-linecap="round"/><path d="M14 40 Q22 38 32 40 Q28 50 22 50 Q15 48 14 40Z" fill="#7a2a3a"/><path d="M17 45 Q22 43 28 45 Q24 49 20 48Z" fill="#ff8f96"/><ellipse cx="34" cy="36" rx="3" ry="1.6" fill="#ff9fb4" opacity=".7"/>` + P.tear(16, 22, .7))) +
    `<g font-family="serif" font-weight="900" fill="#e6bd2e" class="emo-pulse"><text x="58" y="30" font-size="12">哈</text><text x="73" y="22" font-size="10">哈</text></g>` + lines3(28, 40, '#e6bd2e')),
  期待: () => svg(`<ellipse cx="50" cy="92" rx="20" ry="3" fill="#000" opacity=".07"/>` +
    g('translate(0 -10)', dogSitBody(D.haohao, { tail: 'wag' }) + g('translate(50 44)', dogFace(D.haohao, { eyes: 'big', mouth: 'open' })), 'emo-jump') +
    `<g stroke="#45b3a2" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M80 50 Q86 56 82 62 M86 46 Q94 56 88 66"/><path d="M38 90 H44 M56 90 H62"/></g>`),
};
})();

window.STAMP2 = (sz = 180, rot = -6, kind = 'cat') => {
  const BLOB = 'M0-29 C7-29 9-25 15-24 C21-23 25-19 27-12 C29-6 27 -1 29 5 C31 12 26 17 22 22 C18 27 11 26 5 29 C-1 31 -6 28 -12 27 C-19 25 -24 21 -27 14 C-30 7 -27 2 -28 -5 C-29 -12 -25 -18 -20 -23 C-15 -28 -7 -29 0-29Z';
  // 浮雕：同一個形狀畫三次（暗影、亮邊、本體）
  const relief = (d, tf = '') => `<g transform="${tf}"><path d="${d}" transform="translate(.7 .8)" fill="#5a0a1a" opacity=".75"/><path d="${d}" transform="translate(-.5 -.6)" fill="#ef6a80" opacity=".55"/><path d="${d}" fill="#a81f39"/></g>`;
  const cat = 'M-12 -1 C-12 -6 -11 -9 -10 -10 L-11.5 -18 L-5 -12.5 C-2 -13.6 2 -13.6 5 -12.5 L11.5 -18 L10 -10 C11 -9 12 -6 12 -1 C12 6 6.5 9.5 0 9.5 C-6.5 9.5 -12 6 -12 -1Z';
  const bodyPath = 'M-9 8 C-12 12 -13 17 -11 20 L11 20 C13 17 12 12 9 8 C6 10 -6 10 -9 8Z';
  const tail = 'M10 18 C16 18 18 13 16 9 C15.4 8 14 8.4 14.4 9.6 C15.4 12.6 13.6 15.6 10 15.6Z';
  const heart = 'M0 4 C-2.2 2 -5 .6 -5 -1.8 C-5 -3.4 -3.8 -4.4 -2.6 -4.4 C-1.4 -4.4 -.6 -3.8 0 -2.8 C.6 -3.8 1.4 -4.4 2.6 -4.4 C3.8 -4.4 5 -3.4 5 -1.8 C5 .6 2.2 2 0 4Z';
  return `<svg viewBox="-36 -36 72 72" width="${sz}" height="${sz}" style="transform:rotate(${rot}deg);overflow:visible"><defs>
    <radialGradient id="s2g" cx="38%" cy="32%" r="78%"><stop offset="0" stop-color="#d4394f"/><stop offset=".55" stop-color="#ab2039"/><stop offset="1" stop-color="#76122a"/></radialGradient>
    <radialGradient id="s2in" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#b52640"/><stop offset="1" stop-color="#8e1830"/></radialGradient></defs>
    <path d="${BLOB}" transform="translate(1.2 1.6)" fill="#3a0612" opacity=".25"/>
    <path d="${BLOB}" fill="url(#s2g)"/>
    <path d="M-20 -14 C-22 -10 -24 -2 -23 4" stroke="#e4566c" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".55"/>
    <circle r="20.5" fill="url(#s2in)"/>
    <circle r="20.5" fill="none" stroke="#5e0c1c" stroke-width="1.1" opacity=".8"/><circle r="20.5" fill="none" stroke="#e6627a" stroke-width=".6" transform="translate(-.5 -.5)" opacity=".5"/>
    <circle r="17.6" fill="none" stroke="#6a0f22" stroke-width=".6" stroke-dasharray=".8 1.6" opacity=".8"/>
    <g transform="translate(0 .5) scale(.78)">${kind === 'cat' ? `${relief(tail, 'translate(1 0)')}${relief(bodyPath, 'translate(0 0)')}${relief(cat, 'translate(0 -2)')}
    <path d="M-6.5 -3 Q-4.6 -1.2 -2.7 -3 M2.7 -3 Q4.6 -1.2 6.5 -3" transform="translate(0 -2)" stroke="#5a0a1a" stroke-width=".9" fill="none" stroke-linecap="round"/>
    <path d="M-.9 1.4 L.9 1.4 L0 2.4Z" transform="translate(0 -2)" fill="#5a0a1a"/>
    ${relief(heart, 'translate(0 14) scale(1.05)')}` : `${relief(heart, 'translate(-6 1) rotate(-14) scale(2.3)')}${relief(heart, 'translate(4.5 4) rotate(14) scale(2.3)')}`}</g>
    <g fill="#f08aa0" opacity=".8"><path transform="translate(-14 -12) scale(.22)" d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6Z"/><path transform="translate(14.5 -11) scale(.16)" d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6Z"/></g>
    <ellipse cx="-12" cy="-21" rx="6" ry="2.2" fill="#fff" opacity=".22" transform="rotate(-28 -12 -21)"/>
    <ellipse cx="17" cy="19" rx="3" ry="1.2" fill="#fff" opacity=".12" transform="rotate(-40 17 19)"/></svg>`;
};
