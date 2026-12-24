/* Shared content for index.html and walk.html. One line per project: the picture does the talking. */
(() => {
const dots = (n, on, cols, r, gap, x0, y0) => Array.from({length:n}, (_, i) =>
  `<circle cx="${x0 + (i % cols) * gap}" cy="${y0 + Math.floor(i / cols) * gap}" r="${r}" fill="${i < on ? '#dfe6d6' : 'none'}" stroke="${i < on ? '#dfe6d6' : '#ff9a80'}" stroke-width="2.5"/>`).join('');
const txt = (x, y, s, t, o = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="#f1f4ec" font-family="Inter,system-ui,sans-serif" ${o}>${t}</text>`;
const big = 'font-family="Archivo,sans-serif" font-weight="800"';
const svg = (bg, label, inner) => `<svg viewBox="0 0 640 400" role="img" aria-label="${label}"><rect width="640" height="400" fill="${bg}"/>${inner}</svg>`;
const VIZ = {
  agent: svg('#3e5045', '98 of 100 dots filled: 98 percent match with underwriters',
    dots(100, 98, 10, 9, 29, 52, 70) + `<text x="354" y="215" font-size="104" fill="#dfe6d6" ${big}>98%</text>` + txt(358, 252, 21, 'match with underwriters')),
  rag: svg('#57695c', 'Mine found 15 of 15 answers, keyword search found 13 of 15',
    txt(50, 104, 21, 'Mine') + dots(15, 15, 15, 13, 38, 64, 142) + txt(590, 104, 21, '15 / 15', 'text-anchor="end" font-weight="600"') +
    txt(50, 244, 21, 'Keyword search') + dots(15, 13, 15, 13, 38, 64, 282) + txt(590, 244, 21, '13 / 15', 'text-anchor="end" font-weight="600"')),
  edge: svg('#4a5d51', 'Average miss per player: recent points 5.66, my model 5.17',
    txt(50, 84, 21, 'Average miss, in points') +
    `<rect x="50" y="118" width="540" height="80" rx="10" fill="#ffffff24"/>` + txt(72, 166, 21, 'Recent points') + `<text x="568" y="169" font-size="32" text-anchor="end" fill="#f1f4ec" ${big}>5.66</text>` +
    `<rect x="50" y="218" width="493" height="80" rx="10" fill="#dfe6d6"/><text x="72" y="266" font-size="21" font-weight="600" fill="#26332c" font-family="Inter,system-ui,sans-serif">My model</text><text x="521" y="269" font-size="32" text-anchor="end" fill="#26332c" ${big}>5.17</text>`)
};
const gh = 'https://github.com/dylnwng/';
window.SITE = {
  /* the first six get a picture on the main page, the rest are listed by name */
  P: [
    {t:'Underwriting agent', one:'The interface for an insurance AI agent.', m:'Cincinnati Insurance', viz:'agent'},
    {t:'Lumen', one:'Worship slides, without the subscription.', m:'Side project', img:'lumen', alt:'Lumen showing Amazing Grace split into slides', url:gh+'lumen-worship-slides'},
    {t:'Job Tracker', one:'Saves every job I apply to.', m:'Side project', img:'tracker', alt:'Job Tracker board with sample applications', url:gh+'job-application-tracker'},
    {t:'Fantasy Edge', one:'Finds waiver pickups before the box score does.', m:'Side project', viz:'edge', url:gh+'fantasy-edge-engine'},
    {t:'Second Brain search', one:'Ask my notes anything.', m:'Side project', viz:'rag', url:gh+'second-brain-rag'},
    {t:'Brik', one:'Bricks your phone until you walk to the tag.', m:'Side project', img:'brik', alt:'Brik with the wall up and five apps blocked', url:gh+'brik'},
    {t:'Second Brain', one:'A wiki that keeps itself up to date.', m:'Side project', url:gh+'second-brain-template'},
    {t:'GitHub plain mode', one:'GitHub, minus the jargon.', m:'Concept'},
    {t:'Adaptive bike', one:'A roadmap for bikes built for kids with disabilities.', m:"Tweel's Wheels"},
    {t:'Checkout redesign', one:'A smoother checkout for a food startup.', m:'MEG Consulting'},
    {t:'McKinsey case competition', one:'200 people, one weekend.', m:'MEG Consulting'},
    {t:'Textile mill finder', one:'28 mills, ranked.', m:'MEG Consulting'}
  ],
  JOBS: [
    ['Cincinnati Insurance', 'Product and data science intern', '2026'],
    ["Tweel's Wheels", 'Product management associate', 'Now'],
    ['MEG Consulting', 'VP and project manager', 'Now'],
    ['Michigan Ross', 'Business, minor in CS', '2028']
  ],
  G: [
    ['crosswalk','Japan'],['catch','The catch'],['shrine','Osaka'],['train','Window seat'],
    ['pagoda','Pagoda'],['skyline','After dark'],['kite','Kite and moon'],['boba','Boba']
  ],
  REELS: [
    ['DM2Qwt3Kv0i','World title routine, Japan 2025'],
    ['DQ2IoVQE99b','Double dutch with Team USA'],
    ['DATdzBTpxqH','Team freestyle, national title']
  ],
  art: p => p.img ? `<img src="img/${p.img}.jpg" alt="${p.alt}" width="1200" height="750" loading="lazy">` : p.viz ? VIZ[p.viz] : ''
};
})();
