/* ============================================================
   استوديو المونتاج — Montage Studio
   Runs entirely in the browser. No network, no uploads, no storage.
   ============================================================ */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* ---------------- i18n ---------------- */
const I18N = {
  ar: {
    brand: 'استوديو المونتاج',
    tagline: 'تخطيط التعديل — على جهازك',
    privacyPill: 'لا يُرفع أي ملف',
    newProject: 'مشروع جديد',
    heroEyebrow: 'بدون رفع · بدون حساب · يعمل داخل المتصفح',
    heroTitle: 'خطّط مونتاجك ثانية بثانية',
    heroLead: 'حمّل مقطعك، شوفه على خط زمني بصور مصغّرة، حدّد من وين وين، وأضف تعديلاتك: قص، سرعة، تكبير، نص، كتم، موسيقى. بآخر شي تطلع خطة تعديل مرتّبة تنعطى للمحرّك.',
    dropTitle: 'اسحب الفيديو هنا',
    dropHint: 'MP4 · MOV · WebM — الملف يبقى على جهازك، ما ينرفع لأي مكان',
    pickFile: 'اختر فيديو من جهازك',
    trySample: 'جرّب مقطع تجريبي',
    f1t: 'خصوصية كاملة',
    f1d: 'الفيديو يُقرأ من جهازك فقط. الصفحة ممنوعة من أي اتصال خارجي.',
    f2t: 'خط زمني حقيقي',
    f2d: 'صور مصغّرة من مقطعك، مؤشّر تسحبه، وتحديد بداية ونهاية.',
    f3t: 'خطة تعديل جاهزة',
    f3d: 'قائمة عربية بأوقات القص، وملف JSON ينفّذه ffmpeg بعدها.',
    heroNote: 'هذه الصفحة تخطّط التعديل فقط. الفيديو النهائي يُنتج بعدها بأمر واحد على جهازك.',
    footNote: 'استوديو المونتاج — أداة تعمل بالكامل داخل متصفحك. لا حساب، ولا رفع، ولا تتبّع.',
    readingVideo: 'جاري قراءة الفيديو…',
    preview: 'المعاينة',
    kPlay: 'تشغيل',
    kSeek: 'ثانية',
    kRange: 'بداية/نهاية',
    timeline: 'الخط الزمني',
    tlHint: 'اسحب على الشريط لتحديد مقطع',
    clearSel: 'إلغاء التحديد',
    previewEdits: 'معاينة التعديلات',
    project: 'المشروع',
    localFile: 'ملف محلي — لا يُرفع',
    duration: 'المدة',
    resolution: 'الدقة',
    size: 'الحجم',
    editsCount: 'التعديلات',
    edits: 'التعديلات',
    noEdits: 'ماكو تعديلات بعد.',
    noEditsHint: 'حدّد مقطعًا من الخط الزمني، اختار نوع التعديل، واضغط «أضف التعديل».',
    addEdit: 'إضافة تعديل',
    add: 'أضف التعديل',
    cut: 'قص',
    speed: 'سرعة',
    zoom: 'تكبير',
    text: 'نص',
    mute: 'كتم',
    music: 'موسيقى',
    needSel: 'حدّد مقطعًا على الخط الزمني أولًا.',
    readyToAdd: 'جاهز — اضغط «أضف التعديل».',
    exportTitle: 'خطة التعديل',
    exportLead: 'نفس التعديلات بصيغة مقروءة وملف JSON ينفّذه ffmpeg.',
    downloadJson: 'تنزيل JSON',
    downloadTxt: 'تنزيل القائمة',
    copyPlan: 'نسخ',
    honest: 'الصفحة تخطّط التعديل فقط. الفيديو النهائي يُنتج بعدها بأمر ffmpeg — ما ينقصّ هنا ولا ينحفظ أي نسخة من فيديوك.',
    planEmpty: 'أضف تعديلًا واحدًا على الأقل لتطلع الخطة.',
    planHead: 'خطة تعديل',
    planSource: 'المصدر',
    planDuration: 'المدة',
    planNone: 'لا توجد تعديلات.',
    selLabel: 'التحديد',
    noSelection: 'لم تحدّد مقطعًا',
    cutNote: 'يحذف المقطع المحدّد من الفيديو النهائي.',
    speedNote: 'يغيّر سرعة المقطع المحدّد.',
    zoomNote: 'يقرّب الصورة داخل المقطع المحدّد.',
    textNote: 'يكتب نصًا فوق الصورة داخل المقطع المحدّد.',
    muteNote: 'يسكّت صوت المقطع المحدّد.',
    musicNote: 'يضيف موسيقى تحت المقطع المحدّد.',
    speedFactor: 'السرعة',
    zoomFactor: 'نسبة التكبير',
    textValue: 'النص',
    textPlaceholder: 'اكتب النص اللي يظهر على الشاشة',
    position: 'المكان',
    posTop: 'أعلى',
    posCenter: 'وسط',
    posBottom: 'أسفل',
    fontSize: 'الحجم',
    sizeS: 'صغير',
    sizeM: 'وسط',
    sizeL: 'كبير',
    trackName: 'اسم الملف الموسيقي',
    trackPlaceholder: 'مثال: track-01.mp3',
    level: 'مستوى الموسيقى',
    added: 'انضاف التعديل.',
    removed: 'انحذف التعديل.',
    copied: 'اننسخت الخطة.',
    downloaded: 'نزل الملف.',
    noEditsToExport: 'ماكو تعديلات للتصدير.',
    notVideo: 'هذا الملف مو فيديو.',
    loadFailed: 'ما قدرت أقرأ هذا الفيديو.',
    sampleName: 'مقطع تجريبي',
    sampleLoaded: 'تحمّل المقطع التجريبي.',
    fileLoaded: 'تحمّل الفيديو.',
    newProjectConfirm: 'تريد تبدأ مشروع جديد؟ التعديلات الحالية تنمسح.',
    seconds: 'ثانية',
    defaultTrack: 'موسيقى خلفية',
    editsHeader: 'تعديلات',
    at: 'عند',
    range: 'من',
    to: 'إلى',
    remove: 'حذف',
    planFootnote: 'التنفيذ النهائي: ffmpeg — الفيديو الأصلي ما انلمس.'
  },
  en: {
    brand: 'Montage Studio',
    tagline: 'Edit planning — on your device',
    privacyPill: 'Nothing is uploaded',
    newProject: 'New project',
    heroEyebrow: 'No upload · No account · Runs in your browser',
    heroTitle: 'Plan your edit, second by second',
    heroLead: 'Load your clip, see it on a thumbnail timeline, pick a range and stack edits: cut, speed, zoom, on-screen text, mute, music. Then export a clean edit plan the renderer can run.',
    dropTitle: 'Drop your video here',
    dropHint: 'MP4 · MOV · WebM — the file stays on your device, nothing is uploaded',
    pickFile: 'Choose a video',
    trySample: 'Try a sample clip',
    f1t: 'Fully private',
    f1d: 'The video is read from your device only. The page is blocked from any external connection.',
    f2t: 'A real timeline',
    f2d: 'Thumbnails from your own clip, a draggable playhead, and a start/end range.',
    f3t: 'A ready edit plan',
    f3d: 'A readable cut list with timecodes, plus JSON that ffmpeg can run.',
    heroNote: 'This page plans the edit only. The final video is produced afterwards in one command on your device.',
    footNote: 'Montage Studio — a tool that runs entirely in your browser. No account, no upload, no tracking.',
    readingVideo: 'Reading the video…',
    preview: 'Preview',
    kPlay: 'play',
    kSeek: 'second',
    kRange: 'in/out',
    timeline: 'Timeline',
    tlHint: 'Drag on the strip to select a range',
    clearSel: 'Clear selection',
    previewEdits: 'Preview edits',
    project: 'Project',
    localFile: 'Local file — not uploaded',
    duration: 'Duration',
    resolution: 'Resolution',
    size: 'Size',
    editsCount: 'Edits',
    edits: 'Edits',
    noEdits: 'No edits yet.',
    noEditsHint: 'Select a range on the timeline, pick an edit type, then press “Add edit”.',
    addEdit: 'Add an edit',
    add: 'Add edit',
    cut: 'Cut',
    speed: 'Speed',
    zoom: 'Zoom',
    text: 'Text',
    mute: 'Mute',
    music: 'Music',
    needSel: 'Select a range on the timeline first.',
    readyToAdd: 'Ready — press “Add edit”.',
    exportTitle: 'Edit plan',
    exportLead: 'The same edits as a readable list and as JSON that ffmpeg can run.',
    downloadJson: 'Download JSON',
    downloadTxt: 'Download list',
    copyPlan: 'Copy',
    honest: 'This page plans the edit only. The final video is produced afterwards with ffmpeg — nothing is cut here and no copy of your video is kept.',
    planEmpty: 'Add at least one edit to build the plan.',
    planHead: 'Edit plan',
    planSource: 'Source',
    planDuration: 'Duration',
    planNone: 'No edits.',
    selLabel: 'Selection',
    noSelection: 'No range selected',
    cutNote: 'Removes the selected range from the final video.',
    speedNote: 'Changes the speed of the selected range.',
    zoomNote: 'Pushes in on the selected range.',
    textNote: 'Puts text over the selected range.',
    muteNote: 'Silences the selected range.',
    musicNote: 'Adds music under the selected range.',
    speedFactor: 'Speed',
    zoomFactor: 'Zoom',
    textValue: 'Text',
    textPlaceholder: 'Type the on-screen text',
    position: 'Position',
    posTop: 'Top',
    posCenter: 'Center',
    posBottom: 'Bottom',
    fontSize: 'Size',
    sizeS: 'Small',
    sizeM: 'Medium',
    sizeL: 'Large',
    trackName: 'Music file name',
    trackPlaceholder: 'e.g. track-01.mp3',
    level: 'Music level',
    added: 'Edit added.',
    removed: 'Edit removed.',
    copied: 'Plan copied.',
    downloaded: 'File downloaded.',
    noEditsToExport: 'There are no edits to export.',
    notVideo: 'That file is not a video.',
    loadFailed: 'Could not read that video.',
    sampleName: 'Sample clip',
    sampleLoaded: 'Sample clip loaded.',
    fileLoaded: 'Video loaded.',
    newProjectConfirm: 'Start a new project? Current edits will be cleared.',
    seconds: 's',
    defaultTrack: 'Background music',
    editsHeader: 'Edits',
    at: 'at',
    range: 'from',
    to: 'to',
    remove: 'Remove',
    planFootnote: 'Final render: ffmpeg — the original file is never touched.'
  }
};
const t = k => (I18N[state.lang] && I18N[state.lang][k]) || I18N.ar[k] || k;

