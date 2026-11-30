'use strict';
/*
 * Roomy motion intro (34 s). Deterministic: render(t) draws the frame for time t (seconds), so the same code
 * plays on the website (requestAnimationFrame) and is exported frame-by-frame to MP4 (tools/render-video.js).
 *   RoomyMotion.mount(el, { lang: 'th'|'en', autoplay: true, record: false }) -> { render, play, pause, setLang, DURATION }
 * Numbers in the demo are illustrative and consistent with each other (a typical full C: drive).
 */
(function (root) {
  const DURATION = 34, STILL = 33;
  const T = {
    th: {
      nav: ['ไดรฟ์ทั้งหมด', 'แผนที่พื้นที่', 'อะไรเปลี่ยนไป', 'ล้างพื้นที่', 'ย้ายไปไดรฟ์อื่น', 'หน่วยความจำและแอป', 'โหมดเกม', 'แก้ปัญหา Windows', 'มอนิเตอร์สด'],
      cap: ['ไดรฟ์ C เต็มอีกแล้ว?', 'สแกนล้านไฟล์ได้ในไม่กี่นาที', 'เห็นทันทีว่าอะไรกินพื้นที่', 'ล้างอย่างปลอดภัย ถามก่อนลบทุกครั้ง', 'ย้ายโฟลเดอร์ใหญ่ไปไดรฟ์อื่น โปรแกรมยังหาเจอ', 'เครื่องอืด? คืนหน่วยความจำในคลิกเดียว พร้อมเล่นเกม', 'ดูว่าอะไรเปลี่ยนไปจากการสแกนครั้งก่อน', 'แก้ปัญหา Windows ที่เจอบ่อยในคลิกเดียว', 'ดู CPU หน่วยความจำ ดิสก์ ในหน้าต่างเล็ก ๆ แบบสด', ''],
      memH: 'หน่วยความจำและแอป', memSub: 'คืนหน่วยความจำโดยไม่ปิดแอปใด ๆ', memBtn: 'คืนหน่วยความจำ', memUsed: 'ใช้อยู่', ready: 'พร้อมเล่นเกม', apps: [['Google Chrome · 38 แท็บ', 2.9], ['Discord', 0.6], ['Steam', 0.4]],
      drive: 'ไดรฟ์ C', free: 'เหลือ {0} GB จาก 476 GB', warn: 'พื้นที่ใกล้เต็ม', scanH: 'กำลังสแกน C:', files: 'ไฟล์', found: 'ขนาดที่พบ', time: 'เวลา',
      mapH: 'แผนที่พื้นที่', mapSub: 'กล่องยิ่งใหญ่ ยิ่งกินพื้นที่มาก', cleanH: 'ล้างพื้นที่', cleanSub: 'ลบเฉพาะแคชที่สร้างใหม่ได้เอง', freed: 'ได้คืน',
      rows: [['แคช Shader ของ NVIDIA', 'เกมสร้างใหม่เองตอนเปิด'], ['ไฟล์ดาวน์โหลดของ Windows Update', 'อัปเดตที่ติดตั้งแล้ว'], ['ข้อมูล Docker ที่ไม่ได้ใช้', 'container ที่หยุดแล้ว, build cache'], ['ไฟล์ชั่วคราว (Temp)', 'เก่ากว่า 1 วัน']],
      moveH: 'ย้ายไปไดรฟ์อื่น', moveSub: 'คัดลอก ตรวจครบทุกไบต์ แล้วทิ้งทางลัดไว้ที่เดิม', folder: 'วิดีโอโปรเจกต์', junction: 'ทางลัด · ย้ายกลับได้',
      chgH: 'อะไรเปลี่ยนไป', chgSub: 'เทียบการสแกนสองครั้ง ดูว่าอะไรโตขึ้นหรือเล็กลง', chgA: 'สัปดาห์ก่อน', chgB: 'วันนี้', chgNet: 'เปลี่ยนแปลงรวม',
      chgRows: [['ดาวน์โหลด', 'C:\\Users\\you\\Downloads'], ['วิดีโอ', 'C:\\Users\\you\\Videos'], ['ไฟล์ชั่วคราว (Temp)', 'C:\\Users\\you\\AppData\\Local\\Temp']],
      fixH: 'แก้ปัญหา Windows', fixSub: 'ซ่อมปัญหาที่เจอบ่อย ไม่ต้องจำคำสั่ง', fixDone: 'แก้แล้ว', fixOk: 'แก้แล้ว', fixing: 'กำลังแก้…',
      fixRows: [['แคชไอคอน', 'ทำไอคอนที่ว่างหรือเพี้ยนให้กลับมาปกติ'], ['DNS และเครือข่าย', 'แก้เว็บที่เปิดไม่ขึ้น'], ['เสียงของ Windows', 'ทำให้เสียงที่เงียบไปกลับมาใช้ได้']],
      monH: 'มอนิเตอร์สด', monSub: 'หน้าต่างเล็ก ๆ ลอยอยู่บนจอ ดูเครื่องได้ขณะทำงาน', monT: 'Roomy · สด', monPin: 'อยู่บนสุดเสมอ', mon: ['ซีพียู', 'หน่วยความจำ', 'ดิสก์', 'เครือข่าย'],
      endP: 'คืนพื้นที่ให้เครื่องของคุณ', gain: 'ว่างเพิ่ม +{0} GB',
      boxes: ['Docker', 'เกม', 'แคชการ์ดจอ', 'Windows', 'วิดีโอ', 'โปรแกรม', 'ดาวน์โหลด', 'อื่น ๆ'],
    },
    en: {
      nav: ['All drives', 'Space map', 'What changed', 'Free up space', 'Move to another drive', 'Memory & apps', 'Game mode', 'Fix Windows', 'Live monitor'],
      cap: ['Drive C full again?', 'Scan a million files in minutes', 'See what takes up space, instantly', 'Clean up safely. Always asks first', 'Move big folders to another drive. Apps still find them', 'PC feels slow? Free up memory in one click, ready to play', 'See what changed since your last scan', 'Fix common Windows problems in a click', 'Watch CPU, memory and disk in a small live window', ''],
      memH: 'Memory & apps', memSub: 'Frees memory without closing any app', memBtn: 'Free up memory', memUsed: 'in use', ready: 'Ready to play', apps: [['Google Chrome · 38 tabs', 2.9], ['Discord', 0.6], ['Steam', 0.4]],
      drive: 'Drive C', free: '{0} GB free of 476 GB', warn: 'Almost full', scanH: 'Scanning C:', files: 'Files', found: 'Found', time: 'Time',
      mapH: 'Space map', mapSub: 'The bigger the box, the more space it takes', cleanH: 'Free up space', cleanSub: 'Only caches that get recreated', freed: 'Freed',
      rows: [['NVIDIA shader cache', 'Games rebuild it on launch'], ['Windows Update downloads', 'Updates already installed'], ['Unused Docker data', 'Stopped containers, build cache'], ['Temporary files', 'Older than 1 day']],
      moveH: 'Move to another drive', moveSub: 'Copy, verify every byte, leave a shortcut behind', folder: 'Video projects', junction: 'Shortcut · can move back',
      chgH: 'What changed', chgSub: 'Compare two scans to see what grew or shrank', chgA: 'Last week', chgB: 'Today', chgNet: 'Net change',
      chgRows: [['Downloads', 'C:\\Users\\you\\Downloads'], ['Videos', 'C:\\Users\\you\\Videos'], ['Temporary files', 'C:\\Users\\you\\AppData\\Local\\Temp']],
      fixH: 'Fix Windows', fixSub: 'Common problems, repaired without typing commands', fixDone: 'Fixed', fixOk: 'Fixed', fixing: 'Fixing…',
      fixRows: [['Icon cache', 'Brings back icons that look blank or wrong'], ['DNS & network', 'Fixes pages that will not load'], ['Windows audio', 'Brings back sound that stopped working']],
      monH: 'Live monitor', monSub: 'A small window that stays on top while you work', monT: 'Roomy · Live', monPin: 'Always on top', mon: ['CPU', 'Memory', 'Disk', 'Network'],
      endP: 'Room for what matters', gain: '+{0} GB free',
      boxes: ['Docker', 'Games', 'GPU cache', 'Windows', 'Videos', 'Programs', 'Downloads', 'Other'],
    },
  };
  // Original scene windows (the animation inside each scene is authored in this "legacy" time) ...
  const S = [[0, 4], [4, 8], [8, 12], [12, 16.5], [16.5, 20], [20, 25], [25, 30]];
  // ... mapped onto the real timeline: [real start, real end, legacy start, legacy end]. The three new scenes
  // (6 What changed, 7 Fix Windows, 8 Live monitor) are authored directly in real time.
  const LT = [[0, 3, 0, 4], [3, 6.2, 4, 8], [6.2, 9.6, 8, 12], [13, 16.6, 12, 16.5], [16.6, 19.8, 16.5, 20], [19.8, 23.8, 20, 25]];
  const NW = { 6: [9.6, 13], 7: [23.8, 27.2], 8: [27.2, 30.6] };
  // order on screen: [scene id, real start, real end]
  const TL = [[0, 0, 3], [1, 3, 6.2], [2, 6.2, 9.6], [6, 9.6, 13], [3, 13, 16.6], [4, 16.6, 19.8], [5, 19.8, 23.8], [7, 23.8, 27.2], [8, 27.2, 30.6]];
  const legacy = (t) => { let r = LT[0]; for (const x of LT) if (t >= x[0]) r = x; return r[2] + (Math.min(t, r[1]) - r[0]) * (r[3] - r[2]) / (r[1] - r[0]); };
  const CHG = [[18.4, 24.6], [41.0, 44.1], [3.2, 1.8]];   // [last week GB, today GB] sample data
  const CHG_PX = 360 / 46;
  const MON = [
    { c: '#3a9fb5', g: (x) => 0.30 + 0.18 * Math.sin(x * 1.3) + 0.10 * Math.sin(x * 3.1 + 1), v: (g) => Math.round(g * 100) + '%' },
    { c: '#5f6fd1', g: (x) => 0.61 + 0.07 * Math.sin(x * 0.8) + 0.03 * Math.sin(x * 2.3), v: (g) => Math.round(g * 100) + '%' },
    { c: '#d08a2b', g: (x) => 0.25 + 0.22 * Math.sin(x * 1.9 + 2) + 0.12 * Math.sin(x * 4.3), v: (g) => Math.round(g * 60) + ' MB/s' },
    { c: '#0e7c66', g: (x) => 0.40 + 0.28 * Math.sin(x * 0.9 + 4) * Math.sin(x * 2.2), v: (g) => '\u2193 ' + (g * 12).toFixed(1) + ' MB/s' },
  ];
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const back = (p) => { const c = 1.6; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const fill = (s, ...a) => s.replace(/\{(\d)\}/g, (m, i) => a[i]);
  const nf = (n, l) => Math.round(n).toLocaleString(l === 'th' ? 'th-TH' : 'en-US');
  const LOGO = '<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="2" y="2" width="60" height="60" rx="15" fill="#0E7C66"/><rect x="11" y="11" width="24" height="42" rx="5" fill="#BFEBDD"/><rect x="38" y="11" width="15" height="19" rx="5" fill="#6CD3B3"/><rect x="39.1" y="34.1" width="12.8" height="17.8" rx="3.9" fill="none" stroke="#E6F7F1" stroke-width="2.2" stroke-dasharray="3.2 2.6"/></svg>';
  const CHECK = '<svg viewBox="0 0 16 16"><path d="M3.5 8.4l3 3 6-6.3"/></svg>';
  // treemap boxes [x, y, w, h, color, size GB]
  const BOXES = [[0, 0, 300, 230, '#3a9fb5', 41], [304, 0, 230, 160, '#7d8f2e', 38], [538, 0, 232, 160, '#c4534a', 22], [0, 234, 300, 126, '#5f6fd1', 34], [304, 164, 160, 196, '#b56b8d', 19], [468, 164, 150, 196, '#4b78c2', 27], [622, 164, 148, 100, '#d08a2b', 12], [622, 268, 148, 92, '#8a9490', 16]];
  const CLEAN = [14.2, 3.9, 4.1, 1.4];

  function mount(el, opts = {}) {
    let lang = opts.lang || 'en';
    el.classList.add('rm');
    if (opts.record) el.classList.add('record');
    el.innerHTML = `<div class="rm-stage"><div class="rm-bg"></div>
      <div class="rm-win"><aside class="rm-side"><div class="rm-brand"><span style="width:30px;height:30px">${LOGO}</span><b>Roomy</b></div><div class="rm-navs"></div></aside>
        <main class="rm-main">
          <section class="rm-scene" data-s="0"><h2 class="rm-h" data-k="drive"></h2><p class="rm-sub">&nbsp;</p>
            <div class="rm-card rm-drive"><div class="rm-ring"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52" stroke-linecap="round"/></svg><span class="pct"></span></div>
            <div><h3>C: Windows</h3><p class="freeTxt"></p><span class="rm-warn" data-k="warn"></span></div></div></section>
          <section class="rm-scene" data-s="1"><h2 class="rm-h" data-k="scanH"></h2><p class="rm-sub">&nbsp;</p>
            <div class="rm-card rm-scan"><div class="rm-stats"><div><b class="sf"></b><small data-k="files"></small></div><div><b class="ss"></b><small data-k="found"></small></div><div><b class="st"></b><small data-k="time"></small></div></div>
            <div class="rm-bar"><i class="sb"></i></div><div class="rm-path sp"></div></div></section>
          <section class="rm-scene" data-s="2"><h2 class="rm-h" data-k="mapH"></h2><p class="rm-sub" data-k="mapSub"></p><div class="rm-tm"></div></section>
          <section class="rm-scene" data-s="3"><div class="rm-clean"><div class="rm-total"><div><h2 class="rm-h" data-k="cleanH"></h2><p class="rm-sub" data-k="cleanSub" style="margin:0"></p></div><div style="text-align:right"><small style="color:#5e6672" data-k="freed"></small><br><b class="ct"></b></div></div><div class="rows"></div></div></section>
          <section class="rm-scene" data-s="4"><h2 class="rm-h" data-k="moveH"></h2><p class="rm-sub" data-k="moveSub"></p>
            <div class="rm-move"><div class="rm-drivecol" style="left:0"><h4>C:</h4></div><div class="rm-drivecol" style="left:440px"><h4>D:</h4></div>
            <div class="rm-link"></div><div class="rm-folder mf"><b data-k="folder"></b><small>9.5 GB</small></div><div class="rm-junction" data-k="junction"></div></div></section>
          <section class="rm-scene" data-s="5"><h2 class="rm-h" data-k="memH"></h2><p class="rm-sub" data-k="memSub"></p>
            <div class="rm-card rm-mem"><div class="rm-ring"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="52"/><circle class="mfg" cx="60" cy="60" r="52" stroke-linecap="round"/></svg><span class="mpct"></span></div>
              <div class="rm-memr"><div class="rm-memt"><b class="mused"></b> <small data-k="memUsed"></small></div><div class="rm-apps"></div>
              <div class="rm-memb"><span class="rm-btn mbtn" data-k="memBtn"></span><span class="rm-ready"><i></i><b data-k="ready"></b></span></div></div></div></section>
          <section class="rm-scene" data-s="6"><h2 class="rm-h" data-k="chgH"></h2><p class="rm-sub" data-k="chgSub"></p>
            <div class="rm-legend"><span class="lg" data-k="chgA"></span><span class="ar">&rarr;</span><span class="lg on" data-k="chgB"></span></div>
            <div class="rm-chg"></div>
            <div class="rm-net"><span data-k="chgNet"></span><b class="rm-chip up">+7.9 GB</b></div></section>
          <section class="rm-scene" data-s="7"><div class="rm-clean"><div class="rm-total"><div><h2 class="rm-h" data-k="fixH"></h2><p class="rm-sub" data-k="fixSub" style="margin:0"></p></div><div style="text-align:right"><small style="color:#5e6672" data-k="fixDone"></small><br><b class="fc"></b></div></div><div class="fixrows"></div></div></section>
          <section class="rm-scene" data-s="8"><h2 class="rm-h" data-k="monH"></h2><p class="rm-sub" data-k="monSub"></p>
            <div class="rm-widget"><div class="wh"><span class="grip"><i></i><i></i><i></i></span><b data-k="monT"></b><small data-k="monPin"></small></div><div class="wrows"></div></div></section>
        </main></div>
      <div class="rm-end"><div><div class="logo">${LOGO}</div><h2>Roomy</h2><p data-k="endP"></p><span class="gain"></span></div></div>
      <div class="rm-cap"></div></div>
      <div class="rm-ctrl"><button class="pp" aria-label="Play/Pause"></button><div class="rm-prog"><i></i></div></div>`;
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => [...el.querySelectorAll(s)];
    const stage = $('.rm-stage');
    const tm = $('.rm-tm');
    BOXES.forEach(([x, y, w, h, c]) => { const b = document.createElement('div'); b.className = 'rm-box'; Object.assign(b.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', background: c }); b.innerHTML = '<b></b><span></span>'; tm.appendChild(b); });
    const rows = $('.rows');
    CLEAN.forEach(() => { const r = document.createElement('div'); r.className = 'rm-row'; r.innerHTML = `<span class="rm-check">${CHECK}</span><div><span class="n"></span><small></small></div><span class="s"></span>`; rows.appendChild(r); });

    const chg = $('.rm-chg');
    CHG.forEach(() => { const r = document.createElement('div'); r.className = 'rm-crow'; r.innerHTML = '<div><b></b><small></small></div><div class="trk"><i class="b0"></i><i class="b1"></i></div><span class="rm-chip"></span>'; chg.appendChild(r); });
    const fixr = $('.fixrows');
    for (let i = 0; i < 3; i++) { const r = document.createElement('div'); r.className = 'rm-fix'; r.innerHTML = `<span class="rm-check">${CHECK}</span><div><span class="n"></span><small></small></div><span class="s"></span>`; fixr.appendChild(r); }
    const wrows = $('.wrows');
    MON.forEach((m) => { const r = document.createElement('div'); r.className = 'wr'; r.innerHTML = `<span class="l"></span><b class="v"></b><svg viewBox="0 0 100 28" preserveAspectRatio="none"><path class="fa" fill="${m.c}" fill-opacity=".14"/><path class="ln" fill="none" stroke="${m.c}" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`; wrows.appendChild(r); });

    function setLang(l) {
      lang = T[l] ? l : 'th';
      const L = T[lang];
      $('.rm-navs').innerHTML = L.nav.map((n, i) => `<div class="rm-nav" data-i="${i}"><i></i>${n}</div>`).join('');
      $$('[data-k]').forEach((e) => { e.textContent = L[e.dataset.k]; });
      $$('.rm-box').forEach((b, i) => { b.querySelector('b').textContent = L.boxes[i]; b.querySelector('span').textContent = BOXES[i][5] + ' GB'; });
      $('.rm-apps').innerHTML = L.apps.map(([n, gb]) => `<div class="rm-app"><span>${n}</span><b>${gb.toFixed(1)} GB</b><i style="width:${(gb / 2.9) * 100}%"></i></div>`).join('');
      $$('.rm-row').forEach((r, i) => { r.querySelector('.n').textContent = L.rows[i][0]; r.querySelector('small').textContent = L.rows[i][1]; r.querySelector('.s').textContent = CLEAN[i] + ' GB'; });
      $$('.rm-crow').forEach((r, i) => {
        r.querySelector('b').textContent = L.chgRows[i][0]; r.querySelector('small').textContent = L.chgRows[i][1];
        const d = CHG[i][1] - CHG[i][0]; const c = r.querySelector('.rm-chip');
        c.textContent = (d > 0 ? '+' : '\u2013') + Math.abs(d).toFixed(1) + ' GB'; c.classList.add(d > 0 ? 'up' : 'down');
        r.querySelector('.b1').style.background = d > 0 ? '#1a8f5c' : '#cf3f35';
      });
      $$('.rm-fix').forEach((r, i) => { r.querySelector('.n').textContent = L.fixRows[i][0]; r.querySelector('small').textContent = L.fixRows[i][1]; });
      $$('.wr .l').forEach((e, i) => { e.textContent = L.mon[i]; });
      render(cur);
    }

    function show(i, t, win, fadeIn = 0.45, fadeOut = 0.35) {
      const [a, b] = win || S[i];
      const o = Math.min(seg(t, a, a + fadeIn), 1 - seg(t, b - fadeOut, b));
      const sc = $(`.rm-scene[data-s="${i}"]`);
      if (!sc) return o;
      sc.style.opacity = o;
      sc.style.transform = `translateY(${(1 - ease(seg(t, a, a + 0.6))) * 18}px)`;
      return o;
    }

    let cur = 0;
    function render(tt) {
      cur = tt = clamp(tt, 0, DURATION);
      const t = legacy(tt);   // time inside the original scenes
      const L = T[lang];
      // window + nav highlight
      const navOn = tt < 6.2 ? 0 : tt < 9.6 ? 1 : tt < 13 ? 2 : tt < 16.6 ? 3 : tt < 19.8 ? 4 : tt < 22.5 ? 5 : tt < 23.8 ? 6 : tt < 27.2 ? 7 : 8;
      $$('.rm-nav').forEach((n, i) => n.classList.toggle('on', i === navOn));
      const winOut = ease(seg(tt, 30.4, 31.2));
      $('.rm-win').style.opacity = 1 - winOut;
      $('.rm-win').style.transform = `scale(${1 - winOut * 0.06})`;
      // S1 drive filling up
      show(0, t);
      const fillP = ease(seg(t, 0.3, 2.6));
      const pct = Math.round(fillP * 97);
      $('.pct').textContent = pct + '%';
      const C = 2 * Math.PI * 52;
      const fg = $('.fg'); fg.setAttribute('stroke-dasharray', `${C * pct / 100} ${C}`); fg.setAttribute('stroke', pct > 90 ? '#cf3f35' : pct > 75 ? '#b87410' : '#0e7c66');
      $('.freeTxt').textContent = fill(L.free, Math.round(476 * (1 - pct / 100)));
      $('.rm-warn').style.opacity = seg(t, 2.6, 3);
      // S2 scan
      show(1, t);
      const sp = ease(seg(t, 4.3, 7.6));
      $('.sf').textContent = nf(1523411 * sp, lang);
      $('.ss').textContent = (461 * sp).toFixed(0) + ' GB';
      $('.st').textContent = Math.round(sp * 96) + 's';
      $('.sb').style.width = (sp * 100) + '%';
      const paths = ['C:\\Users\\you\\AppData\\Local\\NVIDIA\\DXCache', 'C:\\Program Files\\Steam\\steamapps\\common', 'C:\\Users\\you\\Videos\\Projects', 'C:\\ProgramData\\Docker\\wsl', 'C:\\Windows\\SoftwareDistribution\\Download'];
      $('.sp').textContent = paths[Math.min(paths.length - 1, Math.floor(sp * paths.length))];
      // S3 treemap
      show(2, t);
      $$('.rm-box').forEach((b, i) => {
        const p = back(seg(t, 8.3 + i * 0.12, 8.9 + i * 0.12));
        b.style.transform = `scale(${clamp(p, 0, 1.2)})`;
        b.style.opacity = clamp(seg(t, 8.3 + i * 0.12, 8.6 + i * 0.12));
        const hot = (i === 0 || i === 2) && t > 10.2;
        b.classList.toggle('hot', hot);
        b.style.filter = t > 10.2 && !(i === 0 || i === 2) ? 'saturate(.4) brightness(.85)' : '';
      });
      // S4 cleanup
      show(3, t);
      let freed = 0;
      $$('.rm-row').forEach((r, i) => {
        const at = 12.9 + i * 0.6;
        const on = t >= at;
        r.querySelector('.rm-check').classList.toggle('on', on);
        r.querySelector('.rm-check').style.transform = `scale(${on ? clamp(back(seg(t, at, at + 0.3)), 0, 1.25) : 1})`;
        freed += CLEAN[i] * ease(seg(t, at, at + 0.9));
        r.style.opacity = clamp(seg(t, 12.2 + i * 0.1, 12.6 + i * 0.1));
      });
      $('.ct').textContent = '+' + freed.toFixed(1) + ' GB';
      // S5 move folder C: -> D:
      show(4, t);
      const mp = ease(seg(t, 17.3, 18.6));
      const fx = 20 + mp * 440, fy = 90;
      Object.assign($('.mf').style, { left: fx + 'px', top: fy + 'px' });
      const lp = seg(t, 18.6, 19.2);
      Object.assign($('.rm-link').style, { left: '150px', top: '190px', width: (lp * 440) + 'px', opacity: lp > 0 ? 1 : 0 });
      Object.assign($('.rm-junction').style, { left: '20px', top: '210px', opacity: seg(t, 18.9, 19.3) });
      // S6 memory: 92% in use, "Free up memory" pressed, drops to 61%, then "Ready to play"
      show(5, t);
      const press = seg(t, 21.6, 21.9);
      const mp2 = ease(seg(t, 21.9, 23.1));
      const mpc = Math.round(92 - mp2 * 31);
      const mfg = $('.mfg'); mfg.setAttribute('stroke-dasharray', `${C * mpc / 100} ${C}`); mfg.setAttribute('stroke', mpc > 85 ? '#cf3f35' : mpc > 75 ? '#b87410' : '#0e7c66');
      $('.mpct').textContent = mpc + '%';
      $('.mused').textContent = (16 * mpc / 100).toFixed(1) + ' / 16 GB';
      $('.mbtn').style.transform = `scale(${1 - Math.sin(press * Math.PI) * 0.08})`;
      $('.mbtn').classList.toggle('done', t > 23.1);
      $$('.rm-app').forEach((a, i) => { a.style.opacity = clamp(seg(t, 20.5 + i * 0.15, 20.9 + i * 0.15)); a.querySelector('i').style.transform = `scaleX(${1 - mp2 * [0.45, 0.35, 0.3][i]})`; });
      const rd = seg(t, 23.4, 23.8); $('.rm-ready').style.opacity = rd; $('.rm-ready').style.transform = `scale(${clamp(back(rd), 0, 1.2)})`;
      // S7 end card
      // new scenes (real time)
      {
        const [ca] = NW[6];
        show(6, tt, NW[6]);
        $$('.rm-crow').forEach((r, i) => {
          const rs = ca + 0.55 + i * 0.35, [o, n] = CHG[i], base = Math.min(o, n), d = Math.abs(n - o);
          r.style.opacity = seg(tt, rs, rs + 0.35);
          const g1 = ease(seg(tt, rs + 0.1, rs + 0.7)), g2 = ease(seg(tt, rs + 0.75, rs + 1.25));
          r.querySelector('.b0').style.width = (base * CHG_PX * g1) + 'px';
          Object.assign(r.querySelector('.b1').style, { left: (base * CHG_PX * g1) + 'px', width: (d * CHG_PX * g2) + 'px' });
          const cp = seg(tt, rs + 1.1, rs + 1.4), c = r.querySelector('.rm-chip');
          c.style.opacity = cp; c.style.transform = `scale(${clamp(back(cp), 0, 1.25)})`;
        });
        const np = seg(tt, ca + 2.5, ca + 2.8);
        $('.rm-net').style.opacity = np; $('.rm-net .rm-chip').style.transform = `scale(${clamp(back(np), 0, 1.25)})`;
        $('.rm-legend').style.opacity = seg(tt, ca + 0.3, ca + 0.7);

        const [fa] = NW[7];
        show(7, tt, NW[7]);
        let nd = 0;
        $$('.rm-fix').forEach((r, i) => {
          const st = fa + 0.9 + i * 0.7, dn = st + 0.5, on = tt >= dn, chk = r.querySelector('.rm-check'), s = r.querySelector('.s');
          if (on) nd++;
          r.style.opacity = clamp(seg(tt, fa + 0.5 + i * 0.1, fa + 0.9 + i * 0.1));
          chk.classList.toggle('on', on); chk.classList.toggle('wk', !on && tt >= st);
          chk.style.transform = `scale(${on ? clamp(back(seg(tt, dn, dn + 0.3)), 0, 1.25) : 1})`;
          s.textContent = on ? L.fixOk : tt >= st ? L.fixing : ''; s.className = 's ' + (on ? 'ok' : 'wk');
        });
        $('.fc').textContent = nd + ' / 3';

        const [ma] = NW[8];
        show(8, tt, NW[8]);
        const wp = seg(tt, ma + 0.35, ma + 0.95), wd = $('.rm-widget');
        wd.style.opacity = clamp(wp * 2); wd.style.transform = `translateY(${Math.sin(tt * 1.4) * 3}px) scale(${clamp(back(wp), 0, 1.1)})`;
        const tau = Math.max(0, tt - ma);
        $$('.wr').forEach((r, i) => {
          const m = MON[i], N = 32, pts = [];
          for (let k = 0; k < N; k++) { const g = clamp(m.g(tau * 1.6 + (k - N + 1) * 0.3), 0.03, 0.98); pts.push([k / (N - 1) * 100, 26 - g * 24]); }
          const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
          r.querySelector('.ln').setAttribute('d', line); r.querySelector('.fa').setAttribute('d', line + 'L100 28L0 28Z');
          r.querySelector('.v').textContent = m.v(clamp(m.g(tau * 1.6), 0.03, 0.98));
          r.style.opacity = seg(tt, ma + 0.8 + i * 0.15, ma + 1.2 + i * 0.15);
        });
      }
      const eo = seg(tt, 31, 31.6);
      const end = $('.rm-end'); end.style.opacity = eo; end.style.transform = `translateY(${(1 - ease(eo)) * 20}px)`;
      const gain = (14.2 + 3.9 + 4.1 + 1.4 + 9.5) * ease(seg(tt, 31.4, 32.6));
      $('.gain').textContent = fill(L.gain, gain.toFixed(1));
      $('.gain').style.opacity = seg(tt, 31.4, 31.8);
      // caption
      const si = TL.findIndex(([, a, b]) => tt >= a && tt < b);
      const cap = $('.rm-cap');
      const [cid, a, b] = si < 0 ? [9, 30.6, 31] : TL[si];
      cap.textContent = L.cap[cid] || '';
      cap.style.opacity = Math.min(seg(t, a + 0.2, a + 0.6), 1 - seg(t, b - 0.4, b));
      // progress bar
      $('.rm-prog i').style.width = (tt / DURATION * 100) + '%';
    }

    // scale the 1280×720 stage to the element width
    const fit = () => { stage.style.transform = `scale(${el.clientWidth / 1280})`; };
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fit).observe(el);
    fit();

    // playback
    let playing = false, t0 = 0, raf = 0;
    const PLAY = '<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>', PAUSE = '<svg viewBox="0 0 16 16"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>';
    const loop = (now) => { if (!playing) return; let t = (now - t0) / 1000; if (t >= DURATION) { t0 = now; t = 0; } render(t); raf = requestAnimationFrame(loop); };
    function play() { if (playing) return; playing = true; el.classList.remove('paused'); $('.pp').innerHTML = PAUSE; t0 = performance.now() - cur * 1000; raf = requestAnimationFrame(loop); }
    function pause() { playing = false; cancelAnimationFrame(raf); el.classList.add('paused'); $('.pp').innerHTML = PLAY; }
    $('.pp').onclick = () => (playing ? pause() : play());
    $('.rm-prog').onclick = (e) => { const r = e.currentTarget.getBoundingClientRect(); cur = clamp((e.clientX - r.left) / r.width) * DURATION; t0 = performance.now() - cur * 1000; render(cur); };
    $('.pp').innerHTML = PLAY;

    setLang(lang);
    const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (opts.record) render(0);
    else if (reduced) { render(STILL); pause(); }               // still image of the end result
    else if (opts.autoplay !== false) play(); else { render(0); pause(); }
    // pause when scrolled out of view (saves battery)
    if (!opts.record && typeof IntersectionObserver !== 'undefined') new IntersectionObserver(([e]) => { if (!e.isIntersecting && playing) { pause(); el.dataset.auto = '1'; } else if (e.isIntersecting && el.dataset.auto) { delete el.dataset.auto; play(); } }, { threshold: 0.2 }).observe(el);
    return { render, play, pause, setLang, DURATION, STILL };
  }
  root.RoomyMotion = { mount, DURATION, STILL };
})(typeof window !== 'undefined' ? window : this);
