/* Pixel to Production — workshop content (Bahasa Indonesia).
   Edit the text here. Each module = one item in the left sidebar.
   Each step: { title, short, tag, visual, body, key, warn, copy:[{label,text}], table } */

const PROMPTS = {
  master: `Kamu adalah web developer senior. Saya lampirkan desain website portfolio saya:
- Gambar 1 = versi desktop (lebar 1440px)
- Gambar 2 = versi mobile (lebar 390px)

Buat SATU file index.html yang berisi HTML, CSS (di dalam <style>), dan JavaScript (di dalam <script>).

Aturan:
1. Tiru layout, urutan section, jarak, ukuran teks, dan gaya visual dari gambar semirip mungkin.
2. Responsif: pakai layout desktop untuk layar 768px ke atas, layout mobile untuk layar di bawah 768px.
3. Warna (pakai kode ini, jangan menebak):
   - Teks: #______
   - Latar: #______
   - Aksen/tombol: #______
   - Pendukung: #______
4. Font: ______ dari Google Fonts (judul) dan ______ (teks biasa).
5. Foto: pakai nama file ini PERSIS, di folder yang sama dengan index.html:
   foto-profil.jpg, karya-1.jpg, karya-2.jpg, karya-3.jpg
   Jangan pakai gambar dari internet.
6. Salin semua teks dari gambar persis seperti di desain.
7. Jangan pakai framework atau library (tanpa React, tanpa Tailwind, tanpa Bootstrap). Boleh pakai Google Fonts.
8. Tambahkan: menu navigasi yang scroll halus ke tiap section, menu hamburger di mobile, dan animasi muncul yang halus saat scroll.
9. Tambahkan <title> dan <meta name="description"> dengan nama saya.
10. Berikan kode lengkap dalam satu blok, dari <!DOCTYPE html> sampai </html>, tanpa dipotong.`,

  revisiUmum: `Hasilnya sudah bagus. Tolong perbaiki:
1. [tulis bagian yang salah, contoh: jarak antara judul Hero dan tombol terlalu jauh]
2. [contoh: kartu karya di mobile harus 1 kolom, bukan 2]

Jangan ubah bagian lain. Tampilkan ulang SELURUH kode index.html yang sudah diperbaiki, lengkap tanpa dipotong.`,

  revisiMirip: `Bandingkan lagi hasil kode dengan gambar desain yang saya lampirkan. Sebutkan 5 perbedaan terbesar (layout, ukuran font, warna, jarak, gambar), lalu perbaiki semuanya. Tampilkan ulang SELURUH kode index.html, lengkap tanpa dipotong.`,

  revisiMobile: `Tampilan mobile (layar di bawah 768px) belum sesuai gambar 2. Perbaiki khusus bagian mobile:
- semua section 1 kolom
- teks tidak keluar dari layar
- menu jadi tombol hamburger
- gambar menyesuaikan lebar layar
Jangan ubah tampilan desktop. Tampilkan ulang SELURUH kode index.html.`,

  revisiGambar: `Foto tidak muncul di website. Pastikan semua tag <img> memakai nama file ini persis (huruf kecil semua): foto-profil.jpg, karya-1.jpg, karya-2.jpg, karya-3.jpg, tanpa folder tambahan di depannya. Tampilkan ulang SELURUH kode index.html.`,

  generateDesain: `Buatkan konsep desain website portfolio 1 halaman untuk mahasiswa Desain Komunikasi Visual.

Data saya:
- Nama: [nama kamu]
- Peran: [contoh: Graphic Designer / Illustrator / UI Designer]
- Kota: [kota]
- Gaya visual yang saya suka: [contoh: minimalis, warna hangat, banyak ruang kosong]
- 3 karya terbaik: [judul karya 1], [judul karya 2], [judul karya 3]

Isi halaman (urut): Hero (nama, peran, foto, tombol "Lihat karya"), Tentang (cerita singkat + 4 skill), Karya (3 kartu), Kontak (email + 3 media sosial).

Berikan:
1. Palet 4 warna dengan kode HEX (teks, latar, aksen, pendukung)
2. Pasangan 2 font dari Google Fonts
3. Deskripsi layout desktop dan mobile per section
4. Semua teks final dalam Bahasa Indonesia
5. Tampilkan sebagai mockup visual (gambar) versi desktop dan mobile`,

  readme: `# Portfolio [Nama Kamu]

Website portfolio saya, dibuat di workshop Pixel to Production.
Live di: https://[username].github.io`,
};