/* ---------------- state ---------------- */
const state = {
  lang: 'ar',
  url: null, name: '', size: 0, isSample: false,
  duration: 0, w: 0, h: 0,
  sel: { start: 0, end: 0, active: false },
  edits: [],
  type: 'cut',
  params: { speed: 1.5, zoom: 130, text: '', pos: 'center', tsize: 'm', track: '', level: '-18 dB' },
  previewEdits: true,
  playing: false
};

const video = $('#video');
const tlBody = $('#tlBody');

/* ---------------- helpers ---------------- */
const pad = (n, l = 2) => String(n).padStart(l, '0');

function fmt(sec, withMs = false) {
  sec = Math.max(0, Number(sec) || 0);
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const frac = sec - Math.floor(sec);
  return withMs
    ? `${pad(m)}:${pad(s)}.${pad(Math.floor(frac * 1000), 3)}`
    : `${pad(m)}:${pad(s)}.${Math.floor(frac * 10)}`;
}

function bytes(n) {
  if (!n) return '—';
  const u = ['B', 'KB', 'MB', 'GB'];
  let i = 0, v = n;
  while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
  return `${v >= 10 || i === 0 ? Math.round(v) : v.toFixed(1)} ${u[i]}`;
}

let toastTimer = null;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function typeLabel(kind, lang) {
  const map = {
    cut: ['قص', 'Cut'], speed: ['سرعة', 'Speed'], zoom: ['تكبير', 'Zoom'],
    text: ['نص', 'Text'], mute: ['كتم', 'Mute'], music: ['موسيقى', 'Music']
  };
  return (map[kind] || ['', ''])[lang === 'en' ? 1 : 0];
}
const TYPE_COLORS = { cut: 'var(--rose)', speed: 'var(--gold)', zoom: 'var(--violet)', text: 'var(--mint)', mute: 'var(--slate)', music: 'var(--amber)' };

