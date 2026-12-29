/* Shared content for index.html and walk.html. One line per project: the picture does the talking. */
(() => {
const dots = (n, on, cols, r, gap, x0, y0) => Array.from({length:n}, (_, i) =>
  `<circle cx="${x0 + (i % cols) * gap}" cy="${y0 + Math.floor(i / cols) * gap}" r="${r}" fill="${i < on ? '#dfe6d6' : 'none'}" stroke="${i < on ? '#dfe6d6' : '#e8c547'}" stroke-width="2.5"/>`).join('');
const txt = (x, y, s, t, o = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="#f1f4ec" font-family="Figtree,system-ui,sans-serif" ${o}>${t}</text>`;
const ink = (...a) => txt(...a).replace('#f1f4ec', '#26332c');
const big = 'font-family="Figtree,sans-serif" font-weight="800"';
const svg = (bg, label, inner) => `<svg viewBox="0 0 640 400" role="img" aria-label="${label}"><rect width="640" height="400" fill="${bg}"/>${inner}</svg>`;
const VIZ = {
  /* files scattered, then gathered into one view a person signs off. The class "on" plays it. Not the real tool. */
  agent: svg('#3e5045', 'Drawing: scattered files gather into one view, which an underwriter signs off. 98 percent match with underwriters.',
    `<g class="panel"><rect x="318" y="44" width="278" height="312" rx="12" fill="#eef2ea"/><rect x="340" y="66" width="112" height="12" rx="6" fill="#22302a"/><rect x="340" y="296" width="234" height="40" rx="8" fill="#e8c547"/><text x="457" y="322" text-anchor="middle" font-size="18" font-weight="700" fill="#22302a" font-family="Figtree,system-ui,sans-serif">Underwriter signs off</text></g>` +
    [[-292,-38,-9],[-196,96,7],[-306,66,5],[-150,-34,11]].map(([x, y, r], i) => `<g class="file" style="--x:${x}px;--y:${y}px;--r:${r}deg;--i:${i}"><rect x="340" y="${94 + i * 49}" width="234" height="41" rx="7" fill="#fff" stroke="#cdd6c7" stroke-width="1.5"/><rect x="354" y="${106 + i * 49}" width="${[104,82,122,94][i]}" height="7" rx="3.5" fill="#6d7f73"/><rect x="354" y="${119 + i * 49}" width="${[64,98,56,76][i]}" height="6" rx="3" fill="#c3cfbc"/><path class="ok" d="M543 ${114 + i * 49}l6 7 11-13" fill="none" stroke="#3e5045" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('') +
    `<g class="stat"><text x="46" y="216" font-size="112" letter-spacing="-5" fill="#dfe6d6" ${big}>98%</text>` + txt(52, 254, 21, 'match with underwriters') + '</g>'),
  bike: svg('#a9533f', 'Three overlapping circles: clinical need, feasibility and market size. Where all three meet is built first.',
    [[320,142],[258,246],[382,246]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="112" fill="#f1f4ec" fill-opacity=".14" stroke="#f1f4ec" stroke-width="2.5"/>`).join('') +
    `<path d="M320 251.500A112 112 0 0 1 272.500 172.500 112 112 0 0 1 367.500 172.500 112 112 0 0 1 320 251.500Z" fill="#e8c547"/>` +
    `<text x="320" y="206" text-anchor="middle" font-size="19" font-weight="800" fill="#22302a" font-family="Figtree,system-ui,sans-serif">First</text>` +
    txt(320, 86, 20, 'Clinical need', 'text-anchor="middle" font-weight="600"') + txt(214, 292, 20, 'Feasibility', 'text-anchor="middle" font-weight="600"') + txt(421, 292, 20, 'Market size', 'text-anchor="middle" font-weight="600"')),
  rag: svg('#4c6a78', 'Example: one question gets an answer with its source, the other gets: not enough information in my notes.',
    [['When is the final?', 70, 46, 238], ['Who wins the Super Bowl?', 70, 218, 300]].map(([t, x, y, w]) => `<rect x="${590 - w}" y="${y}" width="${w}" height="50" rx="25" fill="#e8c547"/>` + ink(590 - w / 2, y + 32, 21, t, 'text-anchor="middle" font-weight="600"')).join('') +
    txt(50, 78, 18, 'Example') + `<rect x="50" y="108" width="372" height="86" rx="14" fill="#eef2ea"/>` + ink(74, 143, 21, 'December 14, in the evening.', 'font-weight="600"') + `<rect x="74" y="156" width="190" height="24" rx="6" fill="#cfdbe0"/>` + ink(84, 173, 15, 'Source: exam-dates.md') +
    `<rect x="50" y="280" width="372" height="62" rx="14" fill="none" stroke="#eef2ea" stroke-width="2.5"/>` + txt(74, 318, 20, 'Not enough information in my notes.', 'font-weight="600"')),
  edge: svg('#dcd3bb', 'Average miss per player: recent points 5.66, my model 5.17',
    ink(50, 84, 21, 'Average miss, in points') +
    `<rect x="50" y="118" width="540" height="80" rx="6" fill="#c3b896"/>` + ink(72, 166, 21, 'Recent scores') + ink(568, 169, 32, '5.66', 'text-anchor="end" font-weight="800"') +
    `<rect x="50" y="218" width="493" height="80" rx="6" fill="#a9533f"/>` + txt(72, 266, 21, 'My model', 'font-weight="600"') + txt(521, 269, 32, '5.17', 'text-anchor="end" font-weight="800"'))
};
const gh = 'https://github.com/dylnwng/';
window.SITE = {
  /* c is the short case study (problem, decision, result) that opens on the main page; big is its headline result.
     role and team fill the facts box.
     Projects with only a picture show as side projects, the rest as a list. tone is the colour behind the picture */
  P: [
    {id:'agent', t:'Underwriting agent', one:'An AI agent that checks locations against underwriting rules, and the screen underwriters use to sign off.', m:'Cincinnati Insurance, summer 2026', role:'Only PM. I ran the interviews and owned the screen underwriters use', team:'Data engineering team', viz:'agent', tone:'#3e5045', big:['3','manual steps removed'],
      c:['Underwriters checked every location by hand, using files kept in different places.', 'The agent does the checking, and a person still signs off. After 8+ interviews and weekly user tests, I put every file in one view.', 'It matched underwriters 98% of the time on about 500 real locations, and I presented it to leadership, including the CEO.']},
    {id:'search', t:'Second Brain search', one:'Ask my notes a question. It answers with sources, or tells you it doesn\'t know.', m:'Side project, fall 2026', role:'Design and build', team:'Just me', viz:'rag', url:gh+'second-brain-rag', tone:'#4c6a78', big:['15/15','test questions right'],
      c:['Ask most AI tools about your own notes and they guess when the answer isn\'t there.', 'No source, no answer. The code checks every citation, so the rule never depends on the AI behaving.', 'It got 15 of 15 test questions. Keyword search got 13.']},
    {id:'edge', t:'Fantasy Edge', one:'Finds fantasy football players before their points go up.', m:'Side project, summer 2026', role:'Design and build', team:'Just me', viz:'edge', url:gh+'fantasy-edge-engine', tone:'#dcd3bb', big:['8.7%','less error than recent scores'],
      c:['Fantasy apps rank players by points they already scored. By then, everyone in your league has noticed.', 'Follow how much a player is used, because that changes first. Then test it on a season the model had never seen.', '8.7% less error than going off recent scores, after I caught a bug that was quietly dropping data.']},
    {id:'bike', t:'Adaptive bike', one:'Deciding what an adaptive mobility bike needs first.', m:"Tweel's Wheels, 2026 to now", role:'Product management associate. I rank what gets built first', team:'Cross-functional team', viz:'bike', tone:'#a9533f', big:['35%','growth in the sales pipeline'],
      c:['An adaptive bike could have endless features. The team needed to know which ones to build first.', 'I ranked the backlog on three things: clinical need, feasibility and market size.', 'A roadmap built from 20+ customer interviews and a Paralympic testing partnership, with the sales pipeline up 35%.']},
    {t:'Lumen', one:'Turns song lyrics into worship slides, with no subscription.', m:'Side project', img:'lumen', alt:'Lumen showing Amazing Grace split into slides', url:gh+'lumen-worship-slides', tone:'#8fb0bf'},
    {t:'Job Tracker', one:'Saves every job I apply to and flags the ones that have gone quiet.', m:'Side project', img:'tracker', alt:'Job Tracker board with sample applications', url:gh+'job-application-tracker', tone:'#e8c547'},
    {t:'Brik', one:'Blocks your apps until you get up and walk to the tag.', m:'Side project', img:'brik', alt:'Brik with the wall up and five apps blocked', url:gh+'brik', live:'https://dylnwng.github.io/brik/', tone:'#a9533f'},
    {t:'Checkout redesign', one:'A smoother checkout for a Detroit startup.', m:'MEG Consulting', big:['67%','sales growth in 3 months']},
    {t:'McKinsey case competition', one:'Ran a national case competition.', m:'MEG Consulting', big:['200+','participants']},
    {t:'Textile mill finder', one:'Found and ranked mills for a client.', m:'MEG Consulting', big:['28','mills ranked']},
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
