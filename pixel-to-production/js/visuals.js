/* Pixel to Production — SVG visuals.
   Every visual is a function that returns an SVG string (viewBox 800x460).
   Colors come from CSS variables, so light/dark mode works. */
(function () {
  const W = 800, H = 460;
  const c = (n) => (n === 'none' ? 'none' : n.startsWith('#') ? n : `var(--${n})`);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function rect(x, y, w, h, o = {}) {
    const { fill = 'card', stroke = 'ink', sw = 1.5, rx = 8, cls = '', delay } = o;
    const d = delay != null ? `animation-delay:${delay}s;` : '';
    return `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="${d}fill:${c(fill)};stroke:${c(stroke)};stroke-width:${sw}"/>`;
  }
  function text(x, y, s, o = {}) {
    const { size = 14, fill = 'ink', weight = 400, anchor = 'start', font = 'mono', cls = '', delay, ls } = o;
    const fam = font === 'disp' ? 'var(--display)' : font === 'code' ? 'var(--mono)' : 'var(--sans)';
    const d = delay != null ? `animation-delay:${delay}s;` : '';
    const l = ls ? `letter-spacing:${ls};` : '';
    return `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}" style="${d}${l}font-family:${fam};font-size:${size}px;font-weight:${weight};fill:${c(fill)}">${esc(s)}</text>`;
  }
  function line(x1, y1, x2, y2, o = {}) {
    const { stroke = 'ink', sw = 1.5, dash, cls = '', delay } = o;
    const d = delay != null ? `animation-delay:${delay}s;` : '';
    return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="${d}stroke:${c(stroke)};stroke-width:${sw};${dash ? `stroke-dasharray:${dash};` : ''}"/>`;
  }
  function path(dAttr, o = {}) {
    const { stroke = 'ink', sw = 1.5, fill = 'none', cls = '', delay, dash, id } = o;
    const d = delay != null ? `animation-delay:${delay}s;` : '';
    return `<path ${id ? `id="${id}"` : ''} class="${cls}" d="${dAttr}" style="${d}fill:${c(fill)};stroke:${c(stroke)};stroke-width:${sw};stroke-linecap:round;stroke-linejoin:round;${dash ? `stroke-dasharray:${dash};` : ''}"/>`;
  }
  const pop = (inner, delay = 0) => `<g class="v-pop" style="animation-delay:${delay}s">${inner}</g>`;
  const hl = (x, y, w, h, delay = 0) =>
    `<g class="v-pop" style="animation-delay:${delay}s"><rect class="v-hl" x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="12"/></g>`;
  function cursor(x, y, fx = 120, fy = 90, delay = 0.3) {
    return `<g class="v-pop" style="animation-delay:${delay}s"><g class="v-cursor" style="--fx:${fx}px;--fy:${fy}px">
      <circle class="v-click" cx="${x}" cy="${y}" r="0"/>
      <path d="M${x} ${y} l0 22 l6 -6 l5 10 l4 -2 l-5 -10 l8 0 z" style="fill:var(--ink);stroke:var(--card);stroke-width:1.5;stroke-linejoin:round"/>
    </g></g>`;
  }
  function btn(x, y, w, h, label, o = {}) {
    const { fill = 'lime', size = 13, color = 'ink', delay } = o;
    return `<g ${delay != null ? `class="v-pop" style="animation-delay:${delay}s"` : ''}>${rect(x, y + 2, w, h, { fill: 'ink', rx: 8 })}${rect(x, y, w, h, { fill, rx: 8 })}${text(x + w / 2, y + h / 2 + size / 3, label, { size, weight: 700, anchor: 'middle', fill: color })}</g>`;
  }
  function win(x, y, w, h, o = {}) {
    const { url = '', fill = 'card' } = o;
    let s = rect(x, y + 3, w, h, { fill: 'ink', rx: 12 });
    s += rect(x, y, w, h, { fill, rx: 12 });
    s += path(`M${x} ${y + 30} H${x + w}`, { stroke: 'ink' });
    s += `<circle cx="${x + 16}" cy="${y + 15}" r="4.5" style="fill:var(--red)"/><circle cx="${x + 30}" cy="${y + 15}" r="4.5" style="fill:var(--yellow)"/><circle cx="${x + 44}" cy="${y + 15}" r="4.5" style="fill:var(--green)"/>`;
    if (url) {
      s += rect(x + 60, y + 6, Math.min(w - 76, 300), 18, { fill: 'paper', stroke: 'line-2', sw: 1, rx: 9 });
      s += `<path d="M${x + 70} ${y + 13} v6 h7 v-6 z M${x + 71.5} ${y + 13} v-2 a2 2 0 0 1 4 0 v2" style="fill:none;stroke:var(--green);stroke-width:1.3"/>`;
      s += text(x + 84, y + 19, url, { size: 11, fill: 'ink-2' });
    }
    return s;
  }
  function field(x, y, w, label, value, o = {}) {
    const { focus = false, delay } = o;
    let s = text(x, y, label, { size: 12, fill: 'ink-2', weight: 700 });
    s += rect(x, y + 6, w, 30, { fill: 'paper', stroke: focus ? 'blue' : 'line-2', sw: focus ? 2 : 1.2, rx: 6 });
    if (value) s += text(x + 10, y + 26, value, { size: 13 });
    if (focus) s += `<rect class="v-caret" x="${x + 12 + (value ? value.length * 7.8 : 0)}" y="${y + 13}" width="1.5" height="16" style="fill:var(--ink)"/>`;
    return delay != null ? pop(s, delay) : s;
  }
  const caption = (s = 'Ilustrasi · tampilan asli bisa sedikit berbeda') => text(W - 12, H - 8, s, { size: 10, fill: 'muted', anchor: 'end' });
  const svg = (inner, label = '') =>
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  function check(x, y, r = 10, color = 'green') {
    return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--${color})"/><path d="M${x - r * .45} ${y} l${r * .3} ${r * .35} l${r * .6} -${r * .7}" style="fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/>`;
  }
  function cross(x, y, r = 10) {
    return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--red)"/><path d="M${x - r * .4} ${y - r * .4} l${r * .8} ${r * .8} M${x + r * .4} ${y - r * .4} l-${r * .8} ${r * .8}" style="stroke:#fff;stroke-width:2.2;stroke-linecap:round"/>`;
  }
  function fileIcon(x, y, name, color = 'blue', delay = 0) {
    const s = `${rect(x, y, 56, 70, { fill: 'card', rx: 6 })}${path(`M${x + 38} ${y} v16 h18`, {})}${rect(x + 8, y + 40, 40, 16, { fill: color, stroke: 'none', rx: 3 })}${text(x + 28, y + 52, name.split('.').pop().toUpperCase(), { size: 10, weight: 700, anchor: 'middle', fill: '#ffffff' })}${text(x + 28, y + 90, name, { size: name.length > 15 ? 9.5 : 11, anchor: 'middle' })}`;
    return pop(s, delay);
  }
  /* small portfolio mock used in several places */
  function siteMock(x, y, w, h, o = {}) {
    const { mobile = false } = o;
    let s = rect(x, y, w, h, { fill: '#fdf6ee', stroke: 'none', rx: 0 });
    if (!mobile) {
      s += text(x + 18, y + 24, 'rani.', { size: 13, weight: 700, font: 'disp', fill: '#23201c' });
      ['Tentang', 'Karya', 'Kontak'].forEach((t, i) => (s += text(x + w - 190 + i * 62, y + 24, t, { size: 10, fill: '#5d564c' })));
      s += text(x + 18, y + 70, 'Halo, saya Rani.', { size: 26, weight: 700, font: 'disp', fill: '#23201c' });
      s += text(x + 18, y + 96, 'Visual designer · Bandung', { size: 12, fill: '#5d564c' });
      s += rect(x + 18, y + 110, 110, 28, { fill: '#ff6a3d', stroke: 'none', rx: 14 });
      s += text(x + 73, y + 128, 'Lihat karya', { size: 11, weight: 700, anchor: 'middle', fill: '#ffffff' });
      s += rect(x + w - 170, y + 44, 150, 100, { fill: '#ffd9c9', stroke: 'none', rx: 10 });
      s += `<circle cx="${x + w - 95}" cy="${y + 84}" r="22" style="fill:#ff9b78"/><rect x="${x + w - 130}" y="${y + 110}" width="70" height="34" rx="16" style="fill:#ff9b78"/>`;
      const cw = (w - 36 - 24) / 3;
      ['#c9dcf6', '#d7ecb5', '#e7e0fa'].forEach((col, i) => {
        if (h > 200) s += rect(x + 18 + i * (cw + 12), y + 162, cw, h - 182, { fill: col, stroke: 'none', rx: 8 });
      });
    } else {
      s += text(x + 12, y + 20, 'rani.', { size: 11, weight: 700, font: 'disp', fill: '#23201c' });
      s += path(`M${x + w - 26} ${y + 12} h14 M${x + w - 26} ${y + 17} h14 M${x + w - 26} ${y + 22} h14`, { stroke: '#23201c', sw: 1.5 });
      s += rect(x + 12, y + 34, w - 24, 70, { fill: '#ffd9c9', stroke: 'none', rx: 8 });
      s += `<circle cx="${x + w / 2}" cy="${y + 62}" r="14" style="fill:#ff9b78"/>`;
      s += text(x + 12, y + 128, 'Halo, saya', { size: 14, weight: 700, font: 'disp', fill: '#23201c' });
      s += text(x + 12, y + 146, 'Rani.', { size: 14, weight: 700, font: 'disp', fill: '#23201c' });
      s += rect(x + 12, y + 156, 76, 20, { fill: '#ff6a3d', stroke: 'none', rx: 10 });
      ['#c9dcf6', '#d7ecb5'].forEach((col, i) => (s += rect(x + 12, y + 186 + i * 52, w - 24, 44, { fill: col, stroke: 'none', rx: 6 })));
    }
    return s;
  }
  function phone(x, y, w, h, inner) {
    return `${rect(x, y + 3, w, h, { fill: 'ink', rx: 22 })}${rect(x, y, w, h, { fill: 'card', rx: 22 })}${inner}${rect(x + w / 2 - 22, y + 8, 44, 6, { fill: 'ink', stroke: 'none', rx: 3 })}`;
  }
  function node(x, y, w, h, title, sub, o = {}) {
    const { fill = 'card', icon = '', delay = 0 } = o;
    const s = `${rect(x, y + 3, w, h, { fill: 'ink', rx: 14 })}${rect(x, y, w, h, { fill, rx: 14 })}${icon}${text(x + w / 2, y + h - 30, title, { size: 14, weight: 700, anchor: 'middle', font: 'disp' })}${sub ? text(x + w / 2, y + h - 13, sub, { size: 10.5, anchor: 'middle', fill: 'ink-2' }) : ''}`;
    return pop(s, delay);
  }
  /* GitHub mark: 24x24 box, centred on (x+12, y+12) */
  const octo = (x, y, s = 1) =>
    `<g transform="translate(${x},${y}) scale(${s * 1.5})"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" style="fill:var(--ink)"/></g>`;
  const sparkle = (x, y, s = 1, col = 'blue') =>
    `<path transform="translate(${x},${y}) scale(${s})" d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0Z" style="fill:var(--${col})"/>`;
  const figmaMark = (x, y, s = 1) =>
    `<g transform="translate(${x},${y}) scale(${s})"><rect x="0" y="0" width="10" height="10" rx="5" style="fill:#f24e1e"/><rect x="10" y="0" width="10" height="10" rx="5" style="fill:#ff7262"/><rect x="0" y="10" width="10" height="10" rx="5" style="fill:#a259ff"/><circle cx="15" cy="15" r="5" style="fill:#1abcfe"/><rect x="0" y="20" width="10" height="10" rx="5" style="fill:#0acf83"/></g>`;

  const V = {};

  /* ============ 0. Mulai ============ */
  V.finalSite = () => svg(
    pop(win(40, 50, 500, 360, { url: 'ranidesain.github.io' }) + siteMock(41, 81, 498, 328), 0) +
    pop(phone(590, 80, 170, 330, siteMock(598, 100, 154, 300, { mobile: true })), .35) +
    pop(rect(300, 18, 230, 30, { fill: 'green-soft', stroke: 'green', rx: 15 }) + `<circle cx="318" cy="33" r="5" style="fill:var(--green)"><animate attributeName="opacity" values="1;.2;1" dur="1.4s" repeatCount="indefinite"/></circle>` + text(332, 38, 'LIVE · bisa diakses publik', { size: 12, weight: 700, fill: 'green' }), .7) +
    pop(text(675, 440, 'responsif di HP', { size: 12, anchor: 'middle', fill: 'ink-2' }), .9),
    'Contoh hasil akhir: website portfolio live di laptop dan HP');

  V.pipeline = () => {
    const items = [
      ['Starter kit', 'desain + AGENTS.md', 'yellow-soft', ''],
      ['Antigravity', 'AI agent', 'purple-soft', ''],
      ['Preview', 'cek & revisi', 'blue-soft', ''],
      ['Git push', 'lewat agent', 'card', ''],
      ['GitHub', 'simpan online', 'green-soft', ''],
      ['LIVE', 'nama.github.io', 'lime', ''],
    ];
    const w = 108, gap = 22, x0 = (W - (items.length * w + (items.length - 1) * gap)) / 2, y = 170, h = 120;
    let s = '';
    const p = `M${x0 + w / 2} ${y + h / 2} H${x0 + (items.length - 1) * (w + gap) + w / 2}`;
    s += path(p, { stroke: 'ink', sw: 2, dash: '6 6', id: 'pipe' });
    items.forEach(([t, sub, fill], i) => {
      const x = x0 + i * (w + gap);
      let icon = '';
      const cx = x + w / 2, cy = y + 36;
      if (i === 0) icon = path(`M${cx - 16} ${cy - 12} h11 l4 5 h17 v20 h-32 z`, { fill: 'yellow', stroke: 'ink', sw: 1.3 });
      if (i === 1) icon = sparkle(cx - 13, cy - 14, 1.1, 'purple');
      if (i === 2) icon = `${rect(cx - 16, cy - 13, 32, 26, { fill: 'card', rx: 4 })}<path d="M${cx - 12} ${cy + 9} l8 -10 l6 6 l4 -4 l6 8 z" style="fill:var(--blue)"/>`;
      if (i === 3) icon = text(cx, cy + 6, '↑ git', { size: 15, weight: 700, anchor: 'middle', fill: 'accent', font: 'code' });
      if (i === 4) icon = octo(cx - 14, cy - 14, 1.15);
      if (i === 5) icon = `<circle cx="${cx}" cy="${cy}" r="14" style="fill:none;stroke:var(--ink);stroke-width:1.5"/><path d="M${cx - 14} ${cy} h28 M${cx} ${cy - 14} c-8 8 -8 20 0 28 c8 -8 8 -20 0 -28" style="fill:none;stroke:var(--ink);stroke-width:1.3"/>`;
      s += node(x, y, w, h, t, sub, { fill, icon, delay: i * 0.25 });
    });
    s += `<circle r="7" style="fill:var(--accent)"><animateMotion dur="4s" repeatCount="indefinite" begin="1.6s"><mpath href="#pipe"/></animateMotion></circle>`;
    s += pop(text(W / 2, 100, 'Kamu yang mengarahkan. Agent yang mengerjakan.', { size: 22, weight: 700, anchor: 'middle', font: 'disp' }), 0);
    const zones = [
      [0, 1, 'SIAPKAN', 'accent'],
      [1, 4, 'AGENT', 'purple'],
      [4, 6, 'PUBLIKASI', 'green'],
    ];
    zones.forEach(([a, b, l, col], i) => {
      const xa = x0 + a * (w + gap), xb = x0 + b * (w + gap) - gap;
      s += pop(path(`M${xa} ${y + h + 26} v8 H${xb} v-8`, { stroke: col, sw: 2 }) + text((xa + xb) / 2, y + h + 56, l, { size: 12, weight: 700, anchor: 'middle', fill: col, ls: '.1em' }), 1.6 + i * .2);
    });
    return svg(s, 'Alur: starter kit, Antigravity, preview, git push, GitHub, live');
  };

  V.kit = () => {
    const items = [
      ['Laptop', 'Mac atau Windows', 'blue-soft'],
      ['Browser', 'Chrome disarankan', 'yellow-soft'],
      ['Akun Google', 'untuk Antigravity', 'green-soft'],
      ['Email aktif', 'untuk GitHub', 'purple-soft'],
      ['Izin install', 'Git + Antigravity', 'accent-soft'],
      ['HP', 'untuk tes hasil', 'lime'],
    ];
    let s = '';
    items.forEach(([t, sub, fill], i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 70 + col * 230, y = 70 + row * 180;
      s += pop(`${rect(x, y + 3, 200, 150, { fill: 'ink', rx: 14 })}${rect(x, y, 200, 150, { fill: 'card', rx: 14 })}${rect(x + 16, y + 16, 48, 48, { fill, rx: 10 })}${text(x + 40, y + 48, String(i + 1), { size: 20, weight: 700, anchor: 'middle', font: 'disp' })}${text(x + 16, y + 100, t, { size: 17, weight: 700, font: 'disp' })}${text(x + 16, y + 124, sub, { size: 12, fill: 'ink-2' })}`, i * .12);
    });
    s += text(W / 2, 40, 'Tidak perlu install software apa pun.', { size: 15, weight: 700, anchor: 'middle' });
    return svg(s, 'Yang kamu butuhkan');
  };

  /* ============ 1. Kenapa ============ */
  V.pdfVsLink = () => {
    let s = '';
    s += pop(`${rect(40, 70, 330, 300, { fill: 'card', rx: 14 })}${text(60, 104, 'Cara lama', { size: 13, weight: 700, fill: 'muted', ls: '.08em' })}
      ${rect(60, 124, 290, 64, { fill: 'paper', stroke: 'line-2', rx: 10 })}${rect(72, 134, 34, 44, { fill: 'red-soft', stroke: 'red', rx: 4 })}${text(89, 162, 'PDF', { size: 10, weight: 700, anchor: 'middle', fill: 'red' })}
      ${text(118, 152, 'Portfolio_FINAL_rev3.pdf', { size: 12, weight: 700 })}${text(118, 172, '48 MB · lampiran email', { size: 11, fill: 'ink-2' })}
      ${cross(80, 226, 9)}${text(98, 231, 'Terlalu besar untuk email', { size: 12 })}
      ${cross(80, 262, 9)}${text(98, 267, 'Sulit dibuka di HP', { size: 12 })}
      ${cross(80, 298, 9)}${text(98, 303, 'Versi lama tersebar', { size: 12 })}
      ${cross(80, 334, 9)}${text(98, 339, 'Tidak bisa diklik/animasi', { size: 12 })}`, 0);
    s += pop(`${rect(430, 70 + 3, 330, 300, { fill: 'ink', rx: 14 })}${rect(430, 70, 330, 300, { fill: 'card', rx: 14 })}${text(450, 104, 'Portfolio online', { size: 13, weight: 700, fill: 'green', ls: '.08em' })}
      ${rect(450, 124, 290, 64, { fill: 'green-soft', stroke: 'green', rx: 10 })}${text(466, 150, 'ranidesain.github.io', { size: 14, weight: 700 })}${text(466, 172, '1 link · selalu versi terbaru', { size: 11, fill: 'ink-2' })}
      ${check(470, 226, 9)}${text(488, 231, 'Kirim lewat WA, email, CV', { size: 12 })}
      ${check(470, 262, 9)}${text(488, 267, 'Terbuka di HP dan laptop', { size: 12 })}
      ${check(470, 298, 9)}${text(488, 303, 'Update kapan saja', { size: 12 })}
      ${check(470, 334, 9)}${text(488, 339, 'Bukti kamu paham digital', { size: 12 })}`, .4);
    s += pop(text(400, 230, 'vs', { size: 22, weight: 700, anchor: 'middle', font: 'disp', fill: 'accent' }), .2);
    return svg(s, 'PDF portfolio versus portfolio online');
  };

  V.whyGithub = () => {
    const cards = [
      ['Rp0', 'Hosting gratis', 'GitHub Pages tidak bayar server, tidak bayar domain .github.io.', 'yellow-soft'],
      ['URL', 'Alamat kamu sendiri', 'username.github.io — mudah diingat, bisa masuk CV.', 'green-soft'],
      ['⟲', 'Riwayat versi', 'Setiap perubahan tersimpan. Salah edit? Kembali ke versi lama.', 'purple-soft'],
    ];
    let s = '';
    cards.forEach(([big, t, d, fill], i) => {
      const x = 40 + i * 250, y = 90;
      const words = d.split(' ');
      let lines = [''], li = 0;
      words.forEach((wd) => { if ((lines[li] + ' ' + wd).length > 26) { lines.push(wd); li++; } else lines[li] = (lines[li] + ' ' + wd).trim(); });
      s += pop(`${rect(x, y + 3, 220, 280, { fill: 'ink', rx: 16 })}${rect(x, y, 220, 280, { fill: 'card', rx: 16 })}${rect(x + 18, y + 18, 184, 96, { fill, rx: 12 })}${text(x + 110, y + 80, big, { size: 38, weight: 700, anchor: 'middle', font: 'disp' })}${text(x + 18, y + 150, t, { size: 17, weight: 700, font: 'disp' })}${lines.map((l, k) => text(x + 18, y + 180 + k * 20, l, { size: 12, fill: 'ink-2' })).join('')}`, i * .25);
    });
    s += pop(octo(40, 30, 1.3) + text(80, 52, 'Kenapa GitHub?', { size: 20, weight: 700, font: 'disp' }), 0);
    return svg(s, 'Tiga alasan memakai GitHub');
  };

  V.house = () => {
    let s = '';
    const base = (x, stage) => {
      let g = '';
      const roof = `M${x} ${250} L${x + 90} ${170} L${x + 180} ${250}`;
      if (stage === 0) {
        g += path(roof, { stroke: 'ink', sw: 2, dash: '6 5', cls: 'v-draw' });
        g += rect(x + 15, 250, 150, 130, { fill: 'none', stroke: 'ink', sw: 2, rx: 2, cls: 'v-draw' });
        g += path(`M${x + 15} ${315} H${x + 165} M${x + 90} 250 V380`, { stroke: 'ink', sw: 1.5, dash: '4 4' });
      } else {
        g += path(roof + ' Z', { fill: stage === 2 ? 'accent' : 'accent', stroke: 'ink', sw: 2 });
        g += rect(x + 15, 250, 150, 130, { fill: 'yellow-soft', stroke: 'ink', sw: 2, rx: 2 });
        g += rect(x + 75, 320, 30, 60, { fill: 'blue', stroke: 'ink', rx: 2 });
        const winFill = stage === 2 ? 'yellow' : 'card';
        g += rect(x + 32, 275, 34, 30, { fill: winFill, stroke: 'ink', rx: 2 }) + rect(x + 114, 275, 34, 30, { fill: winFill, stroke: 'ink', rx: 2 });
        if (stage === 2) {
          g += `<g><animate attributeName="opacity" values="0;1;1;0;1" dur="2.4s" repeatCount="indefinite"/>${rect(x + 26, 269, 46, 42, { fill: 'none', stroke: 'yellow', sw: 3, rx: 6 })}${rect(x + 108, 269, 46, 42, { fill: 'none', stroke: 'yellow', sw: 3, rx: 6 })}</g>`;
          g += `<circle cx="${x + 165}" cy="${200}" r="12" style="fill:var(--card);stroke:var(--ink);stroke-width:1.5"/><path d="M${x + 165} ${193} v7 l4 3" style="fill:none;stroke:var(--ink);stroke-width:1.5"/>`;
        }
      }
      return g;
    };
    const cols = [
      ['HTML', 'Kerangka & isi', 'judul, teks, gambar, tombol', 'blue'],
      ['CSS', 'Tampilan', 'warna, font, jarak, layout', 'accent'],
      ['JS', 'Interaksi', 'menu, animasi, klik', 'purple'],
    ];
    cols.forEach(([t, a, b, col], i) => {
      const x = 50 + i * 250;
      s += pop(`${rect(x + 40, 40, 100, 36, { fill: `${col === 'accent' ? 'accent-soft' : col + '-soft'}`, stroke: col, rx: 18 })}${text(x + 90, 64, t, { size: 16, weight: 700, anchor: 'middle', fill: col })}${text(x + 90, 106, a, { size: 15, weight: 700, anchor: 'middle', font: 'disp' })}${text(x + 90, 128, b, { size: 11.5, anchor: 'middle', fill: 'ink-2' })}${base(x, i)}`, i * .35);
      if (i < 2) s += pop(text(x + 215, 320, '+', { size: 28, weight: 700, anchor: 'middle', fill: 'muted' }), i * .35 + .2);
    });
    s += text(W / 2, 430, 'AI menulis ketiganya ke dalam SATU file: index.html', { size: 13, weight: 700, anchor: 'middle' });
    return svg(s, 'Analogi rumah: HTML, CSS, JavaScript');
  };

  /* ============ 2. GitHub account ============ */
  V.ghSignup = (focus = 'email') => {
    let s = win(150, 30, 500, 400, { url: 'github.com/signup' });
    s += octo(380, 76, 1.6);
    s += text(400, 136, 'Create your free account', { size: 18, weight: 700, anchor: 'middle', font: 'disp' });
    const vals = { email: 'rani@gmail.com', password: '••••••••••••', username: 'ranidesain' };
    const fields = [['email', 'Email*'], ['password', 'Password*'], ['username', 'Username*']];
    fields.forEach(([k, l], i) => {
      const reached = fields.findIndex((f) => f[0] === focus) >= i;
      s += field(250, 168 + i * 58, 300, l, reached ? vals[k] : '', { focus: k === focus });
    });
    s += field(250, 342, 300, 'Your Country/Region*', 'Indonesia');
    s += btn(250, 392, 300, 30, 'Continue ›', { fill: 'green', color: '#ffffff' });
    const idx = fields.findIndex((f) => f[0] === focus);
    if (focus === 'continue') s += hl(250, 392, 300, 30, .3) + cursor(470, 410);
    else if (idx >= 0) s += hl(250, 174 + idx * 58, 300, 30, .3);
    s += caption();
    return svg(s, 'Form daftar GitHub');
  };

  V.usernameUrl = () => {
    let s = '';
    s += text(60, 70, 'Username', { size: 13, weight: 700, fill: 'ink-2' });
    s += rect(60, 82, 300, 48, { fill: 'card', stroke: 'blue', sw: 2, rx: 8 });
    s += `<clipPath id="typeclip"><rect x="72" y="86" width="0" height="40"><animate attributeName="width" from="0" to="270" dur="1.4s" fill="freeze" begin=".3s"/></rect></clipPath>`;
    s += `<g clip-path="url(#typeclip)">${text(76, 113, 'ranidesain', { size: 20, weight: 700 })}</g>`;
    s += path('M380 106 H430', { stroke: 'accent', sw: 2.5 }) + path('M422 98 L432 106 L422 114', { stroke: 'accent', sw: 2.5 });
    s += pop(`${rect(450, 82 + 3, 300, 48, { fill: 'ink', rx: 8 })}${rect(450, 82, 300, 48, { fill: 'lime', rx: 8 })}${text(600, 112, 'ranidesain.github.io', { size: 16, weight: 700, anchor: 'middle' })}`, 1.6);
    s += pop(text(600, 156, 'alamat website kamu', { size: 12, anchor: 'middle', fill: 'ink-2' }), 1.8);
    const good = ['ranidesain', 'rani-desain', 'raniputri23'];
    const bad = ['Rani Desain!!', 'xXrani_kerenXx', 'akun_tugas_1'];
    s += pop(text(60, 220, 'Bagus', { size: 13, weight: 700, fill: 'green', ls: '.08em' }) + good.map((g, i) => check(72, 252 + i * 40, 10) + text(94, 257 + i * 40, g, { size: 15 })).join(''), .6);
    s += pop(text(430, 220, 'Hindari', { size: 13, weight: 700, fill: 'red', ls: '.08em' }) + bad.map((g, i) => cross(442, 252 + i * 40, 10) + text(464, 257 + i * 40, g, { size: 15 })).join(''), .9);
    s += pop(text(400, 420, 'Huruf kecil · tanpa spasi · profesional · mudah diketik', { size: 13, weight: 700, anchor: 'middle' }), 1.2);
    return svg(s, 'Username GitHub menjadi alamat website');
  };

  V.ghVerify = () => {
    let s = '';
    s += pop(`${win(60, 50, 330, 340, { url: 'github.com/signup' })}${text(225, 120, 'Verify your account', { size: 15, weight: 700, anchor: 'middle', font: 'disp' })}
      ${rect(100, 140, 250, 150, { fill: 'paper', stroke: 'line-2', rx: 10 })}${text(225, 170, 'Selesaikan puzzle', { size: 12, anchor: 'middle', fill: 'ink-2' })}
      ${[0, 1, 2].map((i) => rect(125 + i * 70, 190, 60, 60, { fill: i === 1 ? 'green-soft' : 'card', stroke: i === 1 ? 'green' : 'line-2', sw: i === 1 ? 2.5 : 1.2, rx: 8 })).join('')}
      ${check(225, 220, 12)}${text(225, 340, '1 · Puzzle / captcha', { size: 13, weight: 700, anchor: 'middle' })}`, 0);
    s += pop(`${win(420, 50, 330, 340, { url: 'mail.google.com' })}${text(440, 110, 'GitHub', { size: 12, weight: 700, fill: 'ink-2' })}${text(440, 132, 'Your GitHub launch code', { size: 15, weight: 700, font: 'disp' })}
      ${[...'27183946'].map((d, i) => rect(440 + i * 36, 160, 30, 42, { fill: 'card', rx: 6 }) + text(455 + i * 36, 188, d, { size: 18, weight: 700, anchor: 'middle' })).join('')}
      ${text(440, 236, 'Salin kode ini ke halaman', { size: 12, fill: 'ink-2' })}${text(440, 254, 'GitHub dalam beberapa menit.', { size: 12, fill: 'ink-2' })}
      ${text(585, 340, '2 · Kode dari email', { size: 13, weight: 700, anchor: 'middle' })}`, .5);
    s += pop(hl(440, 160, 282, 42), 1);
    s += caption();
    return svg(s, 'Verifikasi akun GitHub');
  };

  V.ghDashboard = (target = 'new') => {
    let s = win(40, 30, 720, 400, { url: 'github.com' });
    s += octo(60, 74, 1.1) + text(96, 92, 'Dashboard', { size: 14, weight: 700 });
    s += path('M40 116 H760', { stroke: 'line-2', sw: 1 });
    s += rect(60, 136, 200, 270, { fill: 'paper', stroke: 'line-2', sw: 1, rx: 8 });
    s += text(76, 164, 'Top repositories', { size: 12, weight: 700 });
    s += btn(186, 148, 60, 24, 'New', { fill: 'green', color: '#ffffff', size: 12 });
    s += rect(76, 186, 170, 26, { fill: 'card', stroke: 'line-2', sw: 1, rx: 6 }) + text(86, 203, 'Find a repository…', { size: 10.5, fill: 'muted' });
    s += text(76, 240, 'Belum ada repository.', { size: 11, fill: 'muted' });
    s += rect(290, 136, 450, 270, { fill: 'paper', stroke: 'line-2', sw: 1, rx: 8 });
    s += text(310, 170, 'Selamat datang, ranidesain', { size: 15, weight: 700, font: 'disp' });
    [0, 1, 2].forEach((i) => (s += rect(310, 192 + i * 56, 410, 44, { fill: 'card', stroke: 'line-2', sw: 1, rx: 6 })));
    if (target === 'new') s += hl(186, 148, 60, 24, .3) + cursor(225, 164);
    s += caption();
    return svg(s, 'Dashboard GitHub dengan tombol New');
  };

  /* ============ 3. Desain ============ */
  V.sectionWire = () => {
    const secs = [
      ['HERO', 'nama + peran + foto + tombol', 'accent-soft', 90],
      ['TENTANG', 'cerita singkat + skill', 'yellow-soft', 60],
      ['KARYA', '3–6 karya terbaik', 'blue-soft', 100],
      ['KONTAK', 'email · Instagram · Behance · LinkedIn', 'green-soft', 54],
    ];
    let s = '', y = 40;
    s += rect(150, 30, 340, 400 - 0, { fill: 'card', rx: 12 });
    secs.forEach(([t, d, fill, h], i) => {
      s += pop(`${rect(166, y + 4, 308, h, { fill, rx: 8, stroke: 'ink' })}${text(182, y + 28, t, { size: 13, weight: 700, ls: '.08em' })}${text(182, y + 48, d, { size: 11, fill: 'ink-2' })}`, i * .25);
      y += h + 12;
    });
    s += pop(`${rect(530, 120, 230, 170, { fill: 'card', rx: 12 })}${text(548, 152, 'Aturan workshop', { size: 13, weight: 700 })}${check(556, 182, 8)}${text(572, 187, '1 halaman saja', { size: 12 })}${check(556, 214, 8)}${text(572, 219, 'Maks. 4–5 section', { size: 12 })}${check(556, 246, 8)}${text(572, 251, 'Ada versi mobile', { size: 12 })}`, 1.1);
    s += pop(`${rect(40, 160, 90, 60, { fill: 'red-soft', stroke: 'red', rx: 10 })}${text(85, 186, 'Lebih?', { size: 12, weight: 700, anchor: 'middle', fill: 'red' })}${text(85, 204, 'pilih 4', { size: 11, anchor: 'middle', fill: 'red' })}`, 1.4);
    return svg(s, 'Struktur 1 halaman portfolio: Hero, Tentang, Karya, Kontak');
  };

  V.frames = () => {
    let s = rect(20, 20, 760, 420, { fill: '#e9e6e1', stroke: 'line-2', rx: 12 });
    s += text(40, 50, 'Desktop — 1440', { size: 12, weight: 700, fill: '#5d564c' });
    s += pop(rect(40, 60, 470, 340, { fill: '#ffffff', stroke: '#0d99ff', sw: 2, rx: 0 }) + siteMock(41, 61, 468, 338), 0);
    s += text(40, 420, '1440 px', { size: 11, fill: '#0d99ff', weight: 700 });
    s += text(560, 50, 'Mobile — 390', { size: 12, weight: 700, fill: '#5d564c' });
    s += pop(rect(560, 60, 160, 340, { fill: '#ffffff', stroke: '#0d99ff', sw: 2, rx: 0 }) + siteMock(561, 61, 158, 338, { mobile: true }), .4);
    s += text(560, 420, '390 px', { size: 11, fill: '#0d99ff', weight: 700 });
    s += pop(`${rect(600, 160, 170, 54, { fill: 'ink', rx: 10 })}${text(685, 184, 'Isi sama,', { size: 12, anchor: 'middle', fill: 'bg', weight: 700 })}${text(685, 202, 'susunan berbeda', { size: 12, anchor: 'middle', fill: 'bg', weight: 700 })}`, 1);
    return svg(s, 'Dua frame Figma: desktop 1440 dan mobile 390');
  };

  V.figmaExport = () => {
    let s = win(30, 20, 740, 420, { url: 'figma.com/design/…', fill: '#e9e6e1' });
    s += rect(31, 51, 150, 388, { fill: '#2c2c2c', stroke: 'none', rx: 0 });
    s += text(44, 76, 'Layers', { size: 11, weight: 700, fill: '#ffffff' });
    ['Desktop', 'Mobile'].forEach((n, i) => (s += rect(40, 90 + i * 28, 132, 22, { fill: i === 0 ? '#0d99ff' : '#2c2c2c', stroke: 'none', rx: 4 }) + text(52, 105 + i * 28, '# ' + n, { size: 11, fill: '#ffffff' })));
    s += rect(200, 80, 320, 240, { fill: '#ffffff', stroke: '#0d99ff', sw: 2, rx: 0 }) + siteMock(201, 81, 318, 238);
    s += text(200, 72, 'Desktop', { size: 10, fill: '#0d99ff', weight: 700 });
    s += rect(560, 51, 209, 388, { fill: '#2c2c2c', stroke: 'none', rx: 0 });
    s += text(574, 80, 'Design', { size: 11, weight: 700, fill: '#ffffff' });
    s += path('M560 300 H769', { stroke: '#444', sw: 1 });
    s += text(574, 326, 'Export', { size: 12, weight: 700, fill: '#ffffff' });
    s += text(750, 326, '+', { size: 14, weight: 700, fill: '#ffffff', anchor: 'end' });
    s += rect(574, 340, 54, 26, { fill: '#3a3a3a', stroke: 'none', rx: 4 }) + text(601, 357, '2x', { size: 12, anchor: 'middle', fill: '#ffffff', weight: 700 });
    s += rect(636, 340, 70, 26, { fill: '#3a3a3a', stroke: 'none', rx: 4 }) + text(671, 357, 'PNG', { size: 12, anchor: 'middle', fill: '#ffffff', weight: 700 });
    s += rect(574, 378, 180, 30, { fill: '#3a3a3a', stroke: '#666', sw: 1, rx: 5 }) + text(664, 397, 'Export Desktop', { size: 12, anchor: 'middle', fill: '#ffffff' });
    s += hl(574, 340, 132, 26, .4) + hl(574, 378, 180, 30, 1.2) + cursor(690, 396, 100, -120, .9);
    s += caption();
    return svg(s, 'Panel Export di Figma: pilih 2x dan PNG');
  };

  V.assetNames = () => {
    let s = '';
    s += text(60, 60, 'Folder di laptop: portfolio-saya/', { size: 14, weight: 700 });
    const files = [['desain-desktop.png', 'blue'], ['desain-mobile.png', 'blue'], ['foto-profil.jpg', 'accent'], ['karya-1.jpg', 'accent'], ['karya-2.jpg', 'accent'], ['karya-3.jpg', 'accent']];
    files.forEach(([n, col], i) => (s += fileIcon(52 + i * 122, 90, n, col, i * .12)));
    s += pop(`${rect(60, 230, 330, 180, { fill: 'card', rx: 12 })}${text(80, 262, 'Untuk AI (dibaca)', { size: 13, weight: 700, fill: 'blue' })}${text(80, 290, 'desain-desktop.png', { size: 12 })}${text(80, 312, 'desain-mobile.png', { size: 12 })}${text(80, 350, 'Upload ke Gemini.', { size: 12, fill: 'ink-2' })}${text(80, 370, 'Tidak di-upload ke GitHub.', { size: 12, fill: 'ink-2' })}`, .9);
    s += pop(`${rect(410, 230, 330, 180, { fill: 'card', rx: 12 })}${text(430, 262, 'Untuk website (dipakai)', { size: 13, weight: 700, fill: 'accent' })}${text(430, 290, 'foto-profil.jpg, karya-1.jpg …', { size: 12 })}${text(430, 330, 'Upload ke GitHub.', { size: 12, fill: 'ink-2' })}${text(430, 350, 'Nama harus SAMA PERSIS', { size: 12, fill: 'ink-2' })}${text(430, 370, 'dengan nama di prompt.', { size: 12, fill: 'ink-2' })}`, 1.1);
    return svg(s, 'Nama file aset yang konsisten');
  };

  V.colorFont = () => {
    let s = '';
    const sw = [['#23201C', 'Teks'], ['#FDF6EE', 'Latar'], ['#FF6A3D', 'Aksen'], ['#C9DCF6', 'Pendukung']];
    sw.forEach(([hex, n], i) => {
      s += pop(`${rect(60 + i * 120, 70, 100, 100, { fill: hex, rx: 12 })}${text(110 + i * 120, 196, hex, { size: 13, weight: 700, anchor: 'middle' })}${text(110 + i * 120, 216, n, { size: 11, anchor: 'middle', fill: 'ink-2' })}`, i * .15);
    });
    s += pop(`${rect(560, 70, 190, 146, { fill: 'card', rx: 12 })}${text(655, 140, 'Aa', { size: 52, weight: 700, anchor: 'middle', font: 'disp' })}${text(655, 180, 'Poppins', { size: 14, weight: 700, anchor: 'middle' })}${text(655, 200, 'Bold / Regular', { size: 11, anchor: 'middle', fill: 'ink-2' })}`, .7);
    s += pop(`${rect(60, 260, 690, 150, { fill: 'purple-soft', stroke: 'purple', rx: 12 })}${text(80, 292, 'Kenapa harus dicatat?', { size: 14, weight: 700 })}${text(80, 322, 'AI melihat gambar seperti mata manusia: warna dan font hanya ditebak.', { size: 12.5, fill: 'ink-2' })}${text(80, 346, 'Tulis kode HEX dan nama font di prompt → hasil jauh lebih mirip desain.', { size: 12.5, fill: 'ink-2' })}${text(80, 380, 'Cara cek di Figma: klik layer → panel kanan → Fill / Text.', { size: 12.5, weight: 700 })}`, 1);
    return svg(s, 'Catat kode warna HEX dan nama font');
  };

  V.noDesign = () => {
    let s = '';
    s += pop(`${rect(60, 60 + 3, 320, 320, { fill: 'ink', rx: 16 })}${rect(60, 60, 320, 320, { fill: 'card', rx: 16 })}${figmaMark(84, 86, 1.4)}${text(84, 160, 'Opsi A', { size: 12, weight: 700, fill: 'accent', ls: '.08em' })}${text(84, 188, 'Pakai file contoh', { size: 19, weight: 700, font: 'disp' })}${text(84, 220, 'Desain siap pakai dari', { size: 12, fill: 'ink-2' })}${text(84, 238, 'fasilitator. Ganti teks', { size: 12, fill: 'ink-2' })}${text(84, 256, 'dengan data kamu.', { size: 12, fill: 'ink-2' })}${rect(84, 300, 140, 30, { fill: 'lime', rx: 8 })}${text(154, 320, 'Paling cepat', { size: 12, weight: 700, anchor: 'middle' })}`, 0);
    s += pop(`${rect(420, 60, 320, 320, { fill: 'card', rx: 16 })}${sparkle(84 + 336, 86, 1.4, 'purple')}${text(444, 160, 'Opsi B', { size: 12, weight: 700, fill: 'purple', ls: '.08em' })}${text(444, 188, 'Generate dengan AI', { size: 19, weight: 700, font: 'disp' })}${text(444, 220, 'Pakai prompt di samping', { size: 12, fill: 'ink-2' })}${text(444, 238, 'untuk membuat desain', { size: 12, fill: 'ink-2' })}${text(444, 256, 'awal. Cocok untuk di rumah.', { size: 12, fill: 'ink-2' })}${rect(444, 300, 140, 30, { fill: 'purple-soft', stroke: 'purple', rx: 8 })}${text(514, 320, 'Perlu waktu', { size: 12, weight: 700, anchor: 'middle', fill: 'purple' })}`, .3);
    return svg(s, 'Dua opsi jika belum punya desain');
  };

  /* ============ 4. Gemini ============ */
  function geminiShell(inner = '') {
    let s = win(30, 20, 740, 420, { url: 'gemini.google.com' });
    s += sparkle(54, 62, .9, 'blue') + text(84, 80, 'Gemini', { size: 15, weight: 700, font: 'disp' });
    return s + inner;
  }
  V.geminiHome = () => {
    let s = geminiShell();
    s += pop(text(400, 190, 'Halo, Rani', { size: 30, weight: 700, anchor: 'middle', font: 'disp', fill: 'blue' }), 0);
    s += rect(130, 300, 540, 96, { fill: 'paper', stroke: 'line-2', rx: 24 });
    s += text(160, 336, 'Tanya Gemini', { size: 14, fill: 'muted' });
    s += `<circle cx="164" cy="370" r="14" style="fill:var(--card);stroke:var(--line-2)"/>` + text(164, 375, '+', { size: 16, weight: 700, anchor: 'middle' });
    s += rect(190, 357, 90, 26, { fill: 'card', stroke: 'line-2', rx: 13 }) + text(235, 375, 'Tools', { size: 12, anchor: 'middle' });
    s += pop(rect(290, 357, 96, 26, { fill: 'blue-soft', stroke: 'blue', rx: 13 }) + text(338, 375, 'Canvas', { size: 12, anchor: 'middle', weight: 700, fill: 'blue' }), .9);
    s += hl(190, 357, 90, 26, .4) + cursor(240, 372, 140, -100, .3);
    s += caption('Ilustrasi · letak tombol Canvas bisa berubah');
    return svg(s, 'Halaman Gemini: pilih Tools lalu Canvas');
  };
  V.geminiUpload = () => {
    let s = geminiShell();
    s += rect(130, 210, 540, 190, { fill: 'paper', stroke: 'line-2', rx: 24 });
    s += pop(`<defs><linearGradient id="homeg" x1="0" x2="1"><stop offset="0" stop-color="#ff7740"/><stop offset=".5" stop-color="#ff5357"/><stop offset="1" stop-color="#ff94c3"/></linearGradient></defs>` + rect(170, 226, 64, 76, { fill: '#ffffff', stroke: 'line-2', rx: 6 }) + `<rect x="171" y="231" width="62" height="16" style="fill:url(#homeg)"/><rect x="171" y="266" width="62" height="9" style="fill:url(#homeg)"/>` + rect(176, 250, 30, 3, { fill: '#23201c', stroke: 'none', rx: 1 }) + rect(176, 257, 22, 3, { fill: '#8c8478', stroke: 'none', rx: 1 }) + rect(176, 279, 52, 6, { fill: '#ffecf2', stroke: 'none', rx: 1 }) + rect(171, 290, 62, 11, { fill: '#0a0104', stroke: 'none', rx: 0 }) + text(202, 314, 'desain-home.png', { size: 10, anchor: 'middle', fill: 'ink-2' }), .1);
    s += `<clipPath id="pclip"><rect x="150" y="320" width="0" height="50"><animate attributeName="width" from="0" to="500" dur="2s" fill="freeze" begin=".7s"/></rect></clipPath>`;
    s += `<g clip-path="url(#pclip)">${text(156, 336, 'Kamu adalah web developer senior. Saya lampirkan 1 gambar:', { size: 12 })}${text(156, 356, 'desain halaman Home website portfolio (versi desktop)…', { size: 12 })}</g>`;
    s += rect(290, 370, 96, 22, { fill: 'blue-soft', stroke: 'blue', rx: 11 }) + text(338, 385, 'Canvas', { size: 11, anchor: 'middle', weight: 700, fill: 'blue' });
    s += `<circle cx="640" cy="378" r="16" style="fill:var(--blue)"/><path d="M633 378 h12 M640 371 l6 7 -6 7" style="fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>`;
    s += hl(170, 226, 64, 76, .1) + `<g class="v-pop" style="animation-delay:2.6s"><circle class="v-hl" cx="640" cy="378" r="22"/></g>`;
    s += pop(`${rect(130, 110, 300, 60, { fill: 'card', rx: 10 })}${text(146, 136, '1. Klik + → Upload file', { size: 12, weight: 700 })}${text(146, 156, '2. Tempel prompt master', { size: 12, weight: 700 })}`, 0);
    s += pop(`${rect(450, 110, 220, 60, { fill: 'card', rx: 10 })}${text(466, 146, '3. Kirim', { size: 12, weight: 700 })}`, 2.4);
    s += caption();
    return svg(s, 'Upload 1 gambar desain dan tempel prompt');
  };
  V.geminiCanvas = (focus = 'preview') => {
    let s = win(30, 20, 740, 420, { url: 'gemini.google.com' });
    s += rect(31, 51, 230, 388, { fill: 'paper', stroke: 'none', rx: 0 });
    s += rect(48, 70, 196, 64, { fill: 'blue-soft', stroke: 'none', rx: 12 }) + text(60, 96, 'Kamu adalah web', { size: 11 }) + text(60, 114, 'developer. Saya…', { size: 11 });
    s += sparkle(48, 152, .6, 'blue') + text(70, 166, 'Ini website portfolio', { size: 11 }) + text(70, 182, 'kamu dalam 1 file…', { size: 11 });
    s += rect(48, 200, 196, 44, { fill: 'card', stroke: 'line-2', rx: 8 }) + text(60, 227, '‹/› Portfolio Rani', { size: 11, weight: 700 });
    s += path('M262 51 V439', { stroke: 'line-2', sw: 1 });
    s += rect(280, 62, 150, 28, { fill: 'paper', stroke: 'line-2', rx: 14 });
    s += rect(282, 64, 72, 24, { fill: focus === 'code' ? 'card' : 'paper', stroke: 'none', rx: 12 }) + text(318, 81, 'Code', { size: 11, anchor: 'middle', weight: focus === 'code' ? 700 : 400 });
    s += rect(356, 64, 72, 24, { fill: focus !== 'code' ? 'card' : 'paper', stroke: 'none', rx: 12 }) + text(392, 81, 'Preview', { size: 11, anchor: 'middle', weight: focus !== 'code' ? 700 : 400 });
    s += rect(660, 62, 34, 28, { fill: 'card', stroke: 'line-2', rx: 6 }) + `<path d="M670 70 h14 v12 h-14 z M675 82 v3 h4 v-3" style="fill:none;stroke:var(--ink);stroke-width:1.3"/>`;
    s += rect(702, 62, 52, 28, { fill: 'card', stroke: 'line-2', rx: 6 }) + `<path d="M716 70 h10 v10 h-10 z M712 74 v10 h10" style="fill:none;stroke:var(--ink);stroke-width:1.3"/>` + text(740, 81, '', { size: 10 });
    if (focus === 'export') {
      s += rect(280, 104, 474, 320, { fill: '#fdf6ee', stroke: 'line-2', rx: 8 }) + siteMock(281, 105, 472, 318);
      s += rect(600, 62, 96, 28, { fill: 'card', stroke: 'ink', rx: 14 }) + `<path d="M614 69 h8 l4 4 v11 h-12 z" style="fill:none;stroke:var(--ink);stroke-width:1.3"/>` + text(656, 81, 'Export ▾', { size: 11, anchor: 'middle', weight: 700 });
      s += hl(600, 62, 96, 28, .3) + cursor(650, 78, -120, 140, .2);
      s += pop(`${rect(540, 98, 214, 96, { fill: '#24211d', stroke: 'ink', rx: 12 })}${text(586, 128, 'Google Sites', { size: 12, fill: '#c9c0b2' })}<rect x="562" y="118" width="14" height="11" rx="2" style="fill:none;stroke:#c9c0b2;stroke-width:1.3"/>${rect(550, 146, 194, 36, { fill: '#3a352f', stroke: 'none', rx: 8 })}${text(586, 169, 'Download code', { size: 12, weight: 700, fill: '#f1ebe1' })}<path d="M569 156 v10 M564 162 l5 5 l5 -5 M562 172 h14" style="fill:none;stroke:#f1ebe1;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round"/>`, .9);
      s += pop(hl(550, 146, 194, 36), 1.3);
      s += pop(`${rect(300, 330, 250, 80, { fill: 'card', rx: 12 })}${text(316, 354, 'Folder Downloads', { size: 11, fill: 'ink-2', weight: 700 })}${text(316, 378, 'portfolio.html', { size: 12, font: 'code', fill: 'muted' })}${text(316, 398, '→ ganti nama: index.html', { size: 12, font: 'code', weight: 700, fill: 'green' })}`, 1.9);
    } else if (focus === 'code') {
      s += rect(280, 104, 474, 320, { fill: '#1e1b18', stroke: 'none', rx: 8 });
      const code = ['<!DOCTYPE html>', '<html lang="id">', '<head>', '  <style>', '    :root { --aksen: #FF6A3D; }', '    .hero { display: grid; … }', '  </style>', '</head>', '<body>', '  <section class="hero">', '    <h1>Halo, saya Rani.</h1>', '  …'];
      code.forEach((l, i) => (s += pop(text(296, 130 + i * 23, l, { size: 12, font: 'code', fill: i % 4 === 0 ? '#ff9b78' : '#e8e1d5' }), i * .08)));
      s += hl(702, 62, 52, 28, 1) + cursor(728, 78, -80, 160, 1);
      s += pop(`${rect(560, 104, 194, 40, { fill: 'lime', rx: 8 })}${text(657, 129, 'Copy = salin semua kode', { size: 11, anchor: 'middle', weight: 700 })}`, 1.8);
    } else {
      s += rect(280, 104, 474, 320, { fill: '#fdf6ee', stroke: 'line-2', rx: 8 }) + siteMock(281, 105, 472, 318);
      s += hl(356, 64, 72, 24, .3);
      s += pop(`${rect(560, 360, 186, 54, { fill: 'card', rx: 10 })}${text(574, 384, 'Cek: mirip desain?', { size: 11, weight: 700 })}${text(574, 402, 'Belum? Revisi lewat chat.', { size: 11, fill: 'ink-2' })}`, 1);
      s += hl(660, 62, 34, 28, 1.4);
    }
    s += caption();
    return svg(s, focus === 'export' ? 'Export lalu Download code di Canvas' : focus === 'code' ? 'Tab Code di Canvas dan tombol Copy' : 'Preview hasil di Canvas');
  };
  V.aiBackup = () => {
    const ai = [['Gemini', 'Canvas', 'UTAMA', 'blue'], ['ChatGPT', 'free', 'CADANGAN', 'green'], ['Claude', 'free', 'CADANGAN', 'accent']];
    let s = '';
    ai.forEach(([n, sub, tag, col], i) => {
      const x = 60 + i * 240;
      s += pop(`${rect(x, 120 + 3, 200, 200, { fill: 'ink', rx: 16 })}${rect(x, 120, 200, 200, { fill: i === 0 ? 'blue-soft' : 'card', rx: 16 })}${rect(x + 16, 136, 96, 22, { fill: 'card', stroke: col, rx: 11 })}${text(x + 64, 151, tag, { size: 10.5, weight: 700, anchor: 'middle', fill: col })}${sparkle(x + 16, 186, 1.2, col)}${text(x + 16, 260, n, { size: 22, weight: 700, font: 'disp' })}${text(x + 16, 284, sub, { size: 12, fill: 'ink-2' })}`, i * .2);
    });
    s += path('M180 360 C 300 410, 500 410, 620 360', { stroke: 'accent', sw: 2, dash: '6 6' });
    s += pop(`${rect(290, 380, 220, 36, { fill: 'lime', rx: 18 })}${text(400, 403, 'Prompt yang sama', { size: 13, weight: 700, anchor: 'middle' })}`, .8);
    s += text(400, 70, 'Kuota habis? Pindah AI, bukan ulang dari nol.', { size: 17, weight: 700, anchor: 'middle', font: 'disp' });
    return svg(s, 'Gemini utama, ChatGPT dan Claude cadangan');
  };

  /* ============ 5. Upload GitHub ============ */
  V.ghNewRepo = () => {
    let s = win(100, 20, 600, 420, { url: 'github.com/new' });
    s += text(130, 84, 'Create a new repository', { size: 18, weight: 700, font: 'disp' });
    s += path('M130 100 H670', { stroke: 'line-2', sw: 1 });
    s += text(130, 128, 'Owner', { size: 12, weight: 700, fill: 'ink-2' }) + text(290, 128, 'Repository name', { size: 12, weight: 700, fill: 'ink-2' });
    s += rect(130, 136, 140, 32, { fill: 'paper', stroke: 'line-2', rx: 6 }) + text(142, 157, 'ranidesain ▾', { size: 12 });
    s += text(276, 158, '/', { size: 16, weight: 700 });
    s += rect(290, 136, 260, 32, { fill: 'paper', stroke: 'blue', sw: 2, rx: 6 });
    s += `<clipPath id="rclip"><rect x="296" y="140" width="0" height="26"><animate attributeName="width" from="0" to="250" dur="1.4s" fill="freeze" begin=".4s"/></rect></clipPath><g clip-path="url(#rclip)">${text(302, 157, 'ranidesain.github.io', { size: 13, weight: 700 })}</g>`;
    s += pop(check(566, 152, 10), 1.9);
    s += pop(text(290, 188, 'Harus: username kamu + .github.io', { size: 11, fill: 'accent', weight: 700 }), 1.9);
    s += rect(130, 214, 540, 110, { fill: 'paper', stroke: 'line-2', rx: 8 });
    s += `<circle cx="152" cy="242" r="7" style="fill:var(--card);stroke:var(--blue);stroke-width:5"/>` + text(170, 247, 'Public', { size: 13, weight: 700 }) + text(170, 265, 'Wajib Public agar Pages gratis', { size: 11, fill: 'ink-2' });
    s += `<circle cx="152" cy="294" r="7" style="fill:var(--card);stroke:var(--line-2);stroke-width:1.5"/>` + text(170, 299, 'Private', { size: 13, fill: 'muted' });
    s += hl(140, 230, 220, 44, 2.2);
    s += btn(490, 370, 180, 34, 'Create repository', { fill: 'green', color: '#ffffff', size: 12 });
    s += hl(490, 370, 180, 34, 3) + cursor(600, 390, -60, -120, 2.8);
    s += caption();
    return svg(s, 'Membuat repository username.github.io');
  };
  V.ghAddFile = () => {
    let s = win(40, 20, 720, 420, { url: 'github.com/ranidesain/ranidesain.github.io' });
    s += octo(60, 62, .9) + text(90, 78, 'ranidesain / ranidesain.github.io', { size: 13, weight: 700 }) + rect(360, 64, 56, 20, { fill: 'card', stroke: 'line-2', rx: 10 }) + text(388, 78, 'Public', { size: 10, anchor: 'middle' });
    s += path('M40 100 H760', { stroke: 'line-2', sw: 1 });
    s += rect(60, 120, 680, 290, { fill: 'paper', stroke: 'line-2', rx: 8 });
    s += text(80, 150, 'Quick setup — if you’ve done this kind of thing before', { size: 12, weight: 700 });
    s += text(80, 186, 'Get started by', { size: 12, fill: 'ink-2' });
    s += text(194, 186, 'creating a new file', { size: 12, fill: 'blue', weight: 700 });
    s += text(358, 186, 'or', { size: 12, fill: 'ink-2' });
    s += text(384, 186, 'uploading an existing file', { size: 12, fill: 'blue', weight: 700 });
    s += path('M194 190 H344', { stroke: 'blue', sw: 1 }) + path('M384 190 H584', { stroke: 'blue', sw: 1 });
    s += hl(380, 172, 208, 22, .4) + cursor(480, 186, 140, 140, .2);
    s += pop(`${rect(80, 240, 640, 140, { fill: 'card', rx: 10 })}${text(100, 270, 'Dua link penting di repo yang masih kosong:', { size: 12.5, weight: 700 })}${text(100, 300, '“uploading an existing file” → upload index.html (dan foto)', { size: 12, weight: 700 })}${text(100, 326, '“creating a new file” → hanya jika kamu tempel kode manual', { size: 12, fill: 'ink-2' })}${text(100, 360, 'Repo sudah ada isinya? Pakai tombol  Add file ▾', { size: 12, fill: 'ink-2' })}`, 1.2);
    s += caption();
    return svg(s, 'Link uploading an existing file di repo kosong');
  };
  V.ghEditor = () => {
    let s = win(40, 20, 720, 420, { url: 'github.com/ranidesain/ranidesain.github.io/new/main' });
    s += text(64, 80, 'ranidesain.github.io /', { size: 13, weight: 700 });
    s += rect(250, 64, 180, 26, { fill: 'paper', stroke: 'blue', sw: 2, rx: 6 }) + text(260, 82, 'index.html', { size: 13, weight: 700 });
    s += hl(250, 64, 180, 26, .2);
    s += btn(590, 62, 150, 30, 'Commit changes…', { fill: 'green', color: '#ffffff', size: 12 });
    s += rect(60, 108, 680, 310, { fill: 'card', stroke: 'line-2', rx: 8 });
    s += rect(60, 108, 680, 30, { fill: 'paper', stroke: 'line-2', rx: 8 }) + text(76, 128, 'Edit   Preview', { size: 11, weight: 700 });
    const code = ['<!DOCTYPE html>', '<html lang="id">', '<head>', '  <meta charset="UTF-8">', '  <title>Rani — Portfolio</title>', '  <style> … </style>', '</head>', '<body> … </body>', '</html>'];
    code.forEach((l, i) => (s += pop(text(76, 162 + i * 26, String(i + 1).padStart(2, ' '), { size: 11, fill: 'muted' }) + text(104, 162 + i * 26, l, { size: 12, font: 'code' }), .8 + i * .1)));
    s += pop(`${rect(470, 150, 250, 50, { fill: 'lime', rx: 10 })}${text(595, 172, 'Ctrl/Cmd + V', { size: 13, weight: 700, anchor: 'middle' })}${text(595, 190, 'tempel kode dari Gemini', { size: 11, anchor: 'middle' })}`, .7);
    s += hl(590, 62, 150, 30, 2) + cursor(660, 80, -90, 160, 1.9);
    s += caption();
    return svg(s, 'Editor GitHub: nama file index.html, tempel kode, Commit');
  };
  V.ghCommit = () => {
    let s = rect(0, 0, W, H, { fill: 'ink', stroke: 'none', rx: 0 }).replace('fill:var(--ink)', 'fill:var(--ink);opacity:.08');
    s += pop(`${rect(180, 70 + 3, 440, 320, { fill: 'ink', rx: 14 })}${rect(180, 70, 440, 320, { fill: 'card', rx: 14 })}${text(204, 108, 'Commit changes', { size: 16, weight: 700, font: 'disp' })}${path('M180 124 H620', { stroke: 'line-2', sw: 1 })}${text(204, 154, 'Commit message', { size: 12, weight: 700, fill: 'ink-2' })}${rect(204, 162, 392, 32, { fill: 'paper', stroke: 'line-2', rx: 6 })}${text(216, 183, 'Create index.html', { size: 12 })}${text(204, 222, 'Extended description', { size: 12, weight: 700, fill: 'ink-2' })}${rect(204, 230, 392, 50, { fill: 'paper', stroke: 'line-2', rx: 6 })}${text(216, 252, '(boleh kosong)', { size: 11, fill: 'muted' })}${`<circle cx="214" cy="310" r="7" style="fill:var(--card);stroke:var(--blue);stroke-width:5"/>`}${text(230, 314, 'Commit directly to the main branch', { size: 11.5 })}`, 0);
    s += btn(436, 340, 160, 32, 'Commit changes', { fill: 'green', color: '#ffffff', size: 12 });
    s += hl(436, 340, 160, 32, .6) + cursor(520, 358, -120, -140, .5);
    s += caption();
    return svg(s, 'Dialog Commit changes');
  };
  V.ghUpload = (mode = 'foto') => {
    let s = win(40, 20, 720, 420, { url: 'github.com/ranidesain/ranidesain.github.io/upload/main' });
    if (mode === 'html') {
      s += rect(80, 70, 640, 220, { fill: 'paper', stroke: 'blue', sw: 2, rx: 12 }).replace('stroke-width:2', 'stroke-width:2;stroke-dasharray:8 6');
      s += text(400, 260, 'Drag file ke sini atau choose your files', { size: 13, anchor: 'middle', fill: 'ink-2' });
      s += `<g class="v-float">${fileIcon(372, 110, 'index.html', 'accent', .2)}</g>`;
      s += pop(`${rect(80, 310, 640, 60, { fill: 'card', stroke: 'line-2', rx: 8 })}${check(104, 340, 9)}${text(122, 345, 'index.html · 1 file siap di-commit', { size: 12, weight: 700 })}`, 1.1);
      s += btn(560, 390, 160, 32, 'Commit changes', { fill: 'green', color: '#ffffff', size: 12 });
      s += hl(560, 390, 160, 32, 1.5);
      s += caption();
      return svg(s, 'Upload index.html ke GitHub');
    }
    s += rect(80, 70, 640, 220, { fill: 'paper', stroke: 'blue', sw: 2, rx: 12 }).replace('stroke-width:2', 'stroke-width:2;stroke-dasharray:8 6');
    s += text(400, 260, 'Drag file ke sini atau choose your files', { size: 13, anchor: 'middle', fill: 'ink-2' });
    const files = ['foto-profil.jpg', 'karya-1.jpg', 'karya-2.jpg', 'karya-3.jpg'];
    files.forEach((n, i) => (s += `<g class="v-float" style="animation-delay:${i * .3}s">${fileIcon(150 + i * 140, 110, n, 'accent', i * .25)}</g>`));
    s += pop(`${rect(80, 310, 640, 60, { fill: 'card', stroke: 'line-2', rx: 8 })}${check(104, 340, 9)}${text(122, 345, '4 file siap · nama sama persis dengan di kode', { size: 12, weight: 700 })}`, 1.3);
    s += btn(560, 390, 160, 32, 'Commit changes', { fill: 'green', color: '#ffffff', size: 12 });
    s += hl(560, 390, 160, 32, 1.6);
    s += caption();
    return svg(s, 'Upload foto ke GitHub');
  };

  /* ============ 6. Live ============ */
  V.ghPages = () => {
    let s = win(40, 20, 720, 420, { url: 'github.com/ranidesain/ranidesain.github.io/settings/pages' });
    const tabs = ['Code', 'Issues', 'Actions', 'Settings'];
    tabs.forEach((t, i) => (s += text(64 + i * 90, 78, t, { size: 12, weight: t === 'Settings' ? 700 : 400 })));
    s += path('M334 86 H404', { stroke: 'accent', sw: 3 });
    s += path('M40 92 H760', { stroke: 'line-2', sw: 1 });
    ['General', 'Branches', 'Actions', 'Pages', 'Secrets'].forEach((t, i) => {
      if (t === 'Pages') s += rect(60, 106 + i * 32, 150, 26, { fill: 'blue-soft', stroke: 'none', rx: 6 });
      s += text(74, 124 + i * 32, t, { size: 12, weight: t === 'Pages' ? 700 : 400 });
    });
    s += hl(60, 202, 150, 26, .3);
    s += text(240, 128, 'GitHub Pages', { size: 18, weight: 700, font: 'disp' });
    s += pop(`${rect(240, 146, 500, 74, { fill: 'green-soft', stroke: 'green', rx: 8 })}${check(262, 174, 10)}${text(282, 178, 'Your site is live at', { size: 12.5 })}${text(282, 200, 'https://ranidesain.github.io/', { size: 13, weight: 700 })}`, 1);
    s += btn(610, 166, 110, 30, 'Visit site', { fill: 'card', size: 12 });
    s += hl(610, 166, 110, 30, 1.6);
    s += text(240, 256, 'Build and deployment', { size: 13, weight: 700 });
    s += text(240, 282, 'Source: Deploy from a branch', { size: 12, fill: 'ink-2' });
    s += rect(240, 296, 130, 28, { fill: 'paper', stroke: 'line-2', rx: 6 }) + text(254, 315, 'main ▾', { size: 12 });
    s += rect(380, 296, 110, 28, { fill: 'paper', stroke: 'line-2', rx: 6 }) + text(394, 315, '/ (root) ▾', { size: 12 });
    s += text(240, 360, 'Repo bernama username.github.io biasanya aktif otomatis.', { size: 11.5, fill: 'ink-2' });
    s += text(240, 380, 'Tidak aktif? Pilih main + /(root) lalu Save.', { size: 11.5, fill: 'ink-2' });
    s += caption();
    return svg(s, 'Settings > Pages menampilkan Your site is live');
  };
  V.ghActions = () => {
    let s = win(40, 20, 720, 420, { url: 'github.com/ranidesain/ranidesain.github.io/actions' });
    s += text(64, 84, 'All workflows', { size: 16, weight: 700, font: 'disp' });
    s += rect(64, 110, 672, 90, { fill: 'paper', stroke: 'line-2', rx: 8 });
    s += `<g><circle cx="92" cy="140" r="10" style="fill:var(--yellow)"><animate attributeName="opacity" values="1;0;0" keyTimes="0;.66;1" dur="4.5s" fill="freeze"/></circle></g>`;
    s += `<g style="opacity:0">${check(92, 140, 10)}<animate attributeName="opacity" values="0;0;1" keyTimes="0;.66;1" dur="4.5s" fill="freeze"/></g>`;
    s += text(114, 145, 'pages build and deployment', { size: 13, weight: 700 });
    s += text(114, 168, 'Create index.html · main', { size: 11.5, fill: 'ink-2' });
    s += rect(114, 180, 400, 8, { fill: 'card', stroke: 'line-2', sw: 1, rx: 4 });
    s += `<rect class="v-fillbar" x="114" y="180" width="400" height="8" rx="4" style="fill:var(--green)"/>`;
    s += pop(text(530, 188, '± 1–2 menit', { size: 12, weight: 700 }), .4);
    s += pop(`${rect(64, 230, 672, 170, { fill: 'card', rx: 10 })}${text(84, 262, 'Apa yang terjadi?', { size: 13, weight: 700 })}${text(84, 292, '1. GitHub mengambil file dari repo kamu', { size: 12 })}${text(84, 318, '2. Menyalin ke server GitHub Pages', { size: 12 })}${text(84, 344, '3. Website bisa diakses di username.github.io', { size: 12 })}${text(84, 378, 'Kuning = proses · Hijau = selesai · Merah = cek Troubleshoot', { size: 11.5, fill: 'ink-2' })}`, 1);
    s += caption();
    return svg(s, 'Tab Actions: proses deploy');
  };
  V.phoneTest = () => {
    let s = '';
    s += pop(win(40, 60, 440, 320, { url: 'ranidesain.github.io' }) + siteMock(41, 91, 438, 288), 0);
    s += pop(phone(540, 40, 180, 360, siteMock(549, 62, 162, 330, { mobile: true })), .4);
    s += pop(`${rect(80, 400, 640, 44, { fill: 'card', rx: 10 })}${check(104, 422, 9)}${text(122, 427, 'Laptop', { size: 12 })}${check(214, 422, 9)}${text(232, 427, 'HP sendiri', { size: 12 })}${check(354, 422, 9)}${text(372, 427, 'HP teman', { size: 12 })}${check(484, 422, 9)}${text(502, 427, 'Mode incognito', { size: 12 })}`, .9);
    return svg(s, 'Tes website di laptop dan HP');
  };
  V.bugs = () => {
    const b = [['404', 'Halaman tidak ditemukan', 'Nama repo / file salah, atau belum selesai deploy.'], ['🖼', 'Gambar tidak muncul', 'Nama file foto beda dengan di kode (huruf besar/kecil!).'], ['📱', 'Tampilan HP berantakan', 'Minta AI perbaiki bagian mobile, salin ulang kodenya.']];
    let s = '';
    b.forEach(([ic, t, d], i) => {
      const x = 40 + i * 250;
      const words = d.split(' '); let lines = [''], li = 0;
      words.forEach((wd) => { if ((lines[li] + ' ' + wd).length > 24) { lines.push(wd); li++; } else lines[li] = (lines[li] + ' ' + wd).trim(); });
      s += pop(`${rect(x, 80 + 3, 220, 300, { fill: 'ink', rx: 16 })}${rect(x, 80, 220, 300, { fill: 'card', rx: 16 })}${rect(x + 18, 98, 184, 90, { fill: 'red-soft', stroke: 'red', rx: 12 })}${text(x + 110, 156, ic, { size: 34, weight: 700, anchor: 'middle', font: 'disp', fill: 'red' })}${t.length > 22 ? text(x + 18, 222, t.slice(0, 22), { size: 13, weight: 700 }) + text(x + 18, 240, t.slice(22).trim(), { size: 13, weight: 700 }) : text(x + 18, 222, t, { size: 13, weight: 700 })}${lines.map((l, k) => text(x + 18, 276 + k * 20, l, { size: 12, fill: 'ink-2' })).join('')}`, i * .2);
    });
    s += text(400, 50, '3 masalah paling sering — dan solusinya', { size: 17, weight: 700, anchor: 'middle', font: 'disp' });
    return svg(s, 'Masalah umum');
  };

  /* ============ 7. Iterasi ============ */
  V.iterateLoop = () => {
    const cx = 400, cy = 240, r = 150;
    const steps = [['revisi: ...', 'prompt ke agent', 'purple-soft'], ['Preview', 'refresh browser', 'blue-soft'], ['Accept / undo', 'pilih hasil', 'yellow-soft'], ['push', 'commit + kirim', 'green-soft'], ['Live', '± 1–2 menit', 'lime']];
    let s = `<path id="loop" d="M ${cx} ${cy - r} a ${r} ${r} 0 1 1 -0.1 0" style="fill:none;stroke:var(--ink);stroke-width:1.5;stroke-dasharray:6 6"/>`;
    s += `<circle r="8" style="fill:var(--accent)"><animateMotion dur="6s" repeatCount="indefinite"><mpath href="#loop"/></animateMotion></circle>`;
    steps.forEach(([t, sub, fill], i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / steps.length;
      const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      s += pop(`${rect(x - 75, y - 28 + 3, 150, 56, { fill: 'ink', rx: 12 })}${rect(x - 75, y - 28, 150, 56, { fill, rx: 12 })}${text(x, y - 3, t, { size: 13, weight: 700, anchor: 'middle', font: 'disp' })}${text(x, y + 15, sub, { size: 10.5, anchor: 'middle', fill: 'ink-2' })}`, i * .2);
    });
    s += text(cx, cy + 6, 'ulangi', { size: 16, weight: 700, anchor: 'middle', fill: 'muted' });
    return svg(s, 'Siklus revisi: prompt, preview, accept, push, live');
  };
  V.ghHistory = () => {
    let s = win(80, 30, 640, 400, { url: 'github.com/ranidesain/ranidesain.github.io/commits/main' });
    s += text(110, 90, 'Commits', { size: 17, weight: 700, font: 'disp' });
    const c = [['Ganti warna tombol jadi oranye', '5 menit lalu'], ['Perbaiki tampilan mobile', '18 menit lalu'], ['Add files via upload', '35 menit lalu'], ['Create index.html', '40 menit lalu']];
    c.forEach(([m, t], i) => {
      s += pop(`${rect(110, 110 + i * 70, 580, 58, { fill: i === 0 ? 'lime' : 'paper', stroke: 'line-2', rx: 8 })}<circle cx="132" cy="${139 + i * 70}" r="6" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>${text(150, 135 + i * 70, m, { size: 13, weight: 700 })}${text(150, 154 + i * 70, 'ranidesain · ' + t, { size: 11, fill: 'ink-2' })}${text(670, 144 + i * 70, i === 3 ? 'versi pertama' : '', { size: 10.5, anchor: 'end', fill: 'ink-2' })}`, i * .15);
    });
    s += path('M132 145 V355', { stroke: 'ink', sw: 2 }).replace('stroke-linecap:round', 'stroke-linecap:round;opacity:.3');
    s += caption();
    return svg(s, 'Riwayat commit');
  };

  /* ============ 8. MCP ============ */
  V.mcpDiagram = () => {
    let s = '';
    s += node(40, 150, 170, 150, 'Figma', 'file desain kamu', { fill: 'yellow-soft', icon: figmaMark(113, 180, 1.4), delay: 0 });
    s += node(315, 150, 170, 150, 'MCP server', 'penerjemah', { fill: 'purple-soft', icon: text(400, 220, '⇄', { size: 34, weight: 700, anchor: 'middle', fill: 'purple' }), delay: .3 });
    s += node(590, 150, 170, 150, 'AI agent', 'menulis kode', { fill: 'blue-soft', icon: sparkle(661, 180, 1.2, 'blue'), delay: .6 });
    s += path('M215 210 H310', { stroke: 'ink', sw: 2, id: 'm1' }) + path('M490 210 H585', { stroke: 'ink', sw: 2, id: 'm2' });
    s += path('M585 245 H490', { stroke: 'ink', sw: 1.5, dash: '5 5', id: 'm3' }) + path('M310 245 H215', { stroke: 'ink', sw: 1.5, dash: '5 5', id: 'm4' });
    s += `<circle r="6" style="fill:var(--accent)"><animateMotion dur="1.6s" repeatCount="indefinite" begin="1s"><mpath href="#m1"/></animateMotion></circle><circle r="6" style="fill:var(--accent)"><animateMotion dur="1.6s" repeatCount="indefinite" begin="1.8s"><mpath href="#m2"/></animateMotion></circle>`;
    s += text(262, 200, 'data', { size: 10.5, anchor: 'middle', fill: 'ink-2' }) + text(538, 238, 'tanya', { size: 10.5, anchor: 'middle', fill: 'ink-2' });
    const tags = ['layer & nama', 'warna HEX', 'font & ukuran', 'jarak (auto layout)', 'komponen'];
    tags.forEach((t, i) => (s += pop(`${rect(60 + i * 140, 350, 128, 30, { fill: 'card', stroke: 'line-2', rx: 15 })}${text(124 + i * 140, 370, t, { size: 11, anchor: 'middle' })}`, 1 + i * .12)));
    s += text(400, 80, 'MCP: AI membaca file Figma langsung, bukan menebak dari gambar', { size: 15, weight: 700, anchor: 'middle', font: 'disp' });
    s += text(400, 420, 'Data yang AI terima lewat MCP', { size: 11, anchor: 'middle', fill: 'ink-2' });
    return svg(s, 'Cara kerja Figma MCP');
  };
  V.imageVsMcp = () => {
    let s = '';
    const rows = [['Input', 'PNG/JPG', 'Link frame Figma'], ['Warna & font', 'Ditebak', 'Tepat (dibaca)'], ['Setup', 'Tidak ada', 'Aplikasi AI + MCP'], ['Biaya', 'Gratis', 'Sering perlu paket berbayar'], ['Cocok untuk', 'Pemula, workshop', 'Proyek serius, tim']];
    s += rect(60, 60, 680, 360, { fill: 'card', rx: 14 });
    s += text(300, 100, 'Jalur Gambar', { size: 14, weight: 700, anchor: 'middle', fill: 'accent' }) + text(560, 100, 'Jalur MCP', { size: 14, weight: 700, anchor: 'middle', fill: 'purple' });
    s += rect(190, 72, 220, 340, { fill: 'accent-soft', stroke: 'none', rx: 10 }).replace('fill:var(--accent-soft)', 'fill:var(--accent-soft);opacity:.5');
    rows.forEach(([k, a, b], i) => {
      const y = 150 + i * 56;
      s += pop(`${text(80, y, k, { size: 12, weight: 700, fill: 'ink-2' })}${text(300, y, a, { size: 13, anchor: 'middle' })}${text(560, y, b, { size: 13, anchor: 'middle' })}${path(`M80 ${y + 20} H720`, { stroke: 'line', sw: 1 })}`, i * .15);
    });
    s += text(300, 128, '← hari ini', { size: 11, anchor: 'middle', fill: 'accent' });
    return svg(s, 'Perbandingan jalur gambar dan jalur MCP');
  };
  V.mcpFlow = () => {
    const st = [['1', 'Buka file Figma', 'pilih frame'], ['2', 'Copy link', 'klik kanan → Copy link to selection'], ['3', 'Tempel ke AI agent', 'yang sudah terhubung MCP'], ['4', 'AI baca & tulis kode', 'lalu kamu review']];
    let s = '';
    st.forEach(([n, t, d], i) => {
      const y = 50 + i * 95;
      s += pop(`${rect(140, y + 3, 520, 76, { fill: 'ink', rx: 14 })}${rect(140, y, 520, 76, { fill: i % 2 ? 'paper' : 'card', rx: 14 })}<circle cx="184" cy="${y + 38}" r="20" style="fill:var(--purple-soft);stroke:var(--purple);stroke-width:1.5"/>${text(184, y + 45, n, { size: 16, weight: 700, anchor: 'middle', fill: 'purple' })}${text(220, y + 34, t, { size: 15, weight: 700, font: 'disp' })}${text(220, y + 56, d, { size: 12, fill: 'ink-2' })}`, i * .25);
    });
    return svg(s, 'Alur demo Figma MCP');
  };

  /* ============ 9. Lanjut ============ */
  V.nextSteps = () => {
    const cards = [['Domain sendiri', 'ranidesain.com', 'Beli domain, sambungkan di Settings > Pages.', 'yellow-soft'], ['Multi-halaman', 'karya-1.html', 'Halaman detail untuk tiap karya.', 'blue-soft'], ['Belajar dasar', 'HTML & CSS', 'Supaya bisa edit kecil tanpa AI.', 'green-soft'], ['Update rutin', 'tiap semester', 'Tambah karya baru, hapus yang lama.', 'purple-soft']];
    let s = '';
    cards.forEach(([t, big, d, fill], i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = 60 + col * 350, y = 40 + row * 200;
      s += pop(`${rect(x, y + 3, 330, 180, { fill: 'ink', rx: 16 })}${rect(x, y, 330, 180, { fill: 'card', rx: 16 })}${rect(x + 18, y + 18, 294, 60, { fill, rx: 10 })}${text(x + 34, y + 56, big, { size: 18, weight: 700, font: 'disp' })}${text(x + 18, y + 112, t, { size: 15, weight: 700 })}${text(x + 18, y + 140, d, { size: 11.5, fill: 'ink-2' })}`, i * .15);
    });
    return svg(s, 'Langkah lanjut');
  };
  V.aiPlus = () => {
    const st = [['Scan QR', 'dari fasilitator'], ['Checkout', 'Belajar · Rp1'], ['Bayar', 'metode di Tokopedia'], ['Redeem', 'Riwayat Transaksi'], ['Mulai uji coba', 'pilih akun Google']];
    let s = '';
    const w = 130, gap = 14, x0 = (W - (st.length * w + (st.length - 1) * gap)) / 2;
    s += path(`M${x0 + w / 2} 230 H${x0 + (st.length - 1) * (w + gap) + w / 2}`, { stroke: 'ink', sw: 2, dash: '6 6' });
    st.forEach(([t, d], i) => {
      const x = x0 + i * (w + gap);
      s += pop(`${rect(x, 180 + 3, w, 100, { fill: 'ink', rx: 14 })}${rect(x, 180, w, 100, { fill: i === 4 ? 'lime' : 'card', rx: 14 })}${text(x + w / 2, 214, String(i + 1), { size: 18, weight: 700, anchor: 'middle', fill: 'accent' })}${text(x + w / 2, 244, t, { size: 13, weight: 700, anchor: 'middle', font: 'disp' })}${text(x + w / 2, 264, d, { size: 10, anchor: 'middle', fill: 'ink-2' })}`, i * .2);
    });
    s += text(400, 110, 'Bonus: Google AI Plus 12 bulan', { size: 20, weight: 700, anchor: 'middle', font: 'disp' });
    s += text(400, 136, 'Opsional · tidak wajib untuk workshop', { size: 12, anchor: 'middle', fill: 'ink-2' });
    s += pop(`${rect(150, 320, 500, 70, { fill: 'yellow-soft', stroke: 'yellow', rx: 12 })}${text(400, 350, 'Cek tanggal perpanjangan otomatis', { size: 12.5, weight: 700, anchor: 'middle' })}${text(400, 370, 'di akun Google > Pembayaran & langganan', { size: 12, anchor: 'middle', fill: 'ink-2' })}`, 1.2);
    return svg(s, 'Langkah klaim Google AI Plus');
  };


  /* ============ 10. Take-home: laptop ============ */
  function term(x, y, w, h, lines, o = {}) {
    const { title = 'Terminal', delay = 0, step = .35 } = o;
    let s = rect(x, y + 3, w, h, { fill: 'ink', rx: 12 }) + rect(x, y, w, h, { fill: '#1e1b18', rx: 12 });
    s += `<circle cx="${x + 16}" cy="${y + 15}" r="4.5" style="fill:var(--red)"/><circle cx="${x + 30}" cy="${y + 15}" r="4.5" style="fill:var(--yellow)"/><circle cx="${x + 44}" cy="${y + 15}" r="4.5" style="fill:var(--green)"/>`;
    s += text(x + w / 2, y + 19, title, { size: 11, anchor: 'middle', fill: '#8f877b' });
    lines.forEach((l, i) => {
      const [t, col = '#f1ebe1'] = Array.isArray(l) ? l : [l];
      s += pop(text(x + 18, y + 52 + i * 24, t, { size: 13, font: 'code', fill: col }), delay + i * step);
    });
    return s;
  }
  V.webVsEditor = () => {
    let s = text(400, 44, 'Dua cara edit website kamu', { size: 18, weight: 700, anchor: 'middle', font: 'disp' });
    const col = (x, title, sub, fill, rows, d) => {
      let g = rect(x, 70 + 3, 330, 330, { fill: 'ink', rx: 16 }) + rect(x, 70, 330, 330, { fill: 'card', rx: 16 });
      g += rect(x + 16, 86, 298, 56, { fill, rx: 10 }) + text(x + 32, 112, title, { size: 16, weight: 700, font: 'disp' }) + text(x + 32, 131, sub, { size: 11, fill: 'ink-2' });
      rows.forEach(([ok, t], i) => {
        const y = 176 + i * 46;
        g += (ok ? check(x + 34, y, 10) : cross(x + 34, y, 10)) + text(x + 56, y + 5, t, { size: 13 });
      });
      return pop(g, d);
    };
    s += col(50, 'github.com', 'yang kita pakai di workshop', 'blue-soft', [[1, 'Tanpa install apa pun'], [1, 'Cocok untuk edit kecil'], [0, 'Copy-paste kode dari AI'], [0, 'Tidak ada preview sebelum live'], [0, 'Edit 1 file per commit']], 0);
    s += col(420, 'Editor + AI agent', 'Antigravity di laptop', 'green-soft', [[1, 'Agent ubah file langsung'], [1, 'Preview di browser dulu'], [1, 'Edit banyak file sekaligus'], [1, 'Agent bisa commit & push'], [0, 'Perlu install Git + editor']], .3);
    s += pop(rect(296, 416, 208, 26, { fill: 'yellow-soft', stroke: 'yellow', rx: 13 }) + text(400, 433, 'Take-home · opsional', { size: 11.5, weight: 700, anchor: 'middle' }), .7);
    return svg(s, 'Perbandingan edit di github.com dan di editor');
  };
  V.gitInstall = () => {
    let s = text(400, 40, 'Install Git, lalu cek versinya', { size: 17, weight: 700, anchor: 'middle', font: 'disp' });
    s += pop(term(120, 70, 560, 150, [
      ['$ git --version', '#f1ebe1'],
      ['git version 2.x.x', '#6cc485'],
    ], { title: 'Terminal (Mac) / Git Bash (Windows)', delay: .3, step: .6 }), 0);
    s += pop(rect(250, 232, 300, 34, { fill: 'green-soft', stroke: 'green', rx: 17 }) + check(272, 249, 9) + text(290, 254, 'Muncul angka versi = berhasil', { size: 12.5, weight: 700, fill: 'green' }), 1.4);
    s += pop(rect(60, 292, 330, 120, { fill: 'card', rx: 12 }) + text(78, 322, 'Mac', { size: 14, weight: 700, font: 'disp' }) + text(78, 346, 'Ketik git --version di Terminal.', { size: 12, fill: 'ink-2' }) + text(78, 366, 'Belum ada? Muncul tawaran install', { size: 12, fill: 'ink-2' }) + text(78, 386, 'Command Line Tools → Install.', { size: 12, fill: 'ink-2' }), 1.8);
    s += pop(rect(410, 292, 330, 120, { fill: 'card', rx: 12 }) + text(428, 322, 'Windows', { size: 14, weight: 700, font: 'disp' }) + text(428, 346, 'Install Git for Windows (git-scm.com),', { size: 12, fill: 'ink-2' }) + text(428, 366, 'pilihan default. Lalu buka Git Bash', { size: 12, fill: 'ink-2' }) + text(428, 386, 'dan ketik git --version.', { size: 12, fill: 'ink-2' }), 2);
    s += caption();
    return svg(s, 'Install Git dan cek versi');
  };
  V.cloneFlow = () => {
    let s = text(400, 40, 'git clone = download repo ke laptop', { size: 17, weight: 700, anchor: 'middle', font: 'disp' });
    s += pop(rect(50, 90 + 3, 220, 170, { fill: 'ink', rx: 16 }) + rect(50, 90, 220, 170, { fill: 'card', rx: 16 }) + octo(142, 112, 1.3) + text(160, 180, 'GitHub', { size: 15, weight: 700, anchor: 'middle', font: 'disp' }) + text(160, 202, 'rani.github.io', { size: 11.5, anchor: 'middle', fill: 'ink-2', font: 'code' }) + text(160, 230, 'online', { size: 11, anchor: 'middle', fill: 'green', weight: 700 }), 0);
    s += path('M285 175 H505', { stroke: 'ink', sw: 2, dash: '6 6', id: 'cl1' }) + path('M495 167 l10 8 l-10 8', { stroke: 'ink', sw: 2 });
    s += `<circle r="7" style="fill:var(--accent)"><animateMotion dur="1.6s" repeatCount="indefinite" begin=".6s"><mpath href="#cl1"/></animateMotion></circle>`;
    s += text(395, 160, 'git clone', { size: 13, anchor: 'middle', font: 'code', weight: 700 });
    s += pop(rect(520, 90 + 3, 230, 170, { fill: 'ink', rx: 16 }) + rect(520, 90, 230, 170, { fill: 'card', rx: 16 }) +
      path('M546 108 h20 l6 7 h30 v6 h-56 z', { fill: 'yellow', stroke: 'ink' }) + path('M546 121 h56 v34 h-56 z', { fill: 'yellow-soft', stroke: 'ink' }) + text(616, 141, 'laptop', { size: 12, weight: 700, fill: 'ink-2' }) +
      ['rani.github.io/', '  index.html', '  foto-profil.jpg', '  karya-1.jpg ...'].map((t, i) => text(546, 184 + i * 19, t, { size: 12, font: 'code', fill: i ? 'ink' : 'ink-2', weight: i ? 400 : 700 })).join(''), .9);
    s += pop(term(50, 290, 700, 130, [
      ['$ git clone https://github.com/rani/rani.github.io.git', '#f1ebe1'],
      ['Cloning into \'rani.github.io\'... done.', '#6cc485'],
      ['$ cd rani.github.io', '#f1ebe1'],
    ], { delay: 1.2 }), 1.1);
    return svg(s, 'Clone repo dari GitHub ke laptop');
  };
  V.gitBasics = () => {
    let s = text(400, 36, 'Siklus kerja git', { size: 18, weight: 700, anchor: 'middle', font: 'disp' });
    const st = [
      ['pull', 'ambil terbaru', 'blue-soft'],
      ['edit', 'ubah file', 'yellow-soft'],
      ['status', 'cek perubahan', 'card'],
      ['add .', 'pilih semua', 'card'],
      ['commit', 'catat + pesan', 'purple-soft'],
      ['push', 'kirim ke GitHub', 'lime'],
    ];
    const w = 108, gap = 18, x0 = (W - (st.length * w + (st.length - 1) * gap)) / 2, y = 96;
    st.forEach(([t, d, fill], i) => {
      const x = x0 + i * (w + gap);
      if (i) s += path(`M${x - gap + 3} ${y + 45} h${gap - 6}`, { stroke: 'ink', sw: 2 }) + path(`M${x - 8} ${y + 40} l5 5 l-5 5`, { stroke: 'ink', sw: 2 });
      s += pop(rect(x, y + 3, w, 90, { fill: 'ink', rx: 12 }) + rect(x, y, w, 90, { fill, rx: 12 }) + text(x + w / 2, y + 28, String(i + 1), { size: 12, weight: 700, anchor: 'middle', fill: 'accent' }) + text(x + w / 2, y + 54, t, { size: 15, weight: 700, anchor: 'middle', font: 'code' }) + text(x + w / 2, y + 74, d, { size: 10.5, anchor: 'middle', fill: 'ink-2' }), i * .18);
    });
    s += path(`M${x0 + 5 * (w + gap) + w / 2} ${y + 96} V${y + 128} H${x0 + w / 2} V${y + 100}`, { stroke: 'muted', sw: 1.5, dash: '5 5' });
    s += text(400, y + 146, 'ulangi setiap kali ada perubahan', { size: 11.5, anchor: 'middle', fill: 'ink-2' });
    s += pop(term(110, 270, 580, 170, [
      ['$ git status', '#f1ebe1'],
      ['modified:   index.html', '#ff7a50'],
      ['$ git add .', '#f1ebe1'],
      ['$ git commit -m "Ganti foto profil"', '#f1ebe1'],
      ['$ git push   → main -> main ✓', '#6cc485'],
    ], { delay: 1.3, step: .3 }), 1.2);
    return svg(s, 'Siklus perintah git dasar');
  };
  V.agInstall = () => {
    let s = text(400, 40, 'Install Antigravity', { size: 18, weight: 700, anchor: 'middle', font: 'disp' });
    const st = [['Buka', 'antigravity.google/download'], ['Download', 'Mac .dmg · Windows .exe'], ['Install', 'Mac: seret ke Applications'], ['Login', 'akun Google']];
    const w = 160, gap = 20, x0 = (W - (st.length * w + (st.length - 1) * gap)) / 2;
    s += path(`M${x0 + w / 2} 150 H${x0 + 3 * (w + gap) + w / 2}`, { stroke: 'ink', sw: 2, dash: '6 6' });
    st.forEach(([t, d], i) => {
      const x = x0 + i * (w + gap);
      s += pop(rect(x, 100 + 3, w, 100, { fill: 'ink', rx: 14 }) + rect(x, 100, w, 100, { fill: i === 3 ? 'lime' : 'card', rx: 14 }) + text(x + w / 2, 132, String(i + 1), { size: 18, weight: 700, anchor: 'middle', fill: 'accent' }) + text(x + w / 2, 160, t, { size: 15, weight: 700, anchor: 'middle', font: 'disp' }) + text(x + w / 2, 182, d, { size: 10, anchor: 'middle', fill: 'ink-2' }), i * .2);
    });
    s += pop(rect(110, 240, 580, 120, { fill: 'card', rx: 14 }) +
      text(134, 272, 'Paket individu: gratis', { size: 14, weight: 700 }) + check(680 - 14, 266, 10) +
      text(134, 298, 'Kuota agent terbatas. Habis? Tunggu kuota reset,', { size: 12, fill: 'ink-2' }) +
      text(134, 318, 'atau pakai Google AI Pro/Ultra untuk kuota lebih besar.', { size: 12, fill: 'ink-2' }) +
      text(134, 342, 'Info paket bisa berubah · cek antigravity.google', { size: 11, fill: 'muted' }), 1);
    s += pop(rect(110, 378, 580, 44, { fill: 'yellow-soft', stroke: 'yellow', rx: 12 }) + text(400, 405, 'Antigravity = aplikasi AI agent Google yang bekerja di folder kamu', { size: 12.5, weight: 700, anchor: 'middle' }), 1.3);
    s += caption();
    return svg(s, 'Langkah install Antigravity');
  };
  function agWin(x, y, w, h) {
    let s = win(x, y, w, h, { url: '' });
    s += text(x + w / 2, y + 19, 'Antigravity', { size: 11, anchor: 'middle', fill: 'ink-2' });
    // file tree
    s += rect(x + 1, y + 31, 150, h - 32, { fill: 'paper', stroke: 'none', rx: 0 });
    s += text(x + 14, y + 52, 'STARTER-KIT-WORKSHOP', { size: 9, weight: 700, fill: 'muted', ls: '.04em' });
    ['AGENTS.md', 'index.html', 'css/style.css', 'js/main.js', 'assets/images/', 'design/'].forEach((f, i) => {
      if (i === 1) s += rect(x + 6, y + 60 + i * 24, 140, 22, { fill: 'accent-soft', stroke: 'none', rx: 4 });
      s += text(x + 18, y + 75 + i * 24, f, { size: 11, font: 'code', weight: i === 1 ? 700 : 400, fill: i === 0 ? 'purple' : 'ink' });
    });
    s += path(`M${x + 151} ${y + 31} V${y + h}`, { stroke: 'line-2', sw: 1 });
    return s;
  }
  V.agEditor = () => {
    const x = 30, y = 30, w = 740, h = 400;
    let s = agWin(x, y, w, h);
    // code area with diff
    const cx = x + 166;
    const code = [
      ['<header class="hero">', 0],
      ['  <h1>Halo, saya Rani.</h1>', -1],
      ['  <h1>Visual Designer & Ilustrator</h1>', 1],
      ['  <a class="btn">Lihat karya</a>', 0],
      ['</header>', 0],
      ['.btn { background: #ff6a3d; }', -1],
      ['.btn { background: #3f9b5a; }', 1],
    ];
    code.forEach(([t, d], i) => {
      const ly = y + 52 + i * 26;
      const g = (d ? rect(cx - 6, ly - 16, 340, 23, { fill: d > 0 ? 'green-soft' : 'red-soft', stroke: 'none', rx: 3 }) : '') + text(cx, ly, (d > 0 ? '+ ' : d < 0 ? '- ' : '  ') + t, { size: 11, font: 'code', fill: d < 0 ? 'red' : 'ink' });
      s += d ? pop(g, 1.6 + i * .15) : g;
    });
    s += path(`M${cx + 344} ${y + 31} V${y + h}`, { stroke: 'line-2', sw: 1 });
    // agent panel
    const ax = cx + 352;
    s += text(ax + 8, y + 52, 'AGENT', { size: 9.5, weight: 700, fill: 'muted', ls: '.06em' });
    s += pop(rect(ax + 8, y + 64, 196, 74, { fill: 'blue-soft', stroke: 'none', rx: 10 }) +
      text(ax + 18, y + 84, 'Ganti judul jadi "Visual', { size: 11 }) + text(ax + 18, y + 100, 'Designer & Ilustrator" dan', { size: 11 }) + text(ax + 18, y + 116, 'warna tombol jadi hijau.', { size: 11 }), .3);
    s += pop(sparkle(ax + 8, y + 156, .7, 'purple') + text(ax + 30, y + 170, 'Mengubah index.html...', { size: 11, fill: 'ink-2' }), .9);
    s += pop(rect(ax + 8, y + 186, 196, 60, { fill: 'card', stroke: 'line-2', rx: 10 }) + text(ax + 18, y + 208, '2 perubahan di index.html', { size: 11, weight: 700 }) + text(ax + 18, y + 228, '+2  −2', { size: 11, font: 'code', fill: 'green' }), 2.6);
    s += pop(btn(ax + 8, y + 260, 92, 30, 'Terima', { size: 12 }) + btn(ax + 112, y + 260, 92, 30, 'Tolak', { size: 12, fill: 'card' }), 2.9);
    s += cursor(ax + 50, y + 276, 120, 90, 3.1);
    s += pop(rect(ax + 8, y + 310, 196, 70, { fill: 'yellow-soft', stroke: 'yellow', rx: 10 }) + text(ax + 18, y + 332, 'Lalu refresh browser', { size: 11, weight: 700 }) + text(ax + 18, y + 350, 'untuk lihat hasil.', { size: 11, fill: 'ink-2' }) + text(ax + 18, y + 368, 'Belum online.', { size: 11, fill: 'ink-2' }), 3.6);
    s += caption();
    return svg(s, 'Edit index.html dengan agent di Antigravity');
  };
  V.agPush = () => {
    const x = 30, y = 30, w = 740, h = 400;
    let s = agWin(x, y, w, h);
    const ax = x + 166, aw = w - 180;
    s += text(ax, y + 52, 'AGENT', { size: 9.5, weight: 700, fill: 'muted', ls: '.06em' });
    s += pop(rect(ax + aw - 330, y + 62, 330, 44, { fill: 'blue-soft', stroke: 'none', rx: 10 }) + text(ax + aw - 318, y + 81, 'push pertama rani', { size: 12, font: 'code', weight: 700 }) + text(ax + aw - 318, y + 97, 'agent mengikuti alur git di AGENTS.md', { size: 10.5, fill: 'ink-2' }), .2);
    const cmds = [['git init  &&  git branch -M main', ''], ['git add .  &&  git commit -m "Portfolio pertama"', '8 files changed'], ['git remote add origin https://github.com/rani/rani.github.io.git', ''], ['git push -u origin main', 'main -> main']];
    cmds.forEach(([c1, out], i) => {
      const ly = y + 126 + i * 56;
      s += pop(rect(ax, ly, aw, 44, { fill: '#1e1b18', stroke: 'ink', rx: 8 }) + text(ax + 14, ly + 19, '$ ' + c1, { size: 11, font: 'code', fill: '#f1ebe1' }) + (out ? text(ax + 14, ly + 36, out, { size: 10.5, font: 'code', fill: '#6cc485' }) : '') +
        btn(ax + aw - 96, ly + 8, 82, 26, 'Jalankan', { size: 11 }) , .7 + i * .5);
    });
    s += pop(rect(ax, y + 350, aw, 38, { fill: 'green-soft', stroke: 'green', rx: 10 }) + check(ax + 22, y + 369, 9) + text(ax + 40, y + 374, 'Terkirim. rani.github.io ter-update dalam 1–2 menit.', { size: 12, weight: 700, fill: 'green' }), 2.9);
    s += caption('Ilustrasi · baca tiap perintah sebelum klik Jalankan');
    return svg(s, 'Agent menjalankan push pertama');
  };


  V.promptBank = (cat = 'all') => {
    const groups = {
      teks: [['Teks', ['Ganti nama & kontak', 'Tulis ulang About', 'Ke Bahasa Indonesia', 'Judul Hero baru', 'Daftar skill', 'Isi Experience']], ['Gaya', ['Palet warna', 'Ganti font', 'Mode gelap', 'Lebih minimalis', 'Lebih berani', 'Tombol & kartu']]],
      layout: [['Layout', ['Hapus section', 'Tambah section', 'Ubah urutan', 'Grid karya', 'Balik Hero', 'Footer simpel']], ['Gambar', ['Slot karya baru', 'Bentuk foto', 'Rasio gambar', 'Efek hover', 'Lightbox']]],
      interaksi: [['Interaksi', ['Animasi scroll', 'Navbar sticky', 'Angka berjalan', 'Efek mengetik', 'Kembali ke atas', 'Tombol WhatsApp']], ['Cek akhir', ['Rapikan mobile', 'Perbaiki bug', 'SEO & share', 'Kontras & akses']]],
    };
    let s = '';
    if (cat === 'all') {
      s += text(400, 46, '1 prompt = 1 perubahan', { size: 20, weight: 700, anchor: 'middle', font: 'disp' });
      const loop = [['Pilih prompt', 'bank prompt', 'blue-soft'], ['Ganti [ ... ]', 'sesuai kamu', 'yellow-soft'], ['Kirim', 'chat yang sama', 'purple-soft'], ['Cek preview', 'jelek? undo ↶', 'card'], ['Download', 'lalu upload', 'lime']];
      const w = 128, gap = 18, x0 = (W - (loop.length * w + (loop.length - 1) * gap)) / 2;
      loop.forEach(([t, d, fill], i) => {
        const x = x0 + i * (w + gap);
        if (i) s += path(`M${x - gap + 3} 165 h${gap - 6}`, { stroke: 'ink', sw: 2 });
        s += pop(rect(x, 120 + 3, w, 90, { fill: 'ink', rx: 12 }) + rect(x, 120, w, 90, { fill, rx: 12 }) + text(x + w / 2, 146, String(i + 1), { size: 13, weight: 700, anchor: 'middle', fill: 'accent' }) + text(x + w / 2, 172, t, { size: 14, weight: 700, anchor: 'middle', font: 'disp' }) + text(x + w / 2, 192, d, { size: 10.5, anchor: 'middle', fill: 'ink-2' }), i * .18);
      });
      s += path(`M${x0 + 3 * (w + gap) + w / 2} 216 V250 H${x0 + 2 * (w + gap) + w / 2} V216`, { stroke: 'muted', sw: 1.5, dash: '5 5' });
      s += text(400, 268, 'ulangi sampai puas', { size: 11.5, anchor: 'middle', fill: 'ink-2' });
      s += pop(rect(140, 300, 520, 110, { fill: 'card', rx: 14 }) + cross(170, 334, 10) + text(190, 339, '"Buat lebih bagus, ganti warna, tambah animasi, rapikan mobile"', { size: 12 }) + check(170, 378, 10) + text(190, 383, '"Ganti warna tombol utama jadi #4F46E5. Jangan ubah bagian lain."', { size: 12 }), 1);
      return svg(s, 'Cara cepat revisi dengan prompt');
    }
    const g = groups[cat];
    s += text(400, 40, 'Bank prompt · pilih, ganti [ ... ], kirim', { size: 17, weight: 700, anchor: 'middle', font: 'disp' });
    const fills = ['blue-soft', 'purple-soft'];
    g.forEach(([title, items], gi) => {
      const x = 50 + gi * 360;
      s += pop(rect(x, 64 + 3, 340, 360, { fill: 'ink', rx: 16 }) + rect(x, 64, 340, 360, { fill: 'card', rx: 16 }) + rect(x + 16, 80, 308, 40, { fill: fills[gi], rx: 10 }) + text(x + 32, 106, title, { size: 15, weight: 700, font: 'disp' }) + text(x + 308, 106, `${items.length} prompt`, { size: 11, anchor: 'end', fill: 'ink-2' }), gi * .2);
      items.forEach((t, i) => {
        const y = 136 + i * 46;
        s += pop(rect(x + 16, y, 308, 36, { fill: 'paper', stroke: 'line-2', rx: 8 }) + text(x + 32, y + 23, t, { size: 12.5 }) + rect(x + 262, y + 8, 52, 20, { fill: 'lime', stroke: 'ink', sw: 1, rx: 6 }) + text(x + 288, y + 22, 'Salin', { size: 10, anchor: 'middle', weight: 700 }), .3 + gi * .2 + i * .08);
      });
    });
    return svg(s, 'Bank prompt revisi');
  };
  V.agSetup = () => {
    let s = text(400, 40, 'Setup awal Antigravity', { size: 18, weight: 700, anchor: 'middle', font: 'disp' });
    const st = [['Continue with Google', 'login di browser'], ['Open Antigravity', 'kembali ke aplikasi'], ['What best describes…', 'pilih atau Skip'], ['Tema & plugin', 'boleh dilewati'], ['Finish', 'setujui syarat']];
    st.forEach(([t, d], i) => {
      const y = 70 + i * 72;
      s += pop(rect(170, y + 3, 460, 58, { fill: 'ink', rx: 12 }) + rect(170, y, 460, 58, { fill: i === 4 ? 'lime' : 'card', rx: 12 }) + `<circle cx="204" cy="${y + 29}" r="16" style="fill:var(--green-soft);stroke:var(--green);stroke-width:1.5"/>` + text(204, y + 34, String(i + 1), { size: 14, weight: 700, anchor: 'middle', fill: 'green' }) + text(234, y + 26, t, { size: 14, weight: 700, font: 'disp' }) + text(234, y + 45, d, { size: 11.5, fill: 'ink-2' }), i * .2);
    });
    s += caption();
    return svg(s, 'Langkah login dan setup awal Antigravity');
  };
  V.agProject = (mode = 'clone') => {
    const x = 30, y = 30, w = 740, h = 400;
    let s = win(x, y, w, h);
    s += text(x + w / 2, y + 19, 'Antigravity', { size: 11, anchor: 'middle', fill: 'ink-2' });
    s += rect(x + 1, y + 31, 170, h - 32, { fill: 'paper', stroke: 'none', rx: 0 }) + path(`M${x + 171} ${y + 31} V${y + h}`, { stroke: 'line-2', sw: 1 });
    ['Conversations', 'Projects', 'Settings'].forEach((t, i) => {
      if (i === 1) s += rect(x + 10, y + 54 + i * 30, 150, 24, { fill: 'green-soft', stroke: 'none', rx: 6 });
      s += text(x + 22, y + 71 + i * 30, t, { size: 12, weight: i === 1 ? 700 : 400 });
    });
    s += pop(btn(x + 196, y + 52, 190, 32, '+ Create New Project', { fill: 'lime', size: 12 }), .2) + cursor(x + 300, y + 70, 140, 120, .1);
    const folderName = mode === 'kit' ? 'starter-kit-workshop' : 'Documents/portfolio';
    s += pop(rect(x + 196, y + 100, 250, 100, { fill: 'card', rx: 10 }) + text(x + 212, y + 124, 'New Project', { size: 13, weight: 700 }) + text(x + 212, y + 146, 'Pilih folder:', { size: 11, fill: 'ink-2' }) + path(`M${x + 212} ${y + 158} h18 l4 4 h20 v20 h-42 z`, { fill: 'yellow-soft', stroke: 'ink', sw: 1.2 }) + text(x + 262, y + 176, folderName, { size: 11.5, font: 'code' }), .8);
    if (mode === 'kit') {
      s += pop(rect(x + 196, y + 220, 520, 56, { fill: 'blue-soft', stroke: 'none', rx: 10 }) + text(x + 212, y + 244, 'Baca AGENTS.md. Jelaskan singkat: tujuan project, file yang', { size: 11.5 }) + text(x + 212, y + 262, 'boleh diubah, dan perintah singkat yang bisa saya pakai.', { size: 11.5 }), 1.7);
      s += pop(sparkle(x + 196, y + 292, .6, 'purple') + rect(x + 220, y + 288, 496, 96, { fill: 'card', stroke: 'line-2', rx: 10 }) + text(x + 234, y + 310, '1. Tujuan: website portfolio dari design/desain-home.png', { size: 11.5 }) + text(x + 234, y + 332, '2. Boleh ubah: index.html, css/style.css, js/main.js', { size: 11.5 }) + text(x + 234, y + 354, '3. Perintah: build, preview, revisi: …, push pertama, push', { size: 11.5 }) + check(x + 696, y + 306, 9), 2.4);
      s += caption();
      return svg(s, 'Buka starter kit sebagai project di Antigravity');
    }
    s += pop(btn(x + 470, y + 160, 210, 32, 'Start first conversation', { fill: 'card', size: 12 }), 1.3);
    s += pop(rect(x + 196, y + 220, 520, 56, { fill: 'blue-soft', stroke: 'none', rx: 10 }) + text(x + 212, y + 244, 'Clone repository GitHub saya ke folder project ini memakai git:', { size: 11.5 }) + text(x + 212, y + 262, 'https://github.com/rani/rani.github.io.git', { size: 11.5, font: 'code' }), 1.7);
    s += pop(rect(x + 196, y + 290, 520, 44, { fill: '#1e1b18', stroke: 'ink', rx: 8 }) + text(x + 210, y + 317, '$ git clone https://github.com/rani/rani.github.io.git', { size: 11.5, font: 'code', fill: '#f1ebe1' }) + btn(x + 616, y + 298, 90, 26, 'Izinkan', { size: 11 }), 2.2);
    s += pop(rect(x + 196, y + 346, 520, 38, { fill: 'green-soft', stroke: 'green', rx: 10 }) + check(x + 218, y + 365, 9) + text(x + 236, y + 370, 'Folder rani.github.io siap: index.html', { size: 12, weight: 700, fill: 'green' }), 2.8);
    s += caption();
    return svg(s, 'Buat project dan clone repo di Antigravity');
  };
  V.agLogin = () => {
    let s = text(400, 40, 'Login GitHub di laptop (1 kali)', { size: 18, weight: 700, anchor: 'middle', font: 'disp' });
    s += pop(rect(50, 70 + 3, 330, 340, { fill: 'ink', rx: 16 }) + rect(50, 70, 330, 340, { fill: 'card', rx: 16 }) + text(74, 104, 'Windows', { size: 16, weight: 700, font: 'disp' }) + text(74, 126, 'otomatis saat push pertama', { size: 11.5, fill: 'ink-2' }) +
      rect(74, 150, 282, 170, { fill: 'paper', stroke: 'line-2', rx: 10 }) + octo(198, 166, 1) + text(215, 220, 'Connect to GitHub', { size: 13, weight: 700, anchor: 'middle' }) + btn(110, 240, 210, 32, 'Sign in with your browser', { size: 11.5 }) + text(215, 300, 'Git Credential Manager', { size: 10.5, anchor: 'middle', fill: 'muted' }) +
      text(74, 352, 'Login di browser → Authorize.', { size: 12 }) + text(74, 374, 'Selesai, push berjalan.', { size: 12, fill: 'ink-2' }), 0);
    s += pop(term(420, 70, 330, 340, [
      ['$ gh auth login', '#f1ebe1'],
      ['? GitHub.com', '#c9c0b2'],
      ['? HTTPS', '#c9c0b2'],
      ['? Authenticate Git: Yes', '#c9c0b2'],
      ['? Login with a web browser', '#c9c0b2'],
      ['! Code: ABCD-1234', '#ff7a50'],
      ['✓ Logged in', '#6cc485'],
    ], { title: 'Mac · Terminal', delay: .5, step: .3 }), .3);
    s += caption();
    return svg(s, 'Login GitHub di Windows dan Mac');
  };
  V.agPhotos = () => {
    let s = text(400, 40, 'Foto di assets/images/ = langsung tampil', { size: 17, weight: 700, anchor: 'middle', font: 'disp' });
    s += pop(rect(30, 70 + 3, 290, 330, { fill: 'ink', rx: 16 }) + rect(30, 70, 290, 330, { fill: 'card', rx: 16 }) + path('M54 96 h24 l6 7 h36 v26 h-66 z', { fill: 'yellow-soft', stroke: 'ink', sw: 1.3 }) + text(130, 120, 'assets/images/', { size: 13, weight: 700, font: 'code' }) +
      ['README.md', 'foto-profil.jpg', 'karya-1.jpg', 'karya-2.jpg', 'layanan-1.jpg'].map((f, i) => (i ? rect(54, 146 + i * 42, 242, 32, { fill: 'green-soft', stroke: 'none', rx: 6 }) : '') + text(70, 167 + i * 42, f, { size: 12.5, font: 'code', weight: i ? 700 : 400 })).join(''), 0);
    s += path('M328 235 H358', { stroke: 'ink', sw: 2, dash: '6 6' }) + path('M350 227 l8 8 l-8 8', { stroke: 'ink', sw: 2 });
    s += pop(win(366, 80, 410, 300, { url: 'index.html' }) + siteMock(367, 111, 408, 268), .6);
    s += pop(rect(441, 392, 260, 30, { fill: 'green-soft', stroke: 'green', rx: 15 }) + text(571, 412, 'placeholder diganti foto kamu', { size: 11.5, weight: 700, anchor: 'middle', fill: 'green' }), 1.2);
    s += caption();
    return svg(s, 'Salin foto ke folder repo');
  };


  V.starterKit = () => {
    let s = text(400, 38, 'Isi starter-kit-workshop.zip', { size: 18, weight: 700, anchor: 'middle', font: 'disp' });
    const rows = [
      ['starter-kit-workshop/', '', 'ink', 0],
      ['AGENTS.md', 'brief untuk AI agent', 'purple', 1],
      ['index.html', 'struktur & isi halaman', 'ink', 1],
      ['css/style.css', 'tampilan', 'ink', 1],
      ['js/main.js', 'interaksi', 'ink', 1],
      ['assets/images/', 'foto kamu di sini', 'green', 1],
      ['design/desain-home.png', 'desain sumber', 'accent', 1],
      ['README.md · .gitignore', 'catatan & pengecualian', 'muted', 1],
    ];
    s += rect(110, 60 + 3, 580, 360, { fill: 'ink', rx: 16 }) + rect(110, 60, 580, 360, { fill: 'card', rx: 16 });
    rows.forEach(([f, d, col, ind], i) => {
      const y = 98 + i * 40;
      let g = '';
      if (!ind) g += path(`M134 ${y - 16} h18 l5 5 h21 v20 h-44 z`, { fill: 'yellow', stroke: 'ink', sw: 1.2 });
      else g += path(`M150 ${y - 26} v20 h16`, { stroke: 'line-2', sw: 1.2 });
      g += text(ind ? 174 : 188, y, f, { size: 13.5, font: 'code', weight: ind ? 400 : 700, fill: col });
      if (d) g += text(660, y, d, { size: 12, anchor: 'end', fill: 'ink-2' });
      if (i) g += path(`M174 ${y + 14} H660`, { stroke: 'line', sw: 1 });
      s += pop(g, i * .12);
    });
    s += pop(hl(170, 120, 494, 24, 1.2), 0);
    return svg(s, 'Struktur folder starter kit');
  };
  V.agentsMd = () => {
    let s = '';
    s += pop(rect(40, 30 + 3, 360, 400, { fill: 'ink', rx: 14 }) + rect(40, 30, 360, 400, { fill: 'card', rx: 14 }) + text(60, 60, 'AGENTS.md', { size: 15, weight: 700, font: 'code', fill: 'purple' }) + path('M40 74 H400', { stroke: 'line-2', sw: 1 }), 0);
    const secs = ['1. Tentang pengguna', '2. Cara berkomunikasi', '3. Struktur project', '4. Aturan teknis', '5. Gambar & fallback', '6. Desain sumber', '7. Perintah singkat', '8. Alur git', '9. Larangan'];
    secs.forEach((t, i) => {
      const y = 100 + i * 36;
      s += pop(rect(60, y - 16, 320, 26, { fill: i === 6 ? 'purple-soft' : 'paper', stroke: 'none', rx: 6 }) + text(72, y + 2, t, { size: 12.5, weight: i === 6 ? 700 : 400 }), .1 + i * .08);
    });
    const cmds = [['build', 'bangun website dari desain'], ['preview', 'buka di browser'], ['revisi: …', 'ubah 1 hal saja'], ['cek gambar', 'cek nama foto'], ['push pertama USER', 'kirim ke GitHub'], ['push', 'kirim perubahan']];
    s += text(440, 60, 'Prompt kamu jadi singkat:', { size: 14, weight: 700, font: 'disp' });
    cmds.forEach(([c1, d], i) => {
      const y = 82 + i * 56;
      s += pop(rect(440, y, 320, 44, { fill: 'card', stroke: 'ink', rx: 10 }) + text(456, y + 27, c1, { size: 13, font: 'code', weight: 700 }) + text(744, y + 27, d, { size: 11, anchor: 'end', fill: 'ink-2' }), 1 + i * .15);
    });
    s += path('M380 316 C 410 316 410 200 436 200', { stroke: 'purple', sw: 1.5, dash: '5 5' });
    return svg(s, 'Isi AGENTS.md dan perintah singkat');
  };
  V.agBuild = () => {
    const x = 30, y = 30, w = 740, h = 400;
    let s = agWin(x, y, w, h);
    const ax = x + 170, aw = w - 186;
    s += text(ax, y + 52, 'AGENT', { size: 9.5, weight: 700, fill: 'muted', ls: '.06em' });
    s += pop(rect(ax + aw - 300, y + 62, 300, 52, { fill: 'blue-soft', stroke: 'none', rx: 10 }) + text(ax + aw - 288, y + 84, 'build', { size: 12.5, font: 'code', weight: 700 }) + text(ax + aw - 288, y + 102, 'Desain sumber: design/desain-home.png…', { size: 11 }), .2);
    s += pop(sparkle(ax, y + 128, .6, 'purple') + text(ax + 22, y + 141, 'Rencana:', { size: 12, weight: 700 }) +
      ['Lihat desain-home.png (12 section)', 'Tulis struktur di index.html', 'Tulis style & responsif di css/style.css', 'Tulis menu & animasi di js/main.js'].map((t, i) => text(ax + 22, y + 162 + i * 19, `${i + 1}. ${t}`, { size: 11.5, fill: 'ink-2' })).join(''), .7);
    const files = [['index.html', '+186'], ['css/style.css', '+412'], ['js/main.js', '+48']];
    files.forEach(([f, n], i) => {
      const fy = y + 248 + i * 34;
      s += pop(rect(ax, fy, aw - 220, 28, { fill: 'card', stroke: 'line-2', rx: 6 }) + text(ax + 12, fy + 19, f, { size: 11.5, font: 'code' }) + text(ax + aw - 232, fy + 19, n, { size: 11.5, font: 'code', anchor: 'end', fill: 'green' }), 1.4 + i * .35);
    });
    s += pop(btn(ax + aw - 200, y + 252, 190, 32, 'Accept all', { size: 12 }) + btn(ax + aw - 200, y + 296, 190, 32, 'Reject all', { size: 12, fill: 'card' }), 2.6);
    s += cursor(ax + aw - 110, y + 268, 120, 90, 2.9);
    s += pop(rect(ax, y + 356, aw, 30, { fill: 'green-soft', stroke: 'green', rx: 8 }) + text(ax + 14, y + 376, 'Selesai. Membuka preview index.html…', { size: 11.5, weight: 700, fill: 'green' }), 3.3);
    s += caption();
    return svg(s, 'Agent membangun website dari desain');
  };
  V.agPreview = () => {
    let s = text(400, 36, 'Bandingkan: desain vs hasil', { size: 18, weight: 700, anchor: 'middle', font: 'disp' });
    s += pop(rect(40, 60, 340, 360, { fill: 'card', rx: 12 }) + text(56, 84, 'design/desain-home.png', { size: 11, font: 'code', fill: 'ink-2' }) +
      `<defs><linearGradient id="pvg" x1="0" x2="1"><stop offset="0" stop-color="#ff7740"/><stop offset=".5" stop-color="#ff5357"/><stop offset="1" stop-color="#ff94c3"/></linearGradient></defs>` +
      `<rect x="56" y="96" width="308" height="20" style="fill:#fff;stroke:var(--line-2)"/><rect x="56" y="116" width="308" height="110" style="fill:url(#pvg)"/>` + rect(70, 140, 120, 10, { fill: '#ffffff', stroke: 'none', rx: 3 }) + rect(70, 156, 100, 10, { fill: '#ffffff', stroke: 'none', rx: 3 }) + rect(70, 180, 56, 16, { fill: '#111111', stroke: 'none', rx: 8 }) + rect(260, 126, 80, 96, { fill: '#e0206a', stroke: 'none', rx: 6 }) +
      rect(56, 236, 308, 60, { fill: '#ffffff', stroke: 'line-2', rx: 4 }) + rect(56, 306, 308, 50, { fill: '#ffecf2', stroke: 'none', rx: 4 }) + rect(56, 366, 308, 40, { fill: '#0a0104', stroke: 'none', rx: 4 }), 0);
    s += pop(win(420, 60, 340, 360, { url: 'index.html' }) +
      `<rect x="421" y="91" width="338" height="20" style="fill:#fff"/><rect x="421" y="111" width="338" height="115" style="fill:url(#pvg)"/>` + rect(436, 136, 130, 10, { fill: '#ffffff', stroke: 'none', rx: 3 }) + rect(436, 152, 100, 10, { fill: '#ffffff', stroke: 'none', rx: 3 }) + rect(436, 176, 56, 16, { fill: '#111111', stroke: 'none', rx: 8 }) + rect(640, 122, 90, 98, { fill: '#e0206a', stroke: 'none', rx: 6 }) +
      rect(436, 236, 308, 60, { fill: '#ffffff', stroke: 'line-2', rx: 4 }) + rect(436, 306, 308, 50, { fill: '#ffecf2', stroke: 'none', rx: 4 }) + rect(436, 366, 308, 40, { fill: '#0a0104', stroke: 'none', rx: 4 }), .4);
    s += pop(rect(300, 424, 200, 28, { fill: 'yellow-soft', stroke: 'yellow', rx: 14 }) + text(400, 443, 'beda? kirim revisi: …', { size: 11.5, weight: 700, anchor: 'middle' }), 1);
    return svg(s, 'Bandingkan desain dengan preview');
  };

  window.Visuals = V;
})();