/* ---------------- language ---------------- */
function applyLang() {
  const en = state.lang === 'en';
  document.documentElement.lang = en ? 'en' : 'ar';
  document.documentElement.dir = en ? 'ltr' : 'rtl';
  document.body.dir = en ? 'ltr' : 'rtl';
  $('#langLabel').textContent = en ? 'ع' : 'EN';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  if (state.isSample && state.duration) {
    state.name = `${t('sampleName')} · sample.mp4`;
    $('#projName').textContent = state.name;
    renderPlan();
  }
  renderParams();
  renderEdits();
  renderPlan();
  renderSel();
}

/* ---------------- video loading ---------------- */
async function loadSource(url, name, size, isSample) {
  if (state.url && state.url.startsWith('blob:')) URL.revokeObjectURL(state.url);
  state.url = url; state.name = name; state.size = size; state.isSample = !!isSample;
  state.edits = []; state.sel = { start: 0, end: 0, active: false };
  $('#landing').hidden = true;
  $('#editor').hidden = false;
  $('#newProjectBtn').hidden = false;
  $('#stageLoading').hidden = false;
  $('#projName').textContent = name;
  $('#statSize').textContent = bytes(size);
  video.src = url;
  video.load();
}

video.addEventListener('loadedmetadata', () => {
  state.duration = video.duration || 0;
  state.w = video.videoWidth || 0;
  state.h = video.videoHeight || 0;
  $('#statDur').textContent = fmt(state.duration, true);
  $('#statRes').textContent = `${state.w}×${state.h}`;
  $('#durTime').textContent = fmt(state.duration);
  $('#stageMeta').textContent = `${state.w}×${state.h} · ${fmt(state.duration)}`;
  $('#stageLoading').hidden = true;
  layoutStage();
  tickRuler();
  drawPlayhead();
  renderSel();
  renderEdits();
  renderPlan();
  buildThumbs();
});

video.addEventListener('error', () => {
  $('#stageLoading').hidden = true;
  toast(t('loadFailed'));
});

function layoutStage() {
  const frame = $('#stageFrame');
  if (!state.w || !state.h) return;
  const stage = $('#stage');
  const availW = Math.max(160, stage.clientWidth - 8);
  const availH = Math.min(window.innerHeight * (window.innerWidth < 720 ? 0.42 : 0.47), 560);
  const ar = state.w / state.h;
  let h = availH, w = h * ar;
  if (w > availW) { w = availW; h = w / ar; }
  frame.style.width = `${Math.round(w)}px`;
  frame.style.height = `${Math.round(h)}px`;
}

window.addEventListener('resize', () => {
  if (!state.duration) return;
  layoutStage();
  drawPlayhead();
  renderSel();
});

/* ---------------- thumbnails ---------------- */
function seekTo(el, time) {
  return new Promise(resolve => {
    let done = false;
    const finish = ok => {
      if (done) return;
      done = true;
      el.removeEventListener('seeked', onSeek);
      resolve(ok);
    };
    const onSeek = () => finish(true);
    el.addEventListener('seeked', onSeek);
    setTimeout(() => finish(false), 4000);
    try { el.currentTime = Math.min(Math.max(0, time), (el.duration || time) - 0.02); }
    catch (e) { finish(false); }
  });
}

async function buildThumbs() {
  const wrap = $('#thumbs');
  wrap.innerHTML = '';
  wrap.classList.add('loading');
  const width = wrap.clientWidth || 600;
  const count = Math.max(8, Math.min(26, Math.round(width / 58)));
  const cells = [];
  for (let i = 0; i < count; i++) {
    const d = document.createElement('div');
    d.className = 'thumb';
    wrap.appendChild(d);
    cells.push(d);
  }
  const probe = document.createElement('video');
  probe.src = state.url;
  probe.muted = true;
  probe.playsInline = true;
  probe.preload = 'auto';
  const ready = await new Promise(res => {
    probe.addEventListener('loadeddata', () => res(true), { once: true });
    probe.addEventListener('error', () => res(false), { once: true });
    setTimeout(() => res(false), 6000);
  });
  if (!ready) { wrap.classList.remove('loading'); return; }
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const cellW = Math.max(24, Math.round(width / count));
  const cellH = Math.max(24, Math.round(wrap.clientHeight || 68));
  const tw = Math.round(cellW * dpr);
  const th = Math.round(cellH * dpr);
  const tileAR = cellW / cellH;
  const srcAR = (state.w && state.h) ? state.w / state.h : 9 / 16;
  let sw, sh, sx, sy;
  if (srcAR > tileAR) { sh = state.h || 1; sw = sh * tileAR; sx = ((state.w || 1) - sw) / 2; sy = 0; }
  else { sw = state.w || 1; sh = sw / tileAR; sx = 0; sy = ((state.h || 1) - sh) / 2; }
  const scratch = document.createElement('canvas');
  scratch.width = tw; scratch.height = th;
  const ctx = scratch.getContext('2d');
  for (let i = 0; i < count; i++) {
    const time = state.duration * ((i + 0.5) / count);
    const ok = await seekTo(probe, time);
    if (!ok) break;
    try {
      ctx.drawImage(probe, sx, sy, sw, sh, 0, 0, tw, th);
      const c = document.createElement('canvas');
      c.width = tw; c.height = th;
      c.getContext('2d').drawImage(scratch, 0, 0);
      cells[i].appendChild(c);
    } catch (e) { /* keep placeholder */ }
  }
  wrap.classList.remove('loading');
}

