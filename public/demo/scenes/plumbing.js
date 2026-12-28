const SPOTS = {
  tank: ['Water tank', 1500, 'Check-up and cleaning. Any part is quoted before we touch it.', 'water tank repair'],
  shower: ['Shower', 600, 'Weak or dripping. One fixture checked and fixed.', 'shower repair'],
  toilet: ['Toilet', 900, 'Clogged or running. Cleared, then tested with water.', 'toilet repair'],
  ceiling: ['Ceiling leak', 1200, 'We find the source first, then quote the repair.', 'ceiling leak repair'],
  sink: ['Kitchen sink', 500, 'One leak fixed or one drain cleared.', 'kitchen sink repair'],
  septic: ['Septic tank', 3500, 'Siphoning, measured in front of you.', 'septic tank siphoning'],
}
const drip = (x, y, d = 60) => `<g class="drip"><path d="M${x} ${y}c5 8 9 12 9 18a9 9 0 0 1-18 0c0-6 4-10 9-18z" style="--d:${d}px"/><path d="M${x} ${y}c5 8 9 12 9 18a9 9 0 0 1-18 0c0-6 4-10 9-18z" style="--d:${d}px;animation-delay:.45s"/></g>`
export default {
  owner: 'plumbers', name: 'Kanto Plumbing', face: 'bricolage-grotesque', fw: 800, fs: 1, layout: 'left', ticket: 'clip',
  vars: { bg: '#bfe4f5', ink: '#0d2a4a', pop: '#ff6b2c', popink: '#1d0a00', paper: '#ffffff', pink: '#0d2a4a', desk: '#0d2a4a', dink: '#ffffff', bub: '#dff2fb', bubink: '#0d2a4a', r: '10px' },
  head: 'Where is the water coming from?', lead: 'Tap the spot in the house. The plumber arrives with the right parts.', cta: 'Call a plumber',
  formh: 'When can we come?', team: 'office', crewh: 'What your office sees', job: 'Job order', whatLabel: 'Leak at',
  steps: [['Confirm', 'Confirmed for {t}. We’ll message you when your plumber is on the way.', 'Confirmed'], ['On the way', 'Good news: your plumber is on the way.', 'On the way'], ['Mark as fixed', 'All fixed and tested. Thank you for choosing us!', 'Fixed']],
  late: 'Your plumber is running about 30 minutes late. Sorry for the wait.', after: ['Check back in 6 months', 'Hi {n}, it’s been 6 months since your {s}. Want us to check that everything still holds?'],
  rest: [['Mara, toilet', 'On the way'], ['Jun, water tank', 'Tomorrow, 9 AM']],
  mark: '<path d="M20 34h46a20 20 0 0 1 20 20v14H62v-8a6 6 0 0 0-6-6H20z"/><path class="b" d="M38 16h20v18H38zM28 8h40v10H28z"/><path class="b" d="M74 78c8 10 12 15 12 21a12 12 0 0 1-24 0c0-6 4-11 12-21z"/>',
  css: `.pipe{fill:none;stroke:#ff6b2c;stroke-width:13;stroke-linejoin:round}.water{fill:none;stroke:#1590e0;stroke-width:13;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s var(--e)}.on .water{stroke-dashoffset:0}
.hit{fill:transparent}.ring{fill:#fff;stroke:#0d2a4a;stroke-width:5;transition:fill .2s,transform .3s var(--spring);transform-box:fill-box;transform-origin:center}[data-k]:hover .ring{transform:scale(1.15)}.on .ring{fill:#1590e0;transform:scale(1.2)}
.drip{opacity:0}.on .drip{opacity:1}.drip path{fill:#1590e0}.on .drip path{animation:drip .9s cubic-bezier(.5,0,1,.6) infinite}@keyframes drip{0%{transform:translateY(0);opacity:0}15%{opacity:1}to{transform:translateY(var(--d));opacity:1}}
.pool{fill:#1590e0;transform:scaleX(0);transform-box:fill-box;transform-origin:center;transition:transform 1.2s .3s var(--e)}.on .pool{transform:none}`,
  mount(c) {
    const g = (k, rx, ry, pipe, art, extra, hit) => `<g data-k="${k}" aria-label="${SPOTS[k][0]}">${art}<path class="water" pathLength="1" d="${pipe}"/>${extra}<circle class="ring" cx="${rx}" cy="${ry}" r="15"/><path class="hit" d="${hit}"/></g>`
    const P = { tank: 'M640 108V170', shower: 'M640 170V196H176V232', toilet: 'M640 196V340H300', ceiling: 'M640 196H470V206', sink: 'M640 340V500H566', septic: 'M300 356V400H64V574H190' }
    c.svg(`<path d="M20 560h760v84q-40 14-90 4t-120 8-130-4-140 6-120-6-160-2z" fill="#8a5a38"/><path d="M20 560h760v16H20z" fill="#5f9c46"/><path d="M420 612h26M500 632h18M600 606h30M690 628h22M80 632h24" stroke="#6b4327" stroke-width="7" stroke-linecap="round"/>
<path d="M66 178L400 66 734 178z" fill="#0d2a4a"/><path d="M100 178h600v382H100z" fill="#fff"/><path d="M112 190h270v166H112z" fill="#d6f3ea"/><path d="M394 190h294v166H394z" fill="#ffe0a8"/><path d="M112 368h270v192H112z" fill="#ffc9b8"/><path d="M394 368h294v192H394z" fill="#e3dcff"/>
<path d="M150 560V420h84v140zM222 494" fill="#0d2a4a"/><circle cx="220" cy="492" r="5" fill="#ffc83d"/><path d="M276 420h76v60h-76z" fill="#bfe4f5" stroke="#0d2a4a" stroke-width="6"/><path d="M314 420v60" stroke="#0d2a4a" stroke-width="5"/>
<path d="M430 300h150v56H430z" fill="#0d2a4a"/><path d="M424 286h62v26h-62z" fill="#fff"/><path d="M486 296h100v26H486z" fill="#ff6b2c"/>
<path class="pipe" d="${Object.values(P).join('')}"/>
${g('tank', 712, 74, P.tank, '<path d="M588 34h104v84H588z" fill="#ffc83d"/><path d="M580 24h120v16H580zM596 118h10v34h-10zM674 118h10v24h-10z" fill="#0d2a4a"/><path d="M588 62h104M588 88h104" stroke="#e09f00" stroke-width="5"/>', drip(612, 122, 26), 'M570 0h190v160H570z')}
${g('shower', 232, 226, P.shower, '<path d="M146 232h60l10 18h-80z" fill="#0d2a4a"/><path d="M124 336h104v20H124z" fill="#fff" stroke="#0d2a4a" stroke-width="6"/>', drip(156, 254, 62) + drip(190, 254, 62), 'M112 190h150v166H112z')}
${g('toilet', 286, 286, P.toilet, '<path d="M318 268h44v52h-44z" fill="#fff" stroke="#0d2a4a" stroke-width="6"/><path d="M270 312h92c0 24-16 30-26 30v14h-40v-14c-14 0-26-10-26-30z" fill="#fff" stroke="#0d2a4a" stroke-width="6"/>', '<ellipse class="pool" cx="312" cy="354" rx="58" ry="7"/>', 'M264 196h118v160H264z')}
${g('ceiling', 536, 222, P.ceiling, '<path d="M440 190h84c4 14-14 12-20 20s-18 2-26 6-22 0-24-10-16-4-14-16z" fill="#d8a24a"/>', drip(470, 212, 58) + '<ellipse class="pool" cx="470" cy="286" rx="34" ry="6"/>', 'M394 190h180v96H394z')}
${g('sink', 612, 424, P.sink, '<path d="M430 480h180v80H430z" fill="#fff" stroke="#0d2a4a" stroke-width="6"/><path d="M476 560v-80M564 560v-80" stroke="#0d2a4a" stroke-width="5"/><path d="M422 470h196v16H422z" fill="#0d2a4a"/><path d="M520 470v-40a16 16 0 0 1 32 0v8" fill="none" stroke="#0d2a4a" stroke-width="11"/>', drip(552, 440, 28) + '<ellipse class="pool" cx="520" cy="560" rx="112" ry="9"/>', 'M394 384h260v176H394z')}
${g('septic', 372, 616, P.septic, '<rect x="186" y="586" width="156" height="62" rx="22" fill="#c9c2b8" stroke="#0d2a4a" stroke-width="6"/><path d="M200 620h128v8a14 14 0 0 1-14 14H214a14 14 0 0 1-14-14z" fill="#6b5a2a"/>', '', 'M40 576h380v84H40z')}`, '0 0 800 660', 'A house with its walls cut away')
    const go = (k) => { const [t, p, i, s] = SPOTS[k]; c.press(k); c.set({ title: t, price: p, info: i, short: s, ask: 'my ' + t.toLowerCase(), rows: [['Bring', { tank: 'Float valve, sealant', shower: 'Cartridge, tape', toilet: 'Drain machine', ceiling: 'Leak detector, ladder', sink: 'P-trap, washers', septic: 'Siphon truck' }[k]]] }) }
    c.tap(go); go('sink')
  },
}