const MODULES = [
  /* ---------------------------------------------------- */
  {
    id: 'mulai', title: 'Mulai di Sini', color: '#ff6a3d', minutes: '0–5', level: 'Semua',
    sub: 'Lihat hasil akhir, pahami alurnya, cek perlengkapan.',
    learn: ['Tahu hasil akhir workshop', 'Paham alur Pixel → Production', 'Perlengkapan siap'],
    steps: [
      {
        title: 'Hasil akhir hari ini', short: 'Hasil', tag: 'teori', visual: 'finalSite', learn: 0,
        body: `<p>Dalam 2 jam, kamu punya <strong>website portfolio live</strong> di alamat <code>username.github.io</code>. Semua orang bisa membukanya di laptop dan HP.</p>
<p>Kamu tidak menulis kode dari nol. <strong>Kamu yang desain, AI yang bantu produksi.</strong></p>`,
        key: 'Website ini milik kamu. Kamu bisa update kapan saja, gratis, selama akun GitHub kamu aktif.',
      },
      {
        title: 'Alur Pixel → Production', short: 'Alur', tag: 'teori', visual: 'pipeline', learn: 1,
        body: `<ol>
<li><strong>Figma</strong> — desain 1 halaman (desktop + mobile).</li>
<li><strong>PNG/JPG</strong> — export desain jadi gambar.</li>
<li><strong>AI</strong> — Gemini membaca gambar dan menulis kode.</li>
<li><strong>index.html</strong> — 1 file berisi seluruh website.</li>
<li><strong>GitHub</strong> — simpan file secara online.</li>
<li><strong>LIVE</strong> — GitHub Pages menayangkan website kamu.</li>
</ol>`,
        key: 'Setiap modul di sidebar kiri = 1 kotak di diagram ini. Ikuti urutannya.',
      },
      {
        title: 'Cek perlengkapan', short: 'Perlengkapan', tag: 'praktik', visual: 'kit', learn: 2,
        body: `<p>Pastikan semua ini siap sebelum lanjut:</p>
<ul>
<li>Laptop (Mac atau Windows) + browser <strong>Chrome</strong></li>
<li>Akun Google (Gmail pribadi atau kampus) yang bisa login</li>
<li>Email aktif yang bisa kamu buka sekarang (untuk verifikasi GitHub)</li>
<li>Desain Figma kamu, atau pakai file contoh dari fasilitator</li>
<li>HP untuk tes hasil</li>
</ul>`,
        warn: 'Buka halaman materi ini di tab sendiri. Progres kamu tersimpan otomatis di browser ini.',
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'kenapa', title: 'Kenapa Online?', color: '#7a63c9', minutes: 'disisipkan', level: 'Teori',
    sub: 'Kenapa portfolio online, kenapa GitHub, dan apa itu HTML/CSS/JS.',
    learn: ['Paham nilai portfolio online', 'Paham kenapa GitHub', 'Paham HTML, CSS, JS secara sederhana'],
    steps: [
      {
        title: 'Kenapa portfolio online?', short: 'Portfolio', tag: 'teori', visual: 'pdfVsLink', learn: 0,
        body: `<p>HRD, klien, dan dosen membuka portfolio dari <strong>HP</strong>, sering dalam waktu kurang dari 1 menit.</p>
<p>PDF besar sulit dikirim dan sulit dibuka. Satu link bisa masuk ke CV, bio Instagram, LinkedIn, dan WhatsApp.</p>`,
        key: 'Portfolio online juga menunjukkan bahwa kamu paham media digital — nilai tambah untuk desainer.',
      },
      {
        title: 'Kenapa GitHub?', short: 'GitHub', tag: 'teori', visual: 'whyGithub', learn: 1,
        body: `<p><strong>GitHub</strong> adalah tempat menyimpan file proyek secara online. <strong>GitHub Pages</strong> adalah fitur gratis untuk menayangkan file itu sebagai website.</p>
<ul>
<li>Gratis, tanpa sewa hosting</li>
<li>Alamat <code>username.github.io</code></li>
<li>Setiap perubahan tercatat (bisa kembali ke versi lama)</li>
<li>Dipakai developer di seluruh dunia — bahasa kerja yang sama dengan tim developer</li>
</ul>`,
      },
      {
        title: 'HTML, CSS, JS = rumah', short: 'HTML/CSS/JS', tag: 'teori', visual: 'house', learn: 2,
        body: `<ul>
<li><strong>HTML</strong> = kerangka dan isi: judul, teks, gambar, tombol.</li>
<li><strong>CSS</strong> = tampilan: warna, font, jarak, layout. Ini bagian yang paling dekat dengan desain kamu.</li>
<li><strong>JavaScript</strong> = interaksi: menu, animasi, klik.</li>
</ul>
<p>Hari ini AI menulis ketiganya ke dalam <strong>1 file</strong> bernama <code>index.html</code>.</p>`,
        key: 'Nama index.html itu wajib. Browser selalu mencari file dengan nama ini sebagai halaman utama.',
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'github', title: 'Akun GitHub', color: '#3f9b5a', minutes: '5–20', level: 'Praktik',
    sub: 'Daftar akun GitHub gratis. Username kamu = alamat website kamu.',
    learn: ['Pilih username yang profesional', 'Daftar dan verifikasi akun', 'Login ke dashboard GitHub'],
    steps: [
      {
        title: 'Pilih username dulu', short: 'Username', tag: 'praktik', visual: 'usernameUrl', learn: 0,
        body: `<p>Username GitHub menjadi alamat website kamu: <code>username.github.io</code>. Pilih sebelum mendaftar.</p>
<ul>
<li>Huruf kecil, tanpa spasi. Tanda <code>-</code> boleh.</li>
<li>Pakai nama asli atau nama brand kamu.</li>
<li>Siapkan 2–3 cadangan, karena username bisa sudah dipakai orang lain.</li>
</ul>`,
        warn: 'Username bisa diganti nanti, tapi alamat website ikut berubah. Pilih dengan serius sekarang.',
      },
      {
        title: 'Buka github.com/signup', short: 'Daftar', tag: 'praktik', visual: ['ghSignup', 'email'], learn: 1,
        body: `<ol>
<li>Buka <a href="https://github.com/signup" target="_blank" rel="noopener">github.com/signup</a>.</li>
<li>Isi <strong>Email</strong> — pakai email yang bisa kamu buka sekarang.</li>
<li>Isi <strong>Password</strong> — minimal 15 karakter, atau minimal 8 karakter dengan angka dan huruf kecil.</li>
</ol>`,
        copy: [{ label: 'Link daftar', text: 'https://github.com/signup' }],
      },
      {
        title: 'Isi username dan negara', short: 'Username', tag: 'praktik', visual: ['ghSignup', 'continue'], learn: 1,
        body: `<ol>
<li>Isi <strong>Username</strong> sesuai pilihan kamu. Tanda centang hijau = tersedia.</li>
<li>Pilih <strong>Country/Region</strong>: Indonesia.</li>
<li>Klik <strong>Continue</strong> / <strong>Create account</strong>.</li>
</ol>`,
        key: 'Tampilan halaman GitHub bisa sedikit berbeda dari ilustrasi. Cari tombol dengan nama yang sama.',
      },
      {
        title: 'Verifikasi akun', short: 'Verifikasi', tag: 'praktik', visual: 'ghVerify', learn: 1,
        body: `<ol>
<li>Selesaikan puzzle (captcha) yang muncul.</li>
<li>Buka email kamu. Cari email dari GitHub dengan <strong>kode angka</strong>.</li>
<li>Ketik kode itu di halaman GitHub.</li>
</ol>`,
        warn: 'Email belum datang setelah 2 menit? Cek folder Spam/Promosi. Masih tidak ada? Angkat tangan, asisten akan membantu.',
      },
      {
        title: 'Login ke dashboard', short: 'Dashboard', tag: 'praktik', visual: 'ghDashboard', learn: 2,
        body: `<p>Login dengan email/username dan password kamu. Kamu masuk ke <strong>Dashboard</strong>.</p>
<p>Jika GitHub menampilkan pertanyaan survei (peran, minat), boleh dilewati dengan <strong>Skip</strong>.</p>
<p>Jangan tutup tab GitHub. Kita kembali ke sini di modul Upload.</p>`,
        key: 'Checkpoint: kamu bisa melihat tombol hijau New di dashboard? Akun kamu siap.',
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'desain', title: 'Siapkan Desain', color: '#f2c14e', minutes: '20–30', level: 'Praktik',
    sub: 'Rapikan desain Figma dan export jadi gambar untuk AI.',
    learn: ['Desain 1 halaman, 4–5 section', 'Frame desktop + mobile', 'Export PNG 2x', 'Nama file aset rapi', 'Warna HEX dan font tercatat'],
    steps: [
      {
        title: 'Batasi: 1 halaman, 4–5 section', short: 'Struktur', tag: 'praktik', visual: 'sectionWire', learn: 0,
        body: `<p>Agar selesai dalam 2 jam, desain kamu hanya <strong>1 halaman</strong> dengan section ini:</p>
<ol><li>Hero</li><li>Tentang</li><li>Karya</li><li>Kontak</li></ol>
<p>Desain kamu lebih panjang? Pilih 4 section inti dulu. Section lain bisa kamu tambah di rumah.</p>`,
      },
      {
        title: 'Frame desktop + mobile', short: 'Frame', tag: 'praktik', visual: 'frames', learn: 1,
        body: `<ul>
<li><strong>Desktop</strong>: lebar 1440 px.</li>
<li><strong>Mobile</strong>: lebar 390 px.</li>
</ul>
<p>Belum ada versi mobile? Duplikat frame desktop, ubah lebarnya jadi 390, susun ulang jadi 1 kolom. Kasar tidak apa-apa — AI hanya perlu petunjuk.</p>`,
        key: 'Dua gambar (desktop + mobile) membuat AI paham cara layout berubah. Hasil responsif jadi jauh lebih baik.',
      },
      {
        title: 'Export frame jadi PNG', short: 'Export', tag: 'praktik', visual: 'figmaExport', learn: 2,
        body: `<ol>
<li>Klik nama frame (contoh: <strong>Desktop</strong>) di panel Layers.</li>
<li>Di panel kanan bawah, cari <strong>Export</strong>, klik <strong>+</strong>.</li>
<li>Pilih <strong>2x</strong> dan <strong>PNG</strong>.</li>
<li>Klik <strong>Export Desktop</strong>. Ulangi untuk frame Mobile.</li>
</ol>
<p>Ganti nama file jadi <code>desain-desktop.png</code> dan <code>desain-mobile.png</code>.</p>`,
        key: 'PNG lebih tajam untuk teks kecil. JPG juga bisa, tapi pilih kualitas tinggi. PDF tidak perlu.',
      },
      {
        title: 'Export foto dan karya terpisah', short: 'Aset', tag: 'praktik', visual: 'assetNames', learn: 3,
        body: `<p>AI tidak bisa memotong foto dari gambar desain. Export foto asli dari Figma satu per satu (klik gambar → Export → JPG).</p>
<p>Beri nama persis seperti ini:</p>
<ul>
<li><code>foto-profil.jpg</code></li>
<li><code>karya-1.jpg</code>, <code>karya-2.jpg</code>, <code>karya-3.jpg</code></li>
</ul>
<p>Simpan semua di 1 folder, contoh <code>portfolio-saya</code>.</p>`,
        warn: 'Huruf kecil semua dan tanpa spasi. Karya-1.JPG ≠ karya-1.jpg — website tidak akan menemukan gambarnya.',
      },
      {
        title: 'Catat warna dan font', short: 'Warna & font', tag: 'praktik', visual: 'colorFont', learn: 4,
        body: `<p>Klik elemen di Figma, lihat panel kanan:</p>
<ul>
<li><strong>Fill</strong> → kode HEX warna (contoh <code>#FF6A3D</code>).</li>
<li><strong>Text</strong> → nama font (contoh Poppins).</li>
</ul>
<p>Catat 4 warna (teks, latar, aksen, pendukung) dan 1–2 font. Kamu akan menempelnya di prompt.</p>`,
        key: 'Pakai font dari Google Fonts agar website bisa menampilkannya. Font berbayar/lokal akan diganti font lain.',
      },
      {
        title: 'Belum punya desain?', short: 'Tanpa desain', tag: 'praktik', visual: 'noDesign', learn: 0,
        body: `<p><strong>Opsi A (di workshop):</strong> pakai file contoh dari fasilitator. Gambar PNG desktop + mobile sudah siap, langsung lanjut ke modul AI.</p>
<p><strong>Opsi B (di rumah):</strong> pakai prompt di bawah untuk membuat konsep desain dengan AI, lalu rapikan di Figma.</p>`,
        copy: [{ label: 'Prompt: generate konsep desain', text: PROMPTS.generateDesain }],
        warn: 'Link file contoh: [ISI LINK FILE CONTOH DI SINI]',
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'ai', title: 'Konversi dengan AI', color: '#4a7bd0', minutes: '30–60', level: 'Praktik',
    sub: 'Gemini Canvas mengubah gambar desain jadi 1 file index.html.',
    learn: ['Buka Gemini Canvas', 'Upload desain + prompt master', 'Cek preview desktop & mobile', 'Revisi dengan prompt', 'Salin kode lengkap'],
    steps: [
      {
        title: 'Buka Gemini dan pilih Canvas', short: 'Canvas', tag: 'praktik', visual: 'geminiHome', learn: 0,
        body: `<ol>
<li>Buka <a href="https://gemini.google.com" target="_blank" rel="noopener">gemini.google.com</a>, login dengan akun Google.</li>
<li>Di kotak chat, klik <strong>Tools</strong> (atau ikon alat), lalu pilih <strong>Canvas</strong>.</li>
</ol>
<p>Canvas membuat kode di panel samping, lengkap dengan preview. Fitur ini tersedia di akun gratis.</p>`,
        copy: [{ label: 'Link Gemini', text: 'https://gemini.google.com' }],
      },
      {
        title: 'Upload desain + tempel prompt', short: 'Prompt', tag: 'praktik', visual: 'geminiUpload', learn: 1,
        body: `<ol>
<li>Klik <strong>+</strong> → upload <code>desain-desktop.png</code> dan <code>desain-mobile.png</code> (urutan: desktop dulu).</li>
<li>Salin prompt master di bawah. <strong>Isi bagian ______</strong> dengan warna HEX dan font kamu.</li>
<li>Pastikan Canvas aktif, lalu kirim.</li>
</ol>`,
        copy: [{ label: 'Prompt master', text: PROMPTS.master }],
        key: 'Prompt yang jelas = hasil yang mirip. AI tidak bisa membaca pikiran, tapi bisa membaca daftar aturan.',
      },
      {
        title: 'Cek preview', short: 'Preview', tag: 'praktik', visual: ['geminiCanvas', 'preview'], learn: 2,
        body: `<p>Tunggu Gemini selesai menulis kode (± 1–2 menit). Buka tab <strong>Preview</strong>.</p>
<ul>
<li>Bandingkan dengan desain kamu: layout, warna, font, urutan section.</li>
<li>Foto belum muncul? <strong>Normal.</strong> Foto baru muncul setelah di-upload ke GitHub.</li>
<li>Cek tampilan mobile: perkecil jendela browser, atau pakai tombol ukuran layar jika ada.</li>
</ul>`,
      },
      {
        title: 'Revisi dengan prompt', short: 'Revisi', tag: 'praktik', visual: ['geminiCanvas', 'preview'], learn: 3,
        body: `<p>Tulis revisi di chat yang sama. Sebut <strong>bagian</strong> dan <strong>masalahnya</strong> dengan spesifik. Maksimal 2–3 kali revisi di workshop.</p>`,
        copy: [
          { label: 'Revisi umum', text: PROMPTS.revisiUmum },
          { label: 'Revisi: buat lebih mirip desain', text: PROMPTS.revisiMirip },
          { label: 'Revisi: tampilan mobile', text: PROMPTS.revisiMobile },
        ],
        key: 'Seperti brief ke developer: "tombolnya kurang bagus" tidak jelas. "Tombol Hero warna #FF6A3D, sudut membulat 24px" jelas.',
      },
      {
        title: 'Salin seluruh kode', short: 'Salin', tag: 'praktik', visual: ['geminiCanvas', 'code'], learn: 4,
        body: `<ol>
<li>Buka tab <strong>Code</strong> di Canvas.</li>
<li>Klik tombol <strong>Copy</strong> (ikon salin) — semua kode tersalin.</li>
<li>Cek: kode harus dimulai dengan <code>&lt;!DOCTYPE html&gt;</code> dan diakhiri dengan <code>&lt;/html&gt;</code>.</li>
</ol>`,
        warn: 'Jangan salin dari chat jika kodenya terpotong ("... sisa kode sama"). Minta AI: "Tampilkan ulang SELURUH kode".',
      },
      {
        title: 'Kuota habis? Pakai cadangan', short: 'Cadangan', tag: 'praktik', visual: 'aiBackup', learn: 1,
        body: `<p>Akun gratis punya batas pemakaian. Jika Gemini menolak atau lambat:</p>
<ul>
<li><a href="https://chatgpt.com" target="_blank" rel="noopener">ChatGPT</a> (free) — upload 2 gambar + prompt master yang sama.</li>
<li><a href="https://claude.ai" target="_blank" rel="noopener">Claude</a> (free) — upload 2 gambar + prompt master yang sama.</li>
</ul>
<p>Langkah setelah ini tetap sama: salin kode lengkap, lalu upload ke GitHub.</p>`,
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'upload', title: 'Upload ke GitHub', color: '#8c8478', minutes: '60–75', level: 'Praktik',
    sub: 'Buat repository, buat file index.html, upload foto.',
    learn: ['Repo username.github.io dibuat', 'index.html berisi kode', 'Foto ter-upload'],
    steps: [
      {
        title: 'Klik New', short: 'New', tag: 'praktik', visual: 'ghDashboard', learn: 0,
        body: `<p>Kembali ke tab GitHub. Di dashboard, klik tombol hijau <strong>New</strong> (atau ikon <strong>+</strong> di kanan atas → <strong>New repository</strong>).</p>`,
        key: 'Repository (repo) = folder proyek yang disimpan online di GitHub.',
      },
      {
        title: 'Nama repo: username.github.io', short: 'Nama repo', tag: 'praktik', visual: 'ghNewRepo', learn: 0,
        body: `<ol>
<li><strong>Repository name</strong>: ketik <code>username.github.io</code> — ganti "username" dengan username kamu, persis.</li>
<li>Pilih <strong>Public</strong>.</li>
<li>Klik <strong>Create repository</strong>.</li>
</ol>`,
        warn: 'Nama repo harus sama persis dengan username + .github.io. Contoh: username ranidesain → repo ranidesain.github.io.',
      },
      {
        title: 'Buat file index.html', short: 'Buat file', tag: 'praktik', visual: 'ghAddFile', learn: 1,
        body: `<p>Repo kamu masih kosong. Klik link <strong>creating a new file</strong>.</p>
<p>(Jika repo sudah ada isinya: klik <strong>Add file</strong> → <strong>Create new file</strong>.)</p>`,
      },
      {
        title: 'Tempel kode', short: 'Tempel', tag: 'praktik', visual: 'ghEditor', learn: 1,
        body: `<ol>
<li>Di kotak nama file, ketik <code>index.html</code>.</li>
<li>Klik area editor, tempel kode: <kbd>Ctrl</kbd>+<kbd>V</kbd> (Windows) atau <kbd>Cmd</kbd>+<kbd>V</kbd> (Mac).</li>
<li>Klik <strong>Commit changes…</strong></li>
</ol>`,
        copy: [{ label: 'Nama file', text: 'index.html' }],
      },
      {
        title: 'Commit = simpan', short: 'Commit', tag: 'praktik', visual: 'ghCommit', learn: 1,
        body: `<p>Kotak dialog muncul. Pesan default (<em>Create index.html</em>) sudah cukup. Klik <strong>Commit changes</strong>.</p>`,
        key: 'Commit = simpan + catat riwayat. Setiap commit adalah titik yang bisa kamu lihat lagi nanti, seperti version history di Figma.',
      },
      {
        title: 'Upload foto', short: 'Foto', tag: 'praktik', visual: 'ghUpload', learn: 2,
        body: `<ol>
<li>Di halaman repo, klik <strong>Add file</strong> → <strong>Upload files</strong>.</li>
<li>Seret (drag) <code>foto-profil.jpg</code>, <code>karya-1.jpg</code>, dst. ke kotak upload.</li>
<li>Klik <strong>Commit changes</strong>.</li>
</ol>
<p>Jangan upload <code>desain-desktop.png</code> dan <code>desain-mobile.png</code> — itu hanya untuk AI.</p>`,
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'live', title: 'Go Live', color: '#3f9b5a', minutes: '75–90', level: 'Praktik',
    sub: 'Cek GitHub Pages, buka website, tes di HP.',
    learn: ['Pages aktif', 'Website terbuka di browser', 'Tes di HP', 'Tahu cara atasi masalah umum'],
    steps: [
      {
        title: 'Cek Settings → Pages', short: 'Pages', tag: 'praktik', visual: 'ghPages', learn: 0,
        body: `<ol>
<li>Di repo, klik tab <strong>Settings</strong> → menu <strong>Pages</strong>.</li>
<li>Repo bernama <code>username.github.io</code> biasanya aktif otomatis.</li>
<li>Belum aktif? Di <strong>Source</strong> pilih <em>Deploy from a branch</em>, branch <strong>main</strong>, folder <strong>/ (root)</strong>, lalu <strong>Save</strong>.</li>
</ol>`,
      },
      {
        title: 'Tunggu deploy 1–2 menit', short: 'Deploy', tag: 'praktik', visual: 'ghActions', learn: 0,
        body: `<p>Buka tab <strong>Actions</strong>. Ada proses <em>pages build and deployment</em>.</p>
<ul>
<li>Kuning = sedang proses.</li>
<li>Hijau = selesai, website live.</li>
<li>Merah = ada masalah → lihat step Troubleshoot.</li>
</ul>`,
        key: 'Deploy = memindahkan file dari repo ke server yang menayangkan website. GitHub melakukannya otomatis setiap kamu commit.',
      },
      {
        title: 'Buka website kamu', short: 'Buka', tag: 'praktik', visual: 'phoneTest', learn: 1,
        body: `<ol>
<li>Buka <code>https://username.github.io</code> di tab baru.</li>
<li>Ketik alamat yang sama di HP kamu.</li>
<li>Kirim link ke teman sebelah — minta dia membuka di HP-nya.</li>
</ol>
<p>Tampilan belum berubah setelah update? Tekan <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> (Windows) atau <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> (Mac), atau buka di mode incognito.</p>`,
        key: 'Selamat — website kamu sekarang bisa diakses publik dari mana saja.',
      },
      {
        title: 'Troubleshoot', short: 'Masalah', tag: 'praktik', visual: 'bugs', learn: 3,
        body: `<table class="mini-table">
<tr><th>Masalah</th><th>Solusi</th></tr>
<tr><td>404 / "There isn't a GitHub Pages site here"</td><td>Cek nama repo = <code>username.github.io</code>. Cek nama file = <code>index.html</code> (huruf kecil). Tunggu 2 menit lagi.</td></tr>
<tr><td>Gambar tidak muncul</td><td>Nama file di repo harus sama persis dengan di kode. Atau pakai prompt di bawah.</td></tr>
<tr><td>Tampilan HP berantakan</td><td>Pakai prompt revisi mobile di modul AI, lalu edit ulang index.html.</td></tr>
<tr><td>Halaman kosong putih</td><td>Kode terpotong. Minta AI tampilkan ulang SELURUH kode, tempel lagi.</td></tr>
</table>`,
        copy: [{ label: 'Prompt: gambar tidak muncul', text: PROMPTS.revisiGambar }],
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'iterasi', title: 'Revisi & Iterasi', color: '#ff6a3d', minutes: '90–100', level: 'Praktik',
    sub: 'Ubah website kapan saja: prompt, salin, edit, commit.',
    learn: ['Paham siklus revisi', 'Bisa edit index.html di GitHub', 'Paham riwayat commit'],
    steps: [
      {
        title: 'Siklus revisi', short: 'Siklus', tag: 'teori', visual: 'iterateLoop', learn: 0,
        body: `<p>Setiap kali ingin mengubah website, ulangi siklus ini:</p>
<ol>
<li>Tulis prompt revisi di Gemini (chat yang sama).</li>
<li>Salin seluruh kode baru.</li>
<li>Edit <code>index.html</code> di GitHub, ganti semua isinya.</li>
<li>Commit.</li>
<li>Tunggu 1–2 menit, refresh website.</li>
</ol>`,
        key: 'Simpan link chat Gemini kamu. Chat itu menyimpan konteks desain, jadi revisi berikutnya lebih cepat.',
      },
      {
        title: 'Edit index.html', short: 'Edit', tag: 'praktik', visual: 'ghEditor', learn: 1,
        body: `<ol>
<li>Di repo, klik file <code>index.html</code>.</li>
<li>Klik ikon pensil ✎ (<strong>Edit this file</strong>).</li>
<li>Pilih semua: <kbd>Ctrl</kbd>+<kbd>A</kbd> / <kbd>Cmd</kbd>+<kbd>A</kbd>, lalu tempel kode baru.</li>
<li>Klik <strong>Commit changes</strong>.</li>
</ol>
<p>Perubahan kecil (ganti 1 kata, 1 warna)? Kamu bisa langsung edit teksnya di sini, tanpa AI.</p>`,
      },
      {
        title: 'Riwayat commit', short: 'Riwayat', tag: 'teori', visual: 'ghHistory', learn: 2,
        body: `<p>Klik jumlah <strong>commits</strong> di halaman repo untuk melihat semua perubahan.</p>
<p>Salah edit? Buka commit lama, salin kode dari sana, lalu tempel lagi ke <code>index.html</code>.</p>`,
        key: 'Ini alasan developer memakai GitHub: tidak ada perubahan yang hilang.',
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'mcp', title: 'Take-home: Figma MCP', color: '#7a63c9', minutes: '110–115', level: 'Lanjutan',
    sub: 'Cara lanjutan: AI membaca file Figma langsung. Untuk dicoba di rumah.',
    learn: ['Paham konsep MCP', 'Tahu beda jalur gambar vs MCP', 'Tahu alur demo'],
    steps: [
      {
        title: 'Apa itu Figma MCP?', short: 'Konsep', tag: 'demo', visual: 'mcpDiagram', learn: 0,
        body: `<p><strong>MCP</strong> (Model Context Protocol) adalah cara standar untuk menghubungkan AI dengan aplikasi lain.</p>
<p>Dengan <strong>Figma MCP server</strong>, AI agent bisa membaca isi file Figma: nama layer, warna, font, ukuran, dan auto layout. AI tidak perlu menebak dari gambar.</p>`,
        key: 'Jalur gambar = AI melihat foto desain. Jalur MCP = AI membaca "resep" desain.',
      },
      {
        title: 'Gambar vs MCP', short: 'Bandingkan', tag: 'demo', visual: 'imageVsMcp', learn: 1,
        body: `<p>Hari ini kita pakai jalur gambar karena gratis dan tanpa setup.</p>
<p>Jalur MCP memberi hasil lebih presisi, tapi biasanya perlu aplikasi AI agent (contoh: editor kode dengan AI) dan paket Figma atau AI tertentu.</p>`,
        warn: 'Syarat paket Figma dan aplikasi yang didukung bisa berubah. Cek dokumentasi resmi Figma tentang MCP server sebelum mencoba.',
      },
      {
        title: 'Alur demo', short: 'Demo', tag: 'demo', visual: 'mcpFlow', learn: 2,
        body: `<ol>
<li>Aktifkan Figma MCP server sesuai dokumentasi Figma.</li>
<li>Hubungkan ke AI agent yang mendukung MCP.</li>
<li>Di Figma, pilih frame → klik kanan → <strong>Copy link to selection</strong>.</li>
<li>Tempel link di AI agent dengan prompt: "Buat halaman ini jadi index.html responsif".</li>
<li>Review hasil, lalu upload ke GitHub seperti biasa.</li>
</ol>`,
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'lanjut', title: 'Langkah Lanjut', color: '#4a7bd0', minutes: '115–120', level: 'Bonus',
    sub: 'Kembangkan portfolio kamu setelah workshop.',
    learn: ['Tahu opsi pengembangan', 'Tahu cara klaim bonus AI Plus'],
    steps: [
      {
        title: 'Kembangkan portfolio', short: 'Lanjut', tag: 'bonus', visual: 'nextSteps', learn: 0,
        body: `<ul>
<li><strong>Domain sendiri</strong> (contoh <code>namakamu.com</code>): beli domain, sambungkan di Settings → Pages → Custom domain.</li>
<li><strong>Multi-halaman</strong>: minta AI membuat <code>karya-1.html</code> untuk detail tiap karya.</li>
<li><strong>Belajar dasar</strong> HTML/CSS di <a href="https://developer.mozilla.org/id/docs/Learn" target="_blank" rel="noopener">MDN</a> agar bisa edit kecil sendiri.</li>
<li><strong>Update rutin</strong>: tambah karya baru tiap semester.</li>
</ul>`,
        copy: [{ label: 'Isi README.md (opsional)', text: PROMPTS.readme }],
      },
      {
        title: 'Bonus: Google AI Plus', short: 'AI Plus', tag: 'bonus', visual: 'aiPlus', learn: 1,
        body: `<p>Opsional. Google AI Plus memberi kuota Gemini lebih besar. Workshop ini <strong>tidak</strong> membutuhkannya.</p>
<ol>
<li>Scan QR dari fasilitator (membuka Tokopedia → Belajar).</li>
<li>Checkout "Google AI Plus Gemini AI+" seharga Rp1, lalu bayar.</li>
<li>Buka Riwayat Transaksi → transaksi Google AI Plus → <strong>Redeem Android &amp; Web</strong>.</li>
<li>Pilih akun Google kamu → <strong>Mulai Uji Coba</strong>.</li>
</ol>`,
        warn: 'Cek tanggal perpanjangan di akun Google → Pembayaran & langganan. Batalkan sebelum masa uji coba selesai jika tidak ingin ditagih. Info resmi: Tokopedia Help.',
        copy: [{ label: 'Info resmi Tokopedia', text: 'https://www.tokopedia.com/help/article/st-int475-tebus-murah-voucher-google-plus-ai' }],
      },
    ],
  },
];