/* ---------------- timeline ---------------- */
function timeToPct(sec) {
  return state.duration ? Math.min(100, Math.max(0, (sec / state.duration) * 100)) : 0;
}
function xToTime(clientX) {
  const r = tlBody.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (clientX - r.left) / Math.max(1, r.width)));
  return p * state.duration;
}

function niceStep(dur) {
  const target = dur / 7;
  const steps = [0.5, 1, 2, 3, 5, 10, 15, 20, 30, 60, 120, 300, 600];
  for (const s of steps) if (s >= target) return s;
  return 600;
}

function tickRuler() {
  const ruler = $('#ruler');
  ruler.innerHTML = '';
  if (!state.duration) return;
  const step = niceStep(state.duration);
  for (let time = 0; time <= state.duration + 0.001; time += step) {
    const pct = timeToPct(time);
    const tick = document.createElement('div');
    tick.className = 'tick major';
    tick.style.left = `${pct}%`;
    if (pct < 93) {
      const label = document.createElement('span');
      label.textContent = fmt(time);
      tick.appendChild(label);
    }
    ruler.appendChild(tick);
    if (time + step > state.duration) break;
  }
}

function drawPlayhead() {
  const ph = $('#playhead');
  ph.style.left = `${timeToPct(video.currentTime || 0)}%`;
  $('#curTime').textContent = fmt(video.currentTime || 0);
}

function renderSel() {
  const band = $('#selBand');
  const { start, end, active } = state.sel;
  if (active && state.duration) {
    band.hidden = false;
    band.style.left = `${timeToPct(start)}%`;
    band.style.width = `${Math.max(0.4, timeToPct(end) - timeToPct(start))}%`;
  } else {
    band.hidden = true;
  }
  const readout = $('#selReadout');
  const chip = $('#selChip');
  if (active) {
    const txt = `${fmt(start)} → ${fmt(end)}`;
    readout.textContent = txt;
    readout.classList.remove('idle');
    chip.textContent = txt;
    chip.classList.remove('idle');
  } else {
    readout.textContent = t('noSelection');
    readout.classList.add('idle');
    chip.textContent = '—';
    chip.classList.add('idle');
  }
  updateAddState();
}

function updateAddState() {
  const ok = state.sel.active && (state.sel.end - state.sel.start) >= 0.1;
  const btn = $('#addBtn');
  btn.disabled = !ok;
  const hint = $('#addHint');
  hint.textContent = ok ? t('readyToAdd') : t('needSel');
  hint.classList.toggle('warn', !ok);
}

function seek(time) {
  if (!state.duration) return;
  video.currentTime = Math.min(Math.max(0, time), Math.max(0, state.duration - 0.03));
  drawPlayhead();
}

/* pointer interactions */
let drag = null;
tlBody.addEventListener('pointerdown', e => {
  if (!state.duration) return;
  const roleEl = e.target.closest('[data-role]');
  const role = roleEl ? roleEl.dataset.role : null;
  const time = xToTime(e.clientX);
  if (role === 'sel-start' || role === 'sel-end') {
    drag = { mode: role };
  } else if (role === 'sel-band') {
    drag = { mode: 'move', offset: time - state.sel.start };
  } else if (role === 'sel-lane') {
    drag = { mode: 'new', anchor: time };
    state.sel = { start: time, end: time, active: false };
    renderSel();
  } else {
    drag = { mode: 'scrub' };
    if (!video.paused) video.pause();
    seek(time);
  }
  try { tlBody.setPointerCapture(e.pointerId); } catch (err) {}
  e.preventDefault();
});

tlBody.addEventListener('pointermove', e => {
  if (!drag) return;
  const time = xToTime(e.clientX);
  if (drag.mode === 'scrub') {
    seek(time);
  } else if (drag.mode === 'new') {
    state.sel.start = Math.min(drag.anchor, time);
    state.sel.end = Math.max(drag.anchor, time);
    state.sel.active = (state.sel.end - state.sel.start) >= 0.08;
    renderSel();
  } else if (drag.mode === 'move') {
    const len = state.sel.end - state.sel.start;
    let s = time - drag.offset;
    s = Math.max(0, Math.min(state.duration - len, s));
    state.sel.start = s;
    state.sel.end = s + len;
    state.sel.active = true;
    renderSel();
  } else if (drag.mode === 'sel-start') {
    state.sel.start = Math.max(0, Math.min(time, state.sel.end - 0.08));
    state.sel.active = true;
    renderSel();
  } else if (drag.mode === 'sel-end') {
    state.sel.end = Math.min(state.duration, Math.max(time, state.sel.start + 0.08));
    state.sel.active = true;
    renderSel();
  }
});

const endDrag = () => { if (drag) { drag = null; renderSel(); } };
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);

/* ---------------- preview engine ---------------- */
function activeAt(time) {
  return state.edits.filter(e => time >= e.start && time < e.end);
}
function lastOf(list, type) {
  for (let i = list.length - 1; i >= 0; i--) if (list[i].type === type) return list[i];
  return null;
}
function badgeText(e) {
  if (e.type === 'zoom') return `${t('zoom')} ${Math.round((e.params.scale || 1) * 100)}%`;
  if (e.type === 'speed') return `${t('speed')} ${e.params.factor}×`;
  if (e.type === 'music') return t('music');
  return t(e.type);
}

