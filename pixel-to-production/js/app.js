/* Pixel to Production — app logic: routing, progress, copy buttons. */
(function () {
  const $ = (id) => document.getElementById(id);
  const STORE = 'p2p-progress-v1';
  const THEME = 'p2p-theme';

  /* flat list of steps */
  const FLAT = [];
  MODULES.forEach((m, mi) => m.steps.forEach((s, si) => FLAT.push({ m, mi, s, si, opt: !!m.optional, key: `m${mi}-${si + 1}` })));
  const CORE = FLAT.filter((f) => !f.opt);

  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(STORE) || '[]')); } catch (e) { /* ignore */ }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify([...done])); } catch (e) { /* ignore */ } };

  let cur = 0;
  const openMods = new Set();

  /* ---------- theme ---------- */
  const setTheme = (t) => {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME, t); } catch (e) { /* ignore */ }
  };
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME); } catch (e) { /* ignore */ }
  setTheme(savedTheme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('themeBtn').onclick = () => setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');

  /* ---------- helpers ---------- */
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const pad = (n) => String(n).padStart(2, '0');
  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 1600);
  }
  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e2) { /* ignore */ }
      ta.remove();
    }
    if (btn) {
      btn.classList.add('copied');
      const old = btn.innerHTML;
      btn.innerHTML = '✓ Tersalin';
      setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = old; }, 1400);
    }
    toast('Tersalin ke clipboard');
  }
  const copyIcon = '<svg viewBox="0 0 24 24" width="13" height="13"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  function copyBlock(c) {
    return `<div class="copy-block"><div class="copy-head"><span>${esc(c.label)}</span><button class="copy-btn" data-copy="${encodeURIComponent(c.text)}">${copyIcon} Salin</button></div><pre>${esc(c.text)}</pre></div>`;
  }
  function bindCopy(root) {
    root.querySelectorAll('[data-copy]').forEach((b) => (b.onclick = () => copyText(decodeURIComponent(b.dataset.copy), b)));
  }

  function renderVisual(v) {
    if (!v) return '';
    const [name, ...args] = Array.isArray(v) ? v : [v];
    const fn = window.Visuals[name];
    return fn ? fn(...args) : '';
  }

  /* ---------- sidebar icons ---------- */
  const ICON = {
    folder: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M2.5 6.5a2 2 0 0 1 2-2h4.6l2 2.2h8.4a2 2 0 0 1 2 2v9.8a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z" fill="currentColor"/></svg>',
    folderOpen: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M2.5 6.5a2 2 0 0 1 2-2h4.6l2 2.2h8.4a2 2 0 0 1 2 2v1.3H7.2a2 2 0 0 0-1.9 1.4L2.5 19z" fill="currentColor" opacity=".55"/><path d="M5.3 11.4a2 2 0 0 1 1.9-1.4h14.6a1.2 1.2 0 0 1 1.1 1.6l-2.4 7.1a2 2 0 0 1-1.9 1.3H3.2a.8.8 0 0 1-.7-1z" fill="currentColor"/></svg>',
    file: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 2.8h8l4.5 4.5V20a1.2 1.2 0 0 1-1.2 1.2H6A1.2 1.2 0 0 1 4.8 20V4A1.2 1.2 0 0 1 6 2.8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 2.8v4.5h4.5M8 12h8M8 15.5h8M8 9h3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7.5 12.3l3 3 6-6.3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  /* ---------- sidebar ---------- */
  function moduleDone(mi) {
    return MODULES[mi].steps.every((_, si) => done.has(`m${mi}-${si + 1}`));
  }
  function renderSidebar() {
    const cs = FLAT[cur];
    $('moduleList').innerHTML = MODULES.map((m, mi) => {
      const n = m.steps.filter((_, si) => done.has(`m${mi}-${si + 1}`)).length;
      const open = openMods.has(mi);
      const mdone = !m.optional && moduleDone(mi);
      return `<li class="module-item ${open ? 'open' : ''} ${mdone ? 'done' : ''}">
        <button data-mod="${mi}" aria-expanded="${open}">
          <svg class="chev" viewBox="0 0 24 24" width="14" height="14"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="folder" style="color:${m.color}">${open ? ICON.folderOpen : ICON.folder}${mdone ? '<span class="folder-ok">' + ICON.check + '</span>' : ''}</span>
          <span class="mname">${pad(mi)}. ${esc(m.title)}</span>
          <span class="mcount">${m.optional ? 'opsional' : `${n}/${m.steps.length}`}</span>
        </button>
        <ol class="step-sub">${m.steps.map((s, si) => {
          const k = `m${mi}-${si + 1}`;
          const isCur = cs.mi === mi && cs.si === si;
          const ok = !m.optional && done.has(k);
          return `<li><button data-go="${k}" class="${isCur ? 'current' : ''}"><span class="ficon ${ok ? 'ok' : ''}">${ok ? ICON.check : ICON.file}</span><span class="stitle">${esc(s.title)}</span></button></li>`;
        }).join('')}</ol>
      </li>`;
    }).join('');
    $('moduleList').querySelectorAll('[data-mod]').forEach((b) => (b.onclick = () => {
      const mi = +b.dataset.mod;
      openMods.has(mi) ? openMods.delete(mi) : openMods.add(mi);
      renderSidebar();
    }));
    $('moduleList').querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { go(b.dataset.go); closeDrawer(); }));
    const total = CORE.length;
    const nDone = CORE.filter((f) => done.has(f.key)).length;
    $('totalSteps').textContent = `${total} step`;
    $('progressText').textContent = `${nDone} / ${total}`;
    $('progressFill').style.width = `${(nDone / total) * 100}%`;
  }

  /* ---------- status chips (derived from progress) ---------- */
  function renderStatus() {
    const has = (id) => moduleDone(MODULES.findIndex((m) => m.id === id));
    const chips = [
      ['AKUN GITHUB', has('github')],
      ['TOOLS SIAP', has('tools')],
      ['WEBSITE JADI', has('build')],
      ['LIVE', has('live')],
      ['REVISI', has('iterasi')],
    ];
    $('statusRow').innerHTML = chips.map(([k, ok]) => `<div class="status-chip ${ok ? 'ok' : ''}"><span class="k">${k}</span><span class="v">${ok ? '✓ selesai' : '—'}</span></div>`).join('');
  }

  /* ---------- main render ---------- */
  function render() {
    const { m, mi, s, si } = FLAT[cur];
    openMods.add(mi);
    document.title = `${s.title} — Pixel to Production`;
    $('crumb').textContent = `${pad(mi)}. ${m.title}  /  Step ${si + 1} dari ${m.steps.length}`;
    $('lessonTitle').textContent = m.title;
    $('lessonSub').textContent = m.sub;
    $('badges').innerHTML = `<span class="badge y">⏱ ${/^\d/.test(m.minutes) ? "menit " : ""}${esc(m.minutes)}</span><span class="badge g">${esc(m.level)}</span><span class="badge p">☰ ${m.steps.length} step</span>`;

    $('visual').innerHTML = renderVisual(s.visual);

    $('timeline').innerHTML = m.steps.map((st, i) => {
      const k = `m${mi}-${i + 1}`;
      return `<li><button data-go="${k}" ${i === si ? 'aria-current="step"' : ''}><span class="tl-dot ${i === si ? 'current' : ''} ${done.has(k) ? 'ok' : ''}">${i + 1}</span><span class="tl-name">${esc(st.short || st.title)}</span></button></li>`;
    }).join('');
    $('timeline').querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => go(b.dataset.go)));
    $('timelineCount').textContent = `Step ${si + 1} dari ${m.steps.length}`;

    $('stepLabel').textContent = `STEP ${si + 1} / ${m.steps.length}`;
    const tag = s.tag || 'praktik';
    $('stepTag').className = `tag ${tag}`;
    $('stepTag').textContent = tag.toUpperCase();
    $('stepTitle').textContent = s.title;
    $('stepBody').innerHTML = s.body || '';
    let extras = '';
    if (s.key) extras += `<div class="key-idea"><span class="ki-icon">✦</span><div><span class="label">KEY IDEA</span>${s.key}</div></div>`;
    if (s.warn) extras += `<div class="warn">⚠ ${s.warn}</div>`;
    (s.copy || []).forEach((c) => (extras += copyBlock(c)));
    $('stepExtras').innerHTML = extras;
    bindCopy($('stepExtras'));

    $('prevBtn').disabled = cur === 0;
    const next = FLAT[cur + 1];
    const arrow = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    $('nextBtn').innerHTML = next ? `<span>Lanjut: ${esc(next.s.short || next.s.title)}</span>${arrow}` : `<span>Selesai 🎉</span>`;

    $('learnList').innerHTML = m.learn.map((l, i) => {
      const ok = m.steps.some((st, sj) => (st.learn === i) && done.has(`m${mi}-${sj + 1}`));
      return `<li class="${ok ? 'ok' : ''}"><span class="box"></span><span>${esc(l)}</span></li>`;
    }).join('');

    renderSidebar();
    renderStatus();
    $('panel').querySelector('.step-card').scrollTop = 0;
  }

  function go(key, push = true) {
    const i = FLAT.findIndex((f) => f.key === key);
    if (i < 0) return;
    cur = i;
    if (push && location.hash !== '#' + key) history.replaceState(null, '', '#' + key);
    render();
    if (window.innerWidth < 860) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function next() {
    const f = FLAT[cur], nx = FLAT[cur + 1];
    if (!f.opt) { done.add(f.key); save(); }
    if (!f.opt && (!nx || nx.opt) && CORE.every((c) => done.has(c.key))) toast('Semua step workshop selesai. Website kamu live! 🎉');
    if (nx) go(nx.key);
    else { render(); toast('Take-home selesai. Selamat bereksplorasi!'); }
  }
  function prev() { if (cur > 0) go(FLAT[cur - 1].key); }
  function replay() { $('visual').innerHTML = renderVisual(FLAT[cur].s.visual); }

  $('nextBtn').onclick = next;
  $('prevBtn').onclick = prev;
  $('replayBtn').onclick = replay;
  $('resetBtn').onclick = (e) => {
    const b = e.currentTarget;
    if (b.dataset.armed) { done.clear(); save(); delete b.dataset.armed; b.textContent = 'Reset progres'; render(); toast('Progres dihapus'); return; }
    b.dataset.armed = '1'; b.textContent = 'Klik lagi untuk konfirmasi';
    setTimeout(() => { delete b.dataset.armed; b.textContent = 'Reset progres'; }, 3000);
  };

  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea') || !$('overlay').hidden) {
      if (e.key === 'Escape') closeOverlay();
      return;
    }
    if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
    else if (e.key === 'r' || e.key === 'R') replay();
  });
  window.addEventListener('hashchange', () => go(location.hash.slice(1), false));

  /* ---------- mobile drawer ---------- */
  function closeDrawer() { $('sidebar').classList.remove('open'); $('scrim').classList.remove('show'); }
  $('menuBtn').onclick = () => { $('sidebar').classList.toggle('open'); $('scrim').classList.toggle('show'); };
  $('scrim').onclick = closeDrawer;

  /* ---------- overlay views: prompts & troubleshoot ---------- */
  function openOverlay(title, html) {
    $('overlayTitle').textContent = title;
    $('overlayBody').innerHTML = html;
    bindCopy($('overlayBody'));
    $('overlay').hidden = false;
  }
  function closeOverlay() {
    $('overlay').hidden = true;
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.view === 'learn'));
  }
  $('overlayClose').onclick = closeOverlay;
  $('overlay').onclick = (e) => { if (e.target === $('overlay')) closeOverlay(); };

  function promptsView() {
    let h = '<p class="muted">Semua prompt workshop di satu tempat. Klik Salin, lalu tempel di AI.</p>';
    MODULES.forEach((m) => m.steps.forEach((s) => {
      (s.copy || []).filter((c) => c.text.length > 60).forEach((c) => {
        h += `<h3>${esc(c.label)}</h3><p class="muted small">Dipakai di: ${esc(m.title)} → ${esc(s.title)}</p>${copyBlock(c)}`;
      });
    }));
    return h;
  }
  function helpView() {
    const s = MODULES.find((m) => m.id === 'live').steps.find((x) => x.short === 'Masalah');
    let h = s.body;
    h += `<h3>Masalah lain</h3><table class="mini-table">
      <tr><th>Masalah</th><th>Solusi</th></tr>
      <tr><td>Email verifikasi GitHub tidak datang</td><td>Cek Spam/Promosi. Tunggu 2 menit, lalu klik "Resend". Masih gagal: pakai email lain.</td></tr>
      <tr><td>Username GitHub sudah dipakai</td><td>Tambah tanda - atau angka tahun, contoh rani-desain atau raniputri23.</td></tr>
      <tr><td>Tombol Canvas tidak ada di Gemini</td><td>Cari di menu Tools / ikon alat. Atau tulis di prompt: "Gunakan Canvas". Masih tidak ada: pakai AI cadangan.</td></tr>
      <tr><td>AI memotong kode ("… sisa kode sama")</td><td>Minta: "Tampilkan ulang SELURUH kode index.html, lengkap tanpa dipotong."</td></tr>
      <tr><td>Kuota AI habis</td><td>Pindah ke ChatGPT atau Claude dengan prompt master yang sama.</td></tr>
      <tr><td>Nama repo salah</td><td>Settings → General → Repository name → ganti jadi username.github.io → Rename.</td></tr>
      <tr><td>Perubahan tidak tampil</td><td>Tunggu 1–2 menit. Refresh keras: Ctrl/Cmd + Shift + R, atau buka di incognito.</td></tr>
    </table>`;
    (s.copy || []).forEach((c) => (h += copyBlock(c)));
    return h;
  }
  document.querySelectorAll('.nav-btn').forEach((b) => (b.onclick = () => {
    document.querySelectorAll('.nav-btn').forEach((x) => x.classList.toggle('active', x === b));
    if (b.dataset.view === 'prompts') openOverlay('Kumpulan Prompt', promptsView());
    else if (b.dataset.view === 'help') openOverlay('Troubleshoot', helpView());
    else closeOverlay();
  }));

  /* mobile nav inside drawer */
  const mnav = document.createElement('div');
  mnav.className = 'mobile-nav';
  mnav.innerHTML = '<button data-v="prompts">📋 Kumpulan Prompt</button><button data-v="help">🛠 Troubleshoot</button>';
  $('sidebar').prepend(mnav);
  mnav.querySelectorAll('button').forEach((b) => (b.onclick = () => {
    closeDrawer();
    b.dataset.v === 'prompts' ? openOverlay('Kumpulan Prompt', promptsView()) : openOverlay('Troubleshoot', helpView());
  }));

  /* ---------- start ---------- */
  const start = location.hash.slice(1);
  if (FLAT.some((f) => f.key === start)) go(start, false);
  else {
    const firstOpen = FLAT.findIndex((f) => !f.opt && !done.has(f.key));
    go(FLAT[firstOpen >= 0 ? firstOpen : 0].key);
  }
})();
