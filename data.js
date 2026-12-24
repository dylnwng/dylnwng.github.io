/* Shared content for index.html and walk.html. One line per project: the picture does the talking. */
(() => {
const dots = (n, on, cols, r, gap, x0, y0) => Array.from({length:n}, (_, i) =>
  `<circle cx="${x0 + (i % cols) * gap}" cy="${y0 + Math.floor(i / cols) * gap}" r="${r}" fill="${i < on ? '#dfe6d6' : 'none'}" stroke="${i < on ? '#dfe6d6' : '#e8c547'}" stroke-width="2.5"/>`).join('');
const txt = (x, y, s, t, o = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="#f1f4ec" font-family="Figtree,system-ui,sans-serif" ${o}>${t}</text>`;
const ink = (...a) => txt(...a).replace('#f1f4ec', '#26332c');
const big = 'font-family="Figtree,sans-serif" font-weight="800"';
const svg = (bg, label, inner) => `<svg viewBox="0 0 640 400" role="img" aria-label="${label}"><rect width="640" height="400" fill="${bg}"/>${inner}</svg>`;
const VIZ = {
  agent: svg('#3e5045', '98 of 100 dots filled: 98 percent match with underwriters',
    dots(100, 98, 10, 9, 29, 52, 70) + `<text x="354" y="215" font-size="104" fill="#dfe6d6" ${big}>98%</text>` + txt(358, 252, 21, 'match with underwriters')),
  rag: svg('#4c6a78', 'Mine found 15 of 15 answers, keyword search found 13 of 15',
    txt(50, 104, 21, 'Mine') + dots(15, 15, 15, 13, 38, 64, 142) + txt(590, 104, 21, '15 / 15', 'text-anchor="end" font-weight="600"') +
    txt(50, 244, 21, 'Keyword search') + dots(15, 13, 15, 13, 38, 64, 282) + txt(590, 244, 21, '13 / 15', 'text-anchor="end" font-weight="600"')),
  edge: svg('#dcd3bb', 'Average miss per player: recent points 5.66, my model 5.17',
    ink(50, 84, 21, 'Average miss, in points') +
    `<rect x="50" y="118" width="540" height="80" rx="6" fill="#c3b896"/>` + ink(72, 166, 21, 'Recent scores') + ink(568, 169, 32, '5.66', 'text-anchor="end" font-weight="800"') +
    `<rect x="50" y="218" width="493" height="80" rx="6" fill="#a9533f"/>` + txt(72, 266, 21, 'My model', 'font-weight="600"') + txt(521, 269, 32, '5.17', 'text-anchor="end" font-weight="800"'))
};
const gh = 'https://github.com/dylnwng/';
window.SITE = {
  /* the first six get a picture on the main page, the rest are listed by name. tone is the colour behind the picture */
  P: [
    {t:'Underwriting agent', one:'An AI agent that checks locations against underwriting rules. I was the only PM on the team.', m:'Cincinnati Insurance', viz:'agent', tone:'#3e5045'},
    {t:'Lumen', one:'Turns song lyrics into worship slides, with no subscription.', m:'Side project', img:'lumen', alt:'Lumen showing Amazing Grace split into slides', url:gh+'lumen-worship-slides', tone:'#8fb0bf'},
    {t:'Job Tracker', one:'A board that saves every job I apply to and shows where each one stands.', m:'Side project', img:'tracker', alt:'Job Tracker board with sample applications', url:gh+'job-application-tracker', tone:'#e8c547'},
    {t:'Fantasy Edge', one:'Predicts fantasy football points, with 8.7% less error than going off recent scores.', m:'Side project', viz:'edge', url:gh+'fantasy-edge-engine', tone:'#dcd3bb'},
    {t:'Brik', one:'Blocks your apps until you get up and walk to the tag.', m:'Side project', img:'brik', alt:'Brik with the wall up and five apps blocked', url:gh+'brik', tone:'#a9533f'},
    {t:'Second Brain search', one:'Ask my notes a question. It answers with sources, or tells you it doesn\'t know.', m:'Side project', viz:'rag', url:gh+'second-brain-rag', tone:'#4c6a78'},
    {t:'Adaptive bike', one:'A product roadmap built from 20+ customer interviews.', m:"Tweel's Wheels"},
    {t:'Checkout redesign', one:'A smoother checkout that helped a Detroit startup grow sales 67%.', m:'MEG Consulting'},
    {t:'McKinsey case competition', one:'Ran a national case competition for 200+ people.', m:'MEG Consulting'},
    {t:'Textile mill finder', one:'Found and ranked 28 mills.', m:'MEG Consulting'},
    {t:'Second Brain', one:'A personal wiki that keeps itself up to date.', m:'Side project', url:gh+'second-brain-template'}
  ],
  /* where, role, when, one line */
  JOBS: [
    ['Cincinnati Insurance', 'Data science and product intern', 'Summer 2026', 'Launched an AI agent to underwriters after weekly user tests.'],
    ["Tweel's Wheels", 'Product management associate', '2026 to now', 'Turning customer interviews into the roadmap for an adaptive bike.'],
    ['MEG Consulting', 'VP and project manager', '2024 to now', 'Client projects, plus a 200-person case competition.'],
    ['Michigan Ross', 'Business, minors in CS and entrepreneurship', 'Class of 2028', '']
  ],
  /* places on the campus map. x and y are percentages; home is the matching section on the main page */
  PLACES: [
    {id:'projects', t:'Projects', d:'Eleven things I\'ve built or led', x:56, y:41, home:'#work'},
    {id:'ross', t:'Experience', d:'Where I\'ve worked so far', x:73, y:88, home:'#experience'},
    {id:'crisler', t:'Jump rope', d:'Worlds and nationals, on video', x:14, y:92, home:'#jump'},
    {id:'theater', t:'Photos', d:'Eight of my favorites', x:16, y:9, home:'#photos'},
    {id:'burton', t:'Contact', d:'Resume, email, LinkedIn and GitHub', x:55, y:7, home:'#contact'},
    {id:'hatcher', t:'About me', d:'The ten-second version', x:56, y:60},
    {id:'boba', t:'Boba order', d:'What I get at Sharetea', x:17, y:22},
    {id:'hill', t:'Music', d:'What\'s on repeat', x:37, y:17}
  ],
  G: [
    ['crosswalk','Japan'],['catch','The catch'],['shrine','Osaka'],['train','Window seat'],
    ['pagoda','Pagoda'],['skyline','After dark'],['kite','Kite and moon'],['boba','Boba']
  ],
  /* YouTube videos: id, title, event */
  VIDEOS: [
    ['pb_hB8n_DCU','World title routine','Double dutch single freestyle, Japan 2025'],
    ['R5hF_NwAiro','Team freestyle','US national title, 2024'],
    ['FljdXJxIyhE','Team USA show','Worlds, Japan 2025'],
    ['mEf1kyUzgnY','Wheel freestyle','US nationals finals, 2023'],
    ['YBA_QcC2Onk','Double dutch triad','US nationals finals, 2023'],
    ['MLxhFI5BolA','Double dutch pairs','US nationals finals, 2023']
  ],
  /* shows the thumbnail first; the player only loads when someone presses play */
  videos() {
    return this.VIDEOS.map(([id, t, w]) => `<figure><div class="v"><button type="button" data-v="${id}" aria-label="Play video: ${t}, ${w}"><img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" width="1280" height="720" loading="lazy"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg></button></div><figcaption><b>${t}</b><span>${w}</span></figcaption></figure>`).join('');
  },
  stopVideos() { document.querySelectorAll('.v iframe').forEach(f => { f.previousElementSibling.hidden = false; f.remove(); }); },
  art: p => p.img ? `<img src="img/${p.img}.jpg" alt="${p.alt}" width="1200" height="750" loading="lazy">` : p.viz ? VIZ[p.viz] : ''
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-v]'); if (!b) return;
  SITE.stopVideos();
  b.insertAdjacentHTML('afterend', `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0&playsinline=1" title="${b.getAttribute('aria-label').replace('Play video: ', '')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`);
  b.hidden = true; b.nextElementSibling.focus();
});
})();