let lastActiveKey = null;
let lastGlow = 0;
const glowCanvas = document.createElement('canvas');
glowCanvas.width = 1; glowCanvas.height = 1;
const glowCtx = glowCanvas.getContext('2d', { willReadFrequently: true });

function loop() {
  requestAnimationFrame(loop);
  if (!state.duration) return;
  const time = video.currentTime;
  if (state.playing && state.previewEdits) {
    const cut = state.edits.find(e => e.type === 'cut' && time >= e.start && time < e.end - 0.06);
    if (cut) video.currentTime = Math.min(cut.end, Math.max(0, state.duration - 0.05));
  }
  const acts = state.previewEdits ? activeAt(video.currentTime) : [];
  const frame = $('#stageFrame');

  const zoom = lastOf(acts, 'zoom');
  if (zoom) {
    frame.classList.add('zoomed');
    frame.style.setProperty('--zoom', String(zoom.params.scale || 1.3));
  } else {
    frame.classList.remove('zoomed');
  }

  const txt = lastOf(acts, 'text');
  const ov = $('#overlayText');
  if (txt && txt.params.text) {
    ov.hidden = false;
    ov.textContent = txt.params.text;
    ov.dataset.pos = txt.params.position || 'center';
    ov.dataset.size = txt.params.size || 'm';
  } else {
    ov.hidden = true;
  }

  const sp = lastOf(acts, 'speed');
  const rate = sp ? Math.min(4, Math.max(0.25, sp.params.factor || 1)) : 1;
  if (Math.abs(video.playbackRate - rate) > 0.01) video.playbackRate = rate;

  video.muted = !!lastOf(acts, 'mute');

  $('#stageTc').textContent = fmt(video.currentTime, true);

  const now = performance.now();
  if (now - lastGlow > 600) {
    lastGlow = now;
    try {
      glowCtx.drawImage(video, 0, 0, 1, 1);
      const d = glowCtx.getImageData(0, 0, 1, 1).data;
      $('#stage').style.setProperty('--glow', `rgba(${d[0]},${d[1]},${d[2]},.5)`);
    } catch (e) { /* video not ready */ }
  }

  const activeKey = acts.map(a => a.id).join(',');
  if (activeKey !== lastActiveKey) {
    lastActiveKey = activeKey;
    const rows = $$('#editList .edit-item');
    state.edits.forEach((ed, i) => {
      if (rows[i]) rows[i].classList.toggle('active', acts.some(a => a.id === ed.id));
    });
  }

  const badge = $('#stageBadge');
  const top = acts[acts.length - 1];
  if (top) {
    badge.hidden = false;
    badge.dataset.kind = top.type;
    badge.textContent = badgeText(top);
  } else {
    badge.hidden = true;
  }
  drawPlayhead();
}

function togglePlay() {
  if (!state.duration) return;
  if (video.paused) video.play().catch(() => {});
  else video.pause();
}
video.addEventListener('play', () => { state.playing = true; document.body.classList.add('playing'); });
video.addEventListener('pause', () => { state.playing = false; document.body.classList.remove('playing'); });

/* ---------------- params panel ---------------- */
function labelEl(text) {
  const l = document.createElement('label');
  l.textContent = text;
  return l;
}
function segmented(items, current, onPick) {
  const wrap = document.createElement('div');
  wrap.className = 'seg';
  items.forEach(it => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = it.label;
    b.setAttribute('aria-pressed', String(String(it.value) === String(current)));
    b.addEventListener('click', () => onPick(it.value));
    wrap.appendChild(b);
  });
  return wrap;
}
function textInput(value, placeholder, onInput) {
  const i = document.createElement('input');
  i.type = 'text';
  i.value = value;
  i.placeholder = placeholder;
  i.addEventListener('input', () => onInput(i.value));
  return i;
}

function renderParams() {
  const box = $('#params');
  if (!box) return;
  box.innerHTML = '';
  const kind = state.type;
  const note = document.createElement('p');
  note.className = 'note';
  note.textContent = t(kind + 'Note');

  if (kind === 'cut' || kind === 'mute') {
    box.appendChild(note);
    return;
  }

  if (kind === 'speed') {
    const f = document.createElement('div');
    f.className = 'field';
    f.appendChild(labelEl(t('speedFactor')));
    f.appendChild(segmented(
      [0.5, 0.75, 1.25, 1.5, 2].map(v => ({ value: v, label: `${v}×` })),
      state.params.speed,
      v => { state.params.speed = Number(v); renderParams(); }
    ));
    box.appendChild(f);
    box.appendChild(note);
    return;
  }

  if (kind === 'zoom') {
    const f = document.createElement('div');
    f.className = 'field';
    f.appendChild(labelEl(t('zoomFactor')));
    const row = document.createElement('div');
    row.className = 'range-row';
    const r = document.createElement('input');
    r.type = 'range'; r.min = '100'; r.max = '200'; r.step = '5'; r.value = String(state.params.zoom);
    const val = document.createElement('span');
    val.className = 'range-val';
    val.textContent = `${state.params.zoom}%`;
    r.addEventListener('input', () => {
      state.params.zoom = Number(r.value);
      val.textContent = `${r.value}%`;
    });
    row.appendChild(r); row.appendChild(val);
    f.appendChild(row);
    box.appendChild(f);
    box.appendChild(note);
    return;
  }

  if (kind === 'text') {
    const f1 = document.createElement('div');
    f1.className = 'field';
    f1.appendChild(labelEl(t('textValue')));
    f1.appendChild(textInput(state.params.text, t('textPlaceholder'), v => { state.params.text = v; }));
    const f2 = document.createElement('div');
    f2.className = 'field';
    f2.appendChild(labelEl(t('position')));
    f2.appendChild(segmented(
      [{ value: 'top', label: t('posTop') }, { value: 'center', label: t('posCenter') }, { value: 'bottom', label: t('posBottom') }],
      state.params.pos,
      v => { state.params.pos = v; renderParams(); }
    ));
    const f3 = document.createElement('div');
    f3.className = 'field';
    f3.appendChild(labelEl(t('fontSize')));
    f3.appendChild(segmented(
      [{ value: 's', label: t('sizeS') }, { value: 'm', label: t('sizeM') }, { value: 'l', label: t('sizeL') }],
      state.params.tsize,
      v => { state.params.tsize = v; renderParams(); }
    ));
    box.appendChild(f1); box.appendChild(f2); box.appendChild(f3);
    return;
  }

  if (kind === 'music') {
    const f1 = document.createElement('div');
    f1.className = 'field';
    f1.appendChild(labelEl(t('trackName')));
    f1.appendChild(textInput(state.params.track, t('trackPlaceholder'), v => { state.params.track = v; }));
    const f2 = document.createElement('div');
    f2.className = 'field';
    f2.appendChild(labelEl(t('level')));
    f2.appendChild(segmented(
      [{ value: '-24 dB', label: '-24' }, { value: '-18 dB', label: '-18' }, { value: '-12 dB', label: '-12' }, { value: '-6 dB', label: '-6' }],
      state.params.level,
      v => { state.params.level = v; renderParams(); }
    ));
    box.appendChild(f1); box.appendChild(f2);
    box.appendChild(note);
  }
}

