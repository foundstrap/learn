# Pixel to Production — Materi Workshop

Materi interaktif workshop "Pixel to Production": dari desain Figma ke website portfolio live di GitHub Pages, dibantu AI gratis.

## Struktur

- `index.html` — kerangka halaman
- `css/style.css` — tampilan (light/dark mode, responsif)
- `js/data.js` — **semua isi materi dan prompt**. Edit teks di sini.
- `js/visuals.js` — ilustrasi SVG animasi per step
- `js/app.js` — navigasi step, progres (localStorage), tombol salin

Tidak ada build step. Tidak ada dependency selain Google Fonts.

## Lokasi dan deploy

Folder ini ada di dalam repo `learn.foundstrap.com`:

```
learn.foundstrap.com/
└── pixel-to-production/   ← folder ini
```

Semua path di situs ini relatif (`css/…`, `js/…`), jadi situs jalan di subfolder mana pun tanpa diubah.

Jika `learn.foundstrap.com` di-deploy lewat GitHub Pages (atau hosting statis lain) dari root repo, materi tampil di:
`https://learn.foundstrap.com/pixel-to-production/`

Deploy: commit dan push folder ini ke repo `learn.foundstrap.com`.

## Sebelum workshop

- Ganti `[ISI LINK FILE CONTOH DI SINI]` di `js/data.js` dengan link file Figma contoh.
- Tes alur Gemini Canvas dengan akun gratis, karena letak tombol bisa berubah.
- Link langsung ke step: tambah `#m<modul>-<step>` di URL, contoh `#m4-2`.