/* ---------------- edits ---------------- */
function paramsSummary(e) {
  switch (e.type) {
    case 'cut': return state.lang === 'en' ? `remove ${(e.end - e.start).toFixed(1)}s` : `حذف ${(e.end - e.start).toFixed(1)} ثانية`;
    case 'speed': return `${e.params.factor}×`;
    case 'zoom': return `${Math.round((e.params.scale || 1) * 100)}%`;
    case 'text': {
      const pos = { top: t('posTop'), center: t('posCenter'), bottom: t('posBottom') }[e.params.position] || t('posCenter');
      return `«${e.params.text}» · ${pos}`;
    }
    case 'mute': return state.lang === 'en' ? 'silenced' : 'صوت مسكّت';
    case 'music': return `«${e.params.track}» · ${e.params.level}`;
    default: return '';
  }
}

function renderEdits() {
  const list = $('#editList');
  if (!list) return;
  list.innerHTML = '';
  $('#editCount').textContent = String(state.edits.length);
  $('#statEdits').textContent = String(state.edits.length);
  $('#editsEmpty').hidden = state.edits.length > 0;

  state.edits.forEach((e, i) => {
    const li = document.createElement('li');
    li.className = 'edit-item';
    li.tabIndex = 0;
    li.setAttribute('dir', state.lang === 'en' ? 'ltr' : 'rtl');

    const idx = document.createElement('span');
    idx.className = 'idx';
    idx.textContent = String(i + 1);

    const body = document.createElement('div');
    body.className = 'body';

    const row1 = document.createElement('div');
    row1.className = 'row1';
    const dot = document.createElement('span');
    dot.className = 'kind-dot';
    dot.style.background = TYPE_COLORS[e.type] || 'var(--muted)';
    const kind = document.createElement('span');
    kind.className = 'kind';
    kind.textContent = typeLabel(e.type, state.lang);
    const tc = document.createElement('span');
    tc.className = 'tc';
    tc.textContent = `${fmt(e.start)} → ${fmt(e.end)}`;
    row1.appendChild(dot); row1.appendChild(kind); row1.appendChild(tc);

    const pl = document.createElement('div');
    pl.className = 'params-line';
    pl.textContent = paramsSummary(e);

    body.appendChild(row1); body.appendChild(pl);

    const del = document.createElement('button');
    del.className = 'del-btn';
    del.type = 'button';
    del.title = t('remove');
    del.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    del.addEventListener('click', ev => {
      ev.stopPropagation();
      state.edits = state.edits.filter(x => x.id !== e.id);
      renderEdits(); renderPlan(); renderMarkers();
      toast(t('removed'));
    });

    li.appendChild(idx); li.appendChild(body); li.appendChild(del);
    const focusEdit = () => {
      state.sel = { start: e.start, end: e.end, active: true };
      renderSel();
      seek(e.start);
    };
    li.addEventListener('click', focusEdit);
    li.addEventListener('keydown', ev => { if (ev.key === 'Enter') focusEdit(); });
    list.appendChild(li);
  });
}

/* ---------------- plan ---------------- */
function editLine(e, lang) {
  const ar = lang !== 'en';
  const tc = `${fmt(e.start, true)} → ${fmt(e.end, true)}`;
  const d = (e.end - e.start).toFixed(1);
  const pos = { top: t('posTop'), center: t('posCenter'), bottom: t('posBottom') }[e.params.position] || t('posCenter');
  switch (e.type) {
    case 'cut': return ar ? `قص ${tc} — حذف ${d} ثانية` : `Cut ${tc} — remove ${d}s`;
    case 'speed': return ar ? `سرعة ${e.params.factor}× — ${tc}` : `Speed ${e.params.factor}× — ${tc}`;
    case 'zoom': return ar ? `تكبير ${Math.round((e.params.scale || 1) * 100)}% — ${tc}` : `Zoom ${Math.round((e.params.scale || 1) * 100)}% — ${tc}`;
    case 'text': return ar ? `نص «${e.params.text}» ${pos} — ${tc}` : `Text “${e.params.text}” ${pos} — ${tc}`;
    case 'mute': return ar ? `كتم الصوت — ${tc}` : `Mute — ${tc}`;
    case 'music': return ar ? `موسيقى «${e.params.track}» ${e.params.level} — ${tc}` : `Music “${e.params.track}” ${e.params.level} — ${tc}`;
    default: return tc;
  }
}

function ffmpegHint(e) {
  const s = e.start.toFixed(2), en = e.end.toFixed(2);
  switch (e.type) {
    case 'cut': return `select='not(between(t,${s},${en}))',setpts=N/FRAME_RATE/TB`;
    case 'speed': return `setpts=PTS/${e.params.factor} + atempo=${e.params.factor}`;
    case 'zoom': return `zoompan=z='if(between(t,${s},${en}),${e.params.scale},1)':d=1`;
    case 'text': return `drawtext=text='${(e.params.text || '').replace(/'/g, '')}':enable='between(t,${s},${en})'`;
    case 'mute': return `volume=enable='between(t,${s},${en})':volume=0`;
    case 'music': return `amix=inputs=2 (music: ${e.params.track}, ${e.params.level}, ${s}-${en})`;
    default: return '';
  }
}

function buildPlan() {
  return {
    app: 'montage-studio',
    version: 1,
    generated_at: new Date().toISOString(),
    source: {
      file_name: state.name,
      origin: 'local-device',
      duration_seconds: Number(state.duration.toFixed(3)),
      width: state.w,
      height: state.h,
      size_bytes: state.size || null
    },
    timeline: { unit: 'seconds', start_at: 0 },
    edits: state.edits.map((e, i) => ({
      index: i + 1,
      id: e.id,
      type: e.type,
      label_ar: typeLabel(e.type, 'ar'),
      start: Number(e.start.toFixed(3)),
      end: Number(e.end.toFixed(3)),
      start_timecode: fmt(e.start, true),
      end_timecode: fmt(e.end, true),
      duration_seconds: Number((e.end - e.start).toFixed(3)),
      params: e.params,
      ffmpeg_hint: ffmpegHint(e)
    })),
    summary_ar: state.edits.map((e, i) => `${i + 1}) ${editLine(e, 'ar')}`),
    summary_en: state.edits.map((e, i) => `${i + 1}) ${editLine(e, 'en')}`),
    notes_ar: 'الخطة تُنفَّذ بـ ffmpeg بعد التصدير. الفيديو لم يُرفع ولم تُحفظ نسخة منه.',
    notes_en: 'Render with ffmpeg. The video was never uploaded and no copy was kept.'
  };
}

function buildPlanText() {
  const lines = [];
  lines.push(`${t('planHead')} — ${state.name}`);
  lines.push(`${t('duration')}: ${fmt(state.duration, true)} · ${state.w}×${state.h}`);
  lines.push('');
  if (!state.edits.length) lines.push(t('planNone'));
  state.edits.forEach((e, i) => lines.push(`${i + 1}) ${editLine(e, state.lang)}`));
  lines.push('');
  lines.push(t('planFootnote'));
  return lines.join('\n');
}

function renderPlan() {
  const box = $('#planPreview');
  if (!box) return;
  box.innerHTML = '';
  if (!state.edits.length) {
    const p = document.createElement('div');
    p.className = 'pl-empty';
    p.textContent = t('planEmpty');
    box.appendChild(p);
    return;
  }
  const head = document.createElement('div');
  head.className = 'pl-head';
  head.textContent = `${t('planHead')} — ${state.name} · ${fmt(state.duration, true)}`;
  box.appendChild(head);
  state.edits.forEach((e, i) => {
    const row = document.createElement('div');
    row.className = 'pl-row';
    const n = document.createElement('span');
    n.className = 'pl-n';
    n.textContent = String(i + 1);
    const badge = document.createElement('span');
    badge.className = 'pl-badge';
    badge.textContent = typeLabel(e.type, state.lang);
    badge.style.color = TYPE_COLORS[e.type] || 'var(--muted)';
    const tc = document.createElement('span');
    tc.className = 'pl-tc';
    tc.textContent = `${fmt(e.start)} → ${fmt(e.end)}`;
    const param = document.createElement('span');
    param.className = 'pl-param';
    param.textContent = paramsSummary(e);
    row.appendChild(n); row.appendChild(badge); row.appendChild(tc); row.appendChild(param);
    box.appendChild(row);
  });
}

/* ---------------- export ---------------- */
function download(name, text, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
function baseName() {
  const n = (state.name || 'clip').replace(/\.[^.]+$/, '').replace(/[^\w\u0600-\u06FF-]+/g, '-').slice(0, 40);
  return n || 'clip';
}
function exportJson() {
  if (!state.edits.length) { toast(t('noEditsToExport')); return; }
  download(`${baseName()}-edit-plan.json`, JSON.stringify(buildPlan(), null, 2), 'application/json');
  toast(t('downloaded'));
}
function exportTxt() {
  if (!state.edits.length) { toast(t('noEditsToExport')); return; }
  download(`${baseName()}-edit-plan.txt`, buildPlanText(), 'text/plain;charset=utf-8');
  toast(t('downloaded'));
}
async function copyPlan() {
  if (!state.edits.length) { toast(t('noEditsToExport')); return; }
  const text = buildPlanText();
  try {
    await navigator.clipboard.writeText(text);
    toast(t('copied'));
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast(t('copied')); } catch (err) { toast(t('noEditsToExport')); }
    ta.remove();
  }
}

/* ---------------- markers ---------------- */
function renderMarkers() {
  const box = $('#markers');
  if (!box) return;
  box.innerHTML = '';
  if (!state.duration) return;
  state.edits.forEach(e => {
    const m = document.createElement('div');
    m.className = 'mk';
    m.dataset.kind = e.type;
    m.style.left = `${timeToPct(e.start)}%`;
    m.style.width = `${Math.max(0.6, timeToPct(e.end) - timeToPct(e.start))}%`;
    m.title = `${typeLabel(e.type, state.lang)} ${fmt(e.start)} → ${fmt(e.end)}`;
    box.appendChild(m);
  });
}

/* ---------------- add edit ---------------- */
function addEdit() {
  if (!state.sel.active || (state.sel.end - state.sel.start) < 0.1) { toast(t('needSel')); return; }
  const e = {
    id: 'e' + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36),
    type: state.type,
    start: Number(state.sel.start.toFixed(3)),
    end: Number(state.sel.end.toFixed(3)),
    params: {}
  };
  if (state.type === 'speed') e.params.factor = state.params.speed;
  if (state.type === 'zoom') e.params.scale = Number((state.params.zoom / 100).toFixed(2));
  if (state.type === 'text') {
    const txt = (state.params.text || '').trim();
    if (!txt) { toast(t('textPlaceholder')); return; }
    e.params.text = txt;
    e.params.position = state.params.pos;
    e.params.size = state.params.tsize;
  }
  if (state.type === 'music') {
    e.params.track = (state.params.track || '').trim() || t('defaultTrack');
    e.params.level = state.params.level;
  }
  state.edits.push(e);
  renderEdits();
  renderMarkers();
  renderPlan();
  toast(t('added'));
}

/* ---------------- files ---------------- */
const SAMPLE_BYTES = 284601;

function handleFile(file) {
  if (!file) return;
  const isVideo = (file.type && file.type.startsWith('video/')) || /\.(mp4|mov|webm|m4v|ogv|avi|mkv)$/i.test(file.name);
  if (!isVideo) { toast(t('notVideo')); return; }
  const url = URL.createObjectURL(file);
  loadSource(url, file.name, file.size, false);
  toast(t('fileLoaded'));
}

function loadSample() {
  loadSource('sample.mp4', `${t('sampleName')} · sample.mp4`, SAMPLE_BYTES, true);
  toast(t('sampleLoaded'));
}

function resetToLanding() {
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (state.url && state.url.startsWith('blob:')) URL.revokeObjectURL(state.url);
  state.url = null;
  state.name = ''; state.size = 0;
  state.duration = 0; state.w = 0; state.h = 0;
  state.edits = [];
  state.sel = { start: 0, end: 0, active: false };
  $('#editor').hidden = true;
  $('#landing').hidden = false;
  $('#newProjectBtn').hidden = true;
  $('#stageMeta').textContent = '—';
  $('#projName').textContent = '—';
  $('#statDur').textContent = '—';
  $('#statRes').textContent = '—';
  $('#statSize').textContent = '—';
  $('#statEdits').textContent = '0';
  $('#curTime').textContent = '00:00.0';
  $('#durTime').textContent = '00:00.0';
  $('#thumbs').innerHTML = '';
  $('#ruler').innerHTML = '';
  $('#markers').innerHTML = '';
  renderEdits(); renderPlan(); renderSel();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------- init & events ---------------- */
function init() {
  applyLang();
  requestAnimationFrame(loop);

  $('#langBtn').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    applyLang();
    renderMarkers();
    tickRuler();
    renderPlan();
  });

  $('#pickBtn').addEventListener('click', e => { e.stopPropagation(); $('#fileInput').click(); });
  $('#sampleBtn').addEventListener('click', e => { e.stopPropagation(); loadSample(); });
  $('#dropZone').addEventListener('click', () => $('#fileInput').click());
  $('#dropZone').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#fileInput').click(); }
  });
  $('#fileInput').addEventListener('change', e => {
    handleFile(e.target.files && e.target.files[0]);
    e.target.value = '';
  });

  ['dragenter', 'dragover'].forEach(ev => window.addEventListener(ev, e => {
    e.preventDefault();
    $('#dropZone').classList.add('dragging');
  }));
  ['dragleave', 'drop'].forEach(ev => window.addEventListener(ev, e => {
    e.preventDefault();
    if (ev === 'dragleave' && e.relatedTarget) return;
    $('#dropZone').classList.remove('dragging');
  }));
  window.addEventListener('drop', e => {
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) handleFile(f);
  });

  $('#newProjectBtn').addEventListener('click', () => {
    if (state.edits.length && !window.confirm(t('newProjectConfirm'))) return;
    resetToLanding();
  });

  $('#playBtn').addEventListener('click', togglePlay);
  $('#toStartBtn').addEventListener('click', () => { video.pause(); seek(0); });
  $('#previewToggle').addEventListener('change', e => { state.previewEdits = e.target.checked; });
  $('#clearSelBtn').addEventListener('click', () => {
    state.sel = { start: 0, end: 0, active: false };
    renderSel();
  });

  $$('#typeChips .type').forEach(btn => {
    btn.addEventListener('click', () => {
      state.type = btn.dataset.type;
      $$('#typeChips .type').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      renderParams();
    });
  });

  $('#addBtn').addEventListener('click', addEdit);
  $('#dlJsonBtn').addEventListener('click', exportJson);
  $('#dlTxtBtn').addEventListener('click', exportTxt);
  $('#copyBtn').addEventListener('click', copyPlan);

  document.addEventListener('keydown', e => {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (!state.duration) return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); seek(video.currentTime + (e.shiftKey ? 0.1 : 1)); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); seek(video.currentTime - (e.shiftKey ? 0.1 : 1)); }
    else if (e.key === 'i' || e.key === 'I') {
      state.sel.start = Math.min(video.currentTime, state.sel.end - 0.1);
      state.sel.start = Math.max(0, state.sel.start);
      state.sel.active = state.sel.end - state.sel.start >= 0.1;
      renderSel();
    } else if (e.key === 'o' || e.key === 'O') {
      state.sel.end = Math.max(video.currentTime, state.sel.start + 0.1);
      state.sel.active = state.sel.end - state.sel.start >= 0.1;
      renderSel();
    }
  });

  renderParams();
  renderEdits();
  renderPlan();
  renderSel();
}

init();
})();
