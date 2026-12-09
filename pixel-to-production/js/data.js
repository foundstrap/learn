/* Pixel to Production — workshop content (Bahasa Indonesia).
   Edit the text here. Each module = one item in the left sidebar.
   Each step: { title, short, tag, visual, body, key, warn, copy:[{label,text}], table } */

const PROMPTS = {
  master: `Kamu adalah web developer senior. Saya lampirkan 1 gambar: desain halaman Home website portfolio (versi desktop, dari atas sampai bawah).

Tugas: buat SATU file index.html yang meniru desain ini semirip mungkin. HTML, CSS (di dalam <style>), dan JavaScript (di dalam <script>) ada di file yang sama.

GAYA VISUAL
- Latar utama putih. Section Hero, Services, dan "Let's Talk" memakai gradient oranye ke pink: #FF7740 → #FF5357 → #FF94C3, dengan tekstur gelombang halus (buat dengan CSS, contoh radial-gradient berlapis).
- Warna aksen pink: #FF1C6A (titik di logo, label kecil, link "KNOW MORE", ikon sosmed, bintang).
- Harga di Pricing: #FF53B3. Latar section Pricing: pink muda #FFECF2.
- Teks utama hampir hitam #111111. Tombol utama: pill hitam dengan teks putih kapital kecil.
- Footer: hitam #0A0104 dengan teks putih.
- Font: "Plus Jakarta Sans" dari Google Fonts. Judul tebal sedang, rapat, ukuran besar.
- Sudut kartu sedikit membulat, banyak ruang kosong, garis pemisah tipis abu-abu.
- Setiap judul section diawali titik kecil pink.

SECTION (urutan persis seperti gambar)
1. Navbar: logo "Hire Alea." (titik pink), menu HOME, ABOUT, SERVICES ▾, PAGES ▾, CONTACT ME (warna pink), tombol hitam "LET'S CHAT" di kanan.
2. Hero (gradient): label kecil "Welcome to Alea's World", judul putih besar 2 baris "Bringing Ideas to Life, One Design at a Time", 1 paragraf pendek, tombol hitam "HIRE ME" dengan ikon. Kanan: foto profil di dalam kotak pink-magenta, dengan kartu kecil putih "Alea Ferguson · Available for freelance work". Di bawah: kartu putih lebar "Project Statistic" + paragraf, dan 3 angka besar: 120+ Website Design, 80+ Mobile App, 260+ Brand Identity. Tambah lingkaran dekoratif setengah oranye di tepi kartu.
3. About: label "Get to Know Alea", judul "The Story Behind the Designs" di kiri, 2 paragraf di kanan.
4. Baris 5 logo klien abu-abu (buat sederhana dengan teks/SVG).
5. Professional Experience: 5 baris, jabatan di kiri, 2 pill kecil di kanan (perusahaan, tahun), garis pemisah antar baris:
   Senior UI/UX Designer · Creative Minds Studio · 2022–Present
   Lead Product Designer · Innova Labs · 2020–2022
   UI Designer · Pixel Craft Agency · 2018–2020
   Graphic Designer · Artistic Solutions · 2017–2018
   Junior UI/UX Designer · DesignHub · 2016–2017
6. Skills: judul + paragraf di kiri, tag pill di kanan: User Interface, User Experience, Wireframing, Interaction Design, Adobe XD, Design Systems Development, Usability Testing, Visual Design.
7. Services Offered (gradient): judul putih, tombol putih "HIRE ME" di kanan. 3 kartu putih dengan gambar di atas: UI Design, Graphic Design, Web Development. Tiap kartu: judul, 2 baris deskripsi, link pink "KNOW MORE".
8. Selected Works: label "Portfolio", judul di tengah. 2 proyek, teks di kiri dan gambar besar di kanan:
   - Pill "2023" + "FUTURE VISION", judul "Interactive Dashboard for Analytics", paragraf, tabel kecil Role: Lead Web Developer, Company: Tech Innovators Ltd., Details: ikon panah pink.
   - Pill "2022" + "CREATIVE SOLUTIONS INC.", judul "E-commerce Website Revamp", paragraf, Role: UI Designer, Company: Creative Solutions Inc., Details: ikon panah pink.
   Di bawahnya: paragraf pendek di tengah + tombol hitam "SEE ALL WORKS".
9. Pricing (latar pink muda): label "Pricing Plans", judul "Flexible Options for Your Needs". Kiri: gambar besar (tablet di atas meja). Kanan: pill pink "Services and Pricing Plans", lalu 3 kartu putih: Basic Package $500/mo, Standard Package $1,000/mo, Premium Package $2,000/mo, tiap kartu dengan 2 baris deskripsi. Di bawah: paragraf + tombol hitam "SEE ALL PRICING".
10. What Clients Say: 3 kartu pink muda. Tiap kartu: 5 bintang pink, kutipan 4–5 baris, foto bulat kecil, nama + jabatan:
   Adrienne Flatley · CEO, Tech Innovators
   Julia McCullough · Product Manager, Future Vision
   Juana Herman · Founder, Startup Hub
11. Let's Talk (gradient): teks putih sangat besar "Let's [foto kecil sudut membulat] Talk", paragraf, tombol putih "SCHEDULE A CALL" dengan ikon.
12. Footer (hitam): logo "Hire Alea." besar, paragraf, 4 ikon sosmed bulat pink, tombol outline "WRITE A MESSAGE" dan tombol putih "DISCUSS PROJECT", menu HOME, ABOUT ME, SERVICES, BLOG, CONTACT, lalu copyright kecil.

TEKS
- Salin semua judul, label, angka, nama, dan harga dari gambar.
- Teks lorem ipsum di gambar: ganti dengan teks contoh singkat dalam bahasa Inggris yang masuk akal untuk website portfolio.

GAMBAR (nama file tetap + placeholder otomatis)
- Setiap <img> WAJIB memakai nama file lokal di bawah ini, persis, tanpa folder di depannya. Nanti saya upload file dengan nama yang sama di folder index.html.
- Setiap <img> WAJIB punya fallback placeholder dengan atribut onerror, supaya gambar tetap tampil sebelum file saya ada. Pola:
  <img src="foto-profil.jpg" onerror="this.onerror=null;this.src='https://picsum.photos/seed/profil/600/700'" alt="...">
- Daftar gambar:
  foto-profil.jpg → foto Hero, foto bulat di kartu "Available for freelance work", dan foto kecil di "Let's Talk" (fallback https://picsum.photos/seed/profil/600/700)
  layanan-1.jpg, layanan-2.jpg, layanan-3.jpg → gambar kartu Services (fallback https://picsum.photos/seed/layanan1/800/600, dst.)
  karya-1.jpg, karya-2.jpg → gambar Selected Works (fallback https://picsum.photos/seed/karya1/900/700, dst.)
  pricing.jpg → gambar section Pricing (fallback https://picsum.photos/seed/pricing/800/800)
  testimoni-1.jpg, testimoni-2.jpg, testimoni-3.jpg → foto bulat testimoni (fallback https://randomuser.me/api/portraits/women/44.jpg, men/32.jpg, women/68.jpg)
- Jangan pakai URL images.unsplash.com.
- Semua <img> pakai object-fit: cover. Foto orang pakai object-position: center top agar wajah tidak terpotong.

TEKNIS
- Responsif: layout desktop untuk layar 1024px ke atas. Tablet 2 kolom. Mobile (di bawah 768px) 1 kolom, menu jadi tombol hamburger, judul mengecil, tidak ada teks yang keluar layar.
- Tanpa framework atau library (tanpa React, Tailwind, Bootstrap). Boleh Google Fonts.
- Menu navigasi scroll halus ke tiap section. Animasi muncul halus saat scroll (IntersectionObserver).
- Tambahkan <title> dan <meta name="description">.
- Berikan kode lengkap dalam satu blok, dari <!DOCTYPE html> sampai </html>, tanpa dipotong.`,

  oneShot: `Kamu adalah web designer dan web developer senior. Buat SATU file index.html untuk website portfolio online 1 halaman. HTML, CSS (di dalam <style>), dan JavaScript (di dalam <script>) ada di file yang sama.

Tidak ada gambar desain. Ikuti arahan gaya di bawah dengan tepat.

GAYA VISUAL: "Clean editorial"
- Latar krem hangat #F6F1EA, kartu putih #FFFFFF, teks #1A1A1A, teks kedua #5C5C5C.
- Aksen: oranye terakota #E2553A. Warna pendukung: hijau zaitun #6B7F4E.
- Font dari Google Fonts: "Fraunces" untuk judul (besar, tegas), "Inter" untuk teks biasa.
- Grid lebar maksimum 1200px, banyak ruang kosong, garis tipis #E4DDD2 sebagai pemisah.
- Tombol: pill, aksen oranye dengan teks putih. Tombol kedua: outline hitam.
- Sudut kartu 16px, bayangan sangat halus. Hover: kartu naik sedikit dan gambar zoom pelan.

DATA (contoh, nanti saya ganti sendiri)
- Nama: Alex Morgan
- Peran: Creative Designer & Visual Storyteller
- Kota: Jakarta, Indonesia
- Email: hello@alexmorgan.com

SECTION (urut)
1. Navbar sticky: logo teks "Alex Morgan." (titik oranye), menu Home, About, Works, Services, Contact, tombol "Let's Talk". Mobile: hamburger.
2. Hero: label kecil "Available for projects", judul besar "Designing ideas that people remember.", paragraf 2 baris, 2 tombol ("See My Works" dan "Download CV"). Kanan: foto profil persegi panjang tegak dengan kartu kecil melayang "5+ Years Experience".
3. Angka: 3 statistik dalam 1 baris: 120+ Projects, 40+ Happy Clients, 12 Awards.
4. About: judul "About Me", 2 paragraf singkat, dan daftar 6 skill dalam bentuk tag pill.
5. Selected Works: judul + filter tab (All, Branding, Illustration, UI/UX, Photography). Grid 6 karya (3 kolom desktop, 2 tablet, 1 mobile). Tiap kartu: gambar, kategori kecil, judul karya, tahun. Filter tab harus berfungsi dengan JavaScript.
6. Services: 4 kartu dengan ikon SVG sederhana: Branding, Illustration, UI/UX Design, Content Design. Tiap kartu: judul + 2 baris deskripsi.
7. Experience: timeline 4 baris (tahun, jabatan, perusahaan).
8. Testimonials: 3 kartu kutipan dengan foto bulat, nama, jabatan.
9. Contact: judul besar "Let's work together.", email yang bisa diklik (mailto), 4 link sosmed (Instagram, Behance, Dribbble, LinkedIn), dan form sederhana (nama, email, pesan) yang tampil rapi (tidak perlu benar-benar mengirim).
10. Footer: nama, copyright tahun berjalan (otomatis dengan JavaScript), tombol "Back to top".

TEKS
- Semua teks website dalam bahasa Inggris, singkat, dan terdengar profesional. Jangan pakai lorem ipsum.

GAMBAR (nama file tetap + placeholder otomatis)
- Setiap <img> WAJIB memakai nama file lokal di bawah ini, persis, tanpa folder di depannya. Nanti saya upload file dengan nama yang sama di folder index.html.
- Setiap <img> WAJIB punya fallback placeholder dengan atribut onerror. Pola:
  <img src="foto-profil.jpg" onerror="this.onerror=null;this.src='https://picsum.photos/seed/profil/600/750'" alt="...">
- Daftar gambar:
  foto-profil.jpg → foto Hero (fallback https://picsum.photos/seed/profil/600/750)
  karya-1.jpg sampai karya-6.jpg → grid Selected Works (fallback https://picsum.photos/seed/karya1/800/600 sampai karya6)
  testimoni-1.jpg, testimoni-2.jpg, testimoni-3.jpg → foto bulat testimoni (fallback https://randomuser.me/api/portraits/women/44.jpg, men/32.jpg, women/68.jpg)
- Jangan pakai URL images.unsplash.com.
- Semua <img> pakai object-fit: cover dan loading="lazy". Foto orang pakai object-position: center top.

TEKNIS
- Responsif penuh: desktop, tablet, mobile (di bawah 768px 1 kolom, tidak ada teks keluar layar).
- Tanpa framework atau library (tanpa React, Tailwind, Bootstrap). Boleh Google Fonts.
- Scroll halus ke tiap section, menu aktif berubah saat scroll, animasi muncul halus (IntersectionObserver).
- Tambahkan <title> dan <meta name="description">.
- Berikan kode lengkap dalam satu blok, dari <!DOCTYPE html> sampai </html>, tanpa dipotong.`,

  masterSendiri: `Kamu adalah web developer senior. Saya lampirkan 1 gambar: desain halaman website portfolio saya (versi desktop, lebar 1440px).

Buat SATU file index.html yang berisi HTML, CSS (di dalam <style>), dan JavaScript (di dalam <script>).

Aturan:
1. Tiru layout, urutan section, jarak, ukuran teks, dan gaya visual dari gambar semirip mungkin.
2. Warna (pakai kode ini, jangan menebak):
   - Teks: #______
   - Latar: #______
   - Aksen/tombol: #______
   - Pendukung: #______
3. Font: ______ dari Google Fonts (judul) dan ______ (teks biasa).
4. Foto: pakai nama file ini PERSIS, di folder yang sama dengan index.html:
   foto-profil.jpg, karya-1.jpg, karya-2.jpg, karya-3.jpg
   Setiap <img> wajib punya fallback placeholder, contoh:
   <img src="karya-1.jpg" onerror="this.onerror=null;this.src='https://picsum.photos/seed/karya1/800/600'" alt="...">
5. Salin semua teks dari gambar persis seperti di desain.
6. Jangan pakai framework atau library (tanpa React, tanpa Tailwind, tanpa Bootstrap). Boleh pakai Google Fonts.
7. Tambahkan: menu navigasi yang scroll halus ke tiap section dan animasi muncul yang halus saat scroll.
8. Tambahkan <title> dan <meta name="description"> dengan nama saya.

PENTING: website harus RESPONSIF. Gambar hanya versi desktop, jadi buat sendiri versi tablet dan mobile:
- Desktop (1024px ke atas): sama seperti gambar.
- Tablet (768–1023px): grid jadi 2 kolom, jarak sedikit lebih kecil.
- Mobile (di bawah 768px): semua section 1 kolom, menu jadi tombol hamburger, judul mengecil, gambar selebar layar, tidak ada teks yang keluar layar dan tidak ada scroll ke samping.

Berikan kode lengkap dalam satu blok, dari <!DOCTYPE html> sampai </html>, tanpa dipotong.`,

  revisiUmum: `Hasilnya sudah bagus. Tolong perbaiki:
1. [tulis bagian yang salah, contoh: jarak antara judul Hero dan tombol terlalu jauh]
2. [contoh: kartu karya di mobile harus 1 kolom, bukan 2]

Jangan ubah bagian lain. Tampilkan ulang SELURUH kode index.html yang sudah diperbaiki, lengkap tanpa dipotong.`,

  revisiMirip: `Bandingkan lagi hasil kode dengan gambar desain yang saya lampirkan. Sebutkan 5 perbedaan terbesar (layout, ukuran font, warna, jarak, gambar), lalu perbaiki semuanya. Tampilkan ulang SELURUH kode index.html, lengkap tanpa dipotong.`,

  revisiMobile: `Tampilan mobile (layar di bawah 768px) belum rapi. Perbaiki khusus bagian mobile:
- semua section 1 kolom
- teks tidak keluar dari layar
- menu jadi tombol hamburger
- gambar menyesuaikan lebar layar
Jangan ubah tampilan desktop. Tampilkan ulang SELURUH kode index.html.`,

  revisiGambar: `Gambar di website tidak memakai nama file yang benar. Perbaiki SEMUA tag <img>:
- src memakai nama file lokal persis (huruf kecil, tanpa folder di depannya): foto-profil.jpg, karya-1.jpg, karya-2.jpg, dan seterusnya sesuai daftar di prompt awal.
- Setiap <img> punya fallback: onerror="this.onerror=null;this.src='https://picsum.photos/seed/NAMA/LEBAR/TINGGI'".
Jangan ubah bagian lain. Tampilkan ulang SELURUH kode index.html.`,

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

  agentEdit: `Buka file index.html di folder USERNAME.github.io. Ubah bagian berikut:
1. Ganti judul utama menjadi: "[TULIS JUDUL BARU]"
2. Ganti warna tombol utama menjadi [TULIS KODE HEX, contoh #ff6a3d]
3. Tambah 1 kartu karya baru dengan gambar karya-4.jpg dan judul "[JUDUL KARYA]"
Jangan ubah bagian lain. Setelah selesai, jelaskan singkat apa saja yang kamu ubah.`,
  agentClone: `Clone repository GitHub saya ke folder project ini memakai git:
https://github.com/USERNAME/USERNAME.github.io.git
Setelah selesai, tunjukkan isi folder USERNAME.github.io. Untuk semua permintaan berikutnya, kerjakan di folder itu.`,
  agentPreview: `Buka file index.html di browser supaya saya bisa melihat hasilnya. Jika ada gambar yang tidak tampil, sebutkan nama file yang dicari.`,
  agentPull: `Jalankan git pull di folder USERNAME.github.io untuk mengambil perubahan terbaru dari GitHub. Jika ada konflik, jelaskan dulu sebelum mengubah apa pun.`,
  agCek: `Baca AGENTS.md. Jelaskan singkat dalam 3 poin: apa tujuan project ini, file apa saja yang boleh kamu ubah, dan perintah singkat apa saja yang bisa saya pakai. Jangan ubah file apa pun.`,
  agBuild: `build
Desain sumber: design/desain-home.png. Ikuti semua aturan di AGENTS.md.`,
  agBuildSendiri: `build
Desain sumber: design/[desain-saya.png] (abaikan desain-home.png).
Pakai nama file gambar ini di assets/images/: [foto-profil.jpg, karya-1.jpg, karya-2.jpg, karya-3.jpg], masing-masing dengan fallback placeholder.
Ikuti semua aturan lain di AGENTS.md.`,
  agPushFirst: `push pertama USERNAME`,
  agRevisiData: `revisi: Ganti data pribadi di seluruh website:
- Nama: [Nama Kamu] (juga di logo)
- Peran: [contoh: Graphic Designer & Illustrator]
- Email: [email@kamu.com]
- Kota: [Bandung, Indonesia]
Ganti juga <title> dan meta description. Jangan ubah bagian lain.`,
  agentPush: `Jalankan git status dan tunjukkan file apa saja yang berubah.
Lalu commit semua perubahan dengan pesan "Update judul, warna tombol, dan karya baru", kemudian push ke GitHub (branch main).
Tunjukkan setiap perintah git sebelum kamu jalankan.`,
  readme: `# Portfolio [Nama Kamu]

Website portfolio saya, dibuat di workshop Pixel to Production.
Live di: https://[username].github.io`,
};

const BANK = {
  teks: [
    { label: "Ganti nama, peran, dan kontak", text: "revisi: Ganti data pribadi di seluruh website:\n- Nama: [Nama Kamu]\n- Peran: [contoh: Graphic Designer & Illustrator]\n- Email: [email@kamu.com]\n- Kota: [Bandung, Indonesia]\nGanti juga di logo, judul Hero, About, footer, <title>, dan meta description.\nJangan ubah bagian lain." },
    { label: "Tulis ulang teks About", text: "revisi: Tulis ulang teks di section About jadi lebih personal, maksimal 3 kalimat. Ceritakan: siapa saya, apa yang saya suka kerjakan, dan nilai yang saya tawarkan. Gunakan gaya santai tapi profesional.\nJangan ubah bagian lain." },
    { label: "Ubah semua teks ke Bahasa Indonesia", text: "revisi: Terjemahkan SEMUA teks di website ke Bahasa Indonesia yang natural (bukan terjemahan kaku). Label tombol tetap singkat, maksimal 3 kata.\nJangan ubah bagian lain." },
    { label: "Ganti judul Hero", text: "revisi: Ganti judul utama di Hero menjadi: \"[Judul baru kamu]\". Buat juga 1 kalimat sub-judul yang mendukung judul itu, maksimal 15 kata.\nJangan ubah bagian lain." },
    { label: "Ganti daftar skill", text: "revisi: Ganti daftar skill menjadi: [Ilustrasi Digital, Branding, Tipografi, Motion Graphic, Fotografi, Figma]. Tampilkan tetap sebagai tag pill.\nJangan ubah bagian lain." },
    { label: "Ganti isi Experience", text: "revisi: Ganti isi section Experience dengan data ini (jabatan · tempat · tahun):\n[Freelance Designer · Mandiri · 2024–Sekarang]\n[Intern Graphic Designer · Studio ABC · 2023]\n[Ketua Divisi Desain · Himpunan Mahasiswa · 2022–2023]\nJumlah baris menyesuaikan data di atas.\nJangan ubah bagian lain." },
  ],
  gaya: [
    { label: "Ganti palet warna", text: "revisi: Ganti palet warna website:\n- Aksen utama: [#4F46E5]\n- Aksen kedua: [#EC4899]\n- Latar: [#FAFAF9]\n- Teks: [#111827]\nTerapkan ke tombol, link, gradient, label, dan ikon. Pastikan teks tetap mudah dibaca (kontras cukup).\nJangan ubah bagian lain." },
    { label: "Ganti font", text: "revisi: Ganti font website memakai Google Fonts:\n- Judul: [Space Grotesk]\n- Teks biasa: [Inter]\nSesuaikan ketebalan dan ukuran agar hierarki judul tetap jelas.\nJangan ubah bagian lain." },
    { label: "Tambah mode gelap", text: "revisi: Tambahkan tombol mode gelap/terang di navbar (ikon matahari/bulan). Simpan pilihan di localStorage. Atur warna mode gelap agar tetap nyaman dibaca.\nJangan ubah bagian lain." },
    { label: "Gaya lebih minimalis", text: "revisi: Buat gaya visual lebih minimalis: kurangi bayangan dan gradient, perbanyak ruang kosong, pakai garis tipis sebagai pemisah, dan maksimal 2 warna aksen.\nJangan ubah bagian lain." },
    { label: "Gaya lebih berani", text: "revisi: Buat gaya visual lebih berani: judul lebih besar dan tebal, warna aksen lebih kuat, tombol lebih menonjol, dan tambahkan bentuk dekoratif sederhana (lingkaran/blob) di latar Hero.\nJangan ubah bagian lain." },
    { label: "Ubah bentuk tombol & kartu", text: "revisi: Ubah semua tombol jadi [pill (sudut penuh)] dan semua kartu jadi sudut [24px]. Tambahkan efek hover: tombol sedikit membesar, kartu naik 4px dengan bayangan halus.\nJangan ubah bagian lain." },
  ],
  layout: [
    { label: "Hapus section", text: "revisi: Hapus section [Pricing] beserta link menunya di navbar dan footer.\nJangan ubah bagian lain." },
    { label: "Tambah section baru", text: "revisi: Tambahkan section baru \"[Pendidikan]\" setelah section [Experience]. Isi: [Telkom University · S1 Desain Komunikasi Visual · 2022–Sekarang]. Gaya visual mengikuti section lain.\nJangan ubah bagian lain." },
    { label: "Ubah urutan section", text: "revisi: Ubah urutan section menjadi: Hero, About, Selected Works, Skills, Experience, Testimonials, Contact, Footer. Sesuaikan urutan menu navbar juga.\nJangan ubah bagian lain." },
    { label: "Selected Works jadi grid", text: "revisi: Ubah Selected Works jadi grid 3 kolom di desktop, 2 kolom di tablet, 1 kolom di mobile, berisi 6 karya: assets/images/karya-1.jpg sampai karya-6.jpg (tetap dengan fallback placeholder). Tiap kartu: gambar, judul, kategori.\nJangan ubah bagian lain." },
    { label: "Balik layout Hero", text: "revisi: Balik posisi Hero: foto di kiri, teks di kanan. Di mobile, foto tetap di atas teks.\nJangan ubah bagian lain." },
    { label: "Sederhanakan footer", text: "revisi: Sederhanakan footer jadi 1 baris: nama di kiri, link sosmed (Instagram, Behance, LinkedIn) di tengah, copyright di kanan. Di mobile jadi bertumpuk di tengah.\nJangan ubah bagian lain." },
  ],
  gambar: [
    { label: "Tambah slot karya baru", text: "revisi: Tambahkan 2 slot karya baru di Selected Works: assets/images/karya-3.jpg dan assets/images/karya-4.jpg, dengan judul \"[Judul Karya 3]\" dan \"[Judul Karya 4]\". Pakai pola fallback yang sama seperti gambar lain (onerror ke picsum.photos).\nJangan ubah bagian lain." },
    { label: "Ubah bentuk foto profil", text: "revisi: Ubah foto profil di Hero jadi [lingkaran / persegi dengan sudut 32px]. Ukuran tetap proporsional, object-fit: cover, object-position: center top.\nJangan ubah bagian lain." },
    { label: "Ubah rasio gambar karya", text: "revisi: Ubah semua gambar karya jadi rasio [4:5 (potret)] memakai aspect-ratio dan object-fit: cover, supaya semua kartu sama tinggi.\nJangan ubah bagian lain." },
    { label: "Efek hover gambar", text: "revisi: Tambahkan efek hover di gambar karya: gambar zoom pelan 1.05x, dan muncul overlay gelap transparan dengan judul karya di tengah.\nJangan ubah bagian lain." },
    { label: "Klik gambar jadi besar (lightbox)", text: "revisi: Saat gambar karya diklik, tampilkan gambar besar di tengah layar (lightbox) dengan latar gelap. Tutup dengan klik di luar gambar, tombol X, atau tombol Esc. Tanpa library.\nJangan ubah bagian lain." },
  ],
  interaksi: [
    { label: "Animasi muncul saat scroll", text: "revisi: Tambahkan animasi halus: setiap section dan kartu muncul (fade + naik sedikit) saat masuk layar, pakai IntersectionObserver. Hormati prefers-reduced-motion.\nJangan ubah bagian lain." },
    { label: "Navbar sticky dengan blur", text: "revisi: Buat navbar menempel di atas saat scroll (sticky), dengan latar putih transparan dan efek blur. Tambahkan garis bawah tipis saat halaman sudah di-scroll.\nJangan ubah bagian lain." },
    { label: "Angka statistik berjalan", text: "revisi: Buat angka statistik (contoh 120+, 80+) berjalan dari 0 ke nilai akhir saat section-nya terlihat di layar.\nJangan ubah bagian lain." },
    { label: "Efek mengetik di Hero", text: "revisi: Tambahkan efek mengetik di bawah judul Hero yang berganti-ganti: \"[UI Designer]\", \"[Illustrator]\", \"[Brand Designer]\".\nJangan ubah bagian lain." },
    { label: "Tombol kembali ke atas", text: "revisi: Tambahkan tombol bulat \"kembali ke atas\" di kanan bawah. Muncul setelah scroll 600px, scroll halus ke atas saat diklik.\nJangan ubah bagian lain." },
    { label: "Tombol WhatsApp", text: "revisi: Tambahkan tombol mengambang WhatsApp di kanan bawah yang membuka https://wa.me/[62812xxxxxxx] dengan pesan \"Halo, saya tertarik bekerja sama\".\nJangan ubah bagian lain." },
  ],
  cek: [
    { label: "Rapikan tampilan mobile", text: "revisi: Cek tampilan di layar 375px. Perbaiki: tidak ada teks atau gambar yang keluar layar, tidak ada scroll ke samping, menu jadi hamburger, ukuran judul mengecil, dan jarak antar section lebih rapat.\nJangan ubah bagian lain." },
    { label: "Perbaiki error & bug", text: "revisi: Periksa seluruh kode. Cari dan perbaiki: tag yang tidak tertutup, link menu yang tidak bekerja, gambar tanpa alt, dan error JavaScript. Sebutkan apa saja yang kamu perbaiki.\nJangan ubah bagian lain." },
    { label: "SEO & share preview", text: "revisi: Tambahkan: <title> dan meta description yang jelas dengan nama saya, meta Open Graph (og:title, og:description, og:image memakai assets/images/foto-profil.jpg), dan favicon emoji [🎨].\nJangan ubah bagian lain." },
    { label: "Cek kontras & aksesibilitas", text: "revisi: Periksa kontras warna teks dan tombol. Perbaiki yang kurang terbaca. Tambahkan alt di semua gambar, label di semua tombol ikon, dan fokus keyboard yang terlihat.\nJangan ubah bagian lain." },
  ],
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
<p>Kamu tidak menulis kode dari nol. <strong>Kamu yang mengarahkan, AI agent yang mengerjakan</strong>, dengan alur kerja yang sama seperti tim developer.</p>`,
        key: 'Website ini milik kamu. Kamu bisa update kapan saja, gratis, selama akun GitHub kamu aktif.',
      },
      {
        title: 'Alur Pixel → Production', short: 'Alur', tag: 'teori', visual: 'pipeline', learn: 1,
        body: `<ol>
<li><strong>Starter kit</strong>: folder berisi desain, struktur file, dan <code>AGENTS.md</code>.</li>
<li><strong>Antigravity</strong>: AI agent membaca desain dan aturan, lalu menulis kode.</li>
<li><strong>Preview</strong>: kamu cek dan revisi di laptop.</li>
<li><strong>Git push</strong>: agent mengirim file ke repo GitHub kamu.</li>
<li><strong>LIVE</strong>: GitHub Pages menayangkan website di <code>username.github.io</code>.</li>
</ol>
<p>Fasilitator juga mendemokan cara cepat dengan Gemini Canvas sebagai pembanding.</p>`,
        key: 'Setiap modul di sidebar kiri = 1 kotak di diagram ini. Ikuti urutannya.',
      },
      {
        title: 'Cek perlengkapan', short: 'Perlengkapan', tag: 'praktik', visual: 'kit', learn: 2,
        body: `<p>Pastikan semua ini siap sebelum lanjut:</p>
<ul>
<li>Laptop (Mac atau Windows) + browser <strong>Chrome</strong></li>
<li>Akun Google (Gmail pribadi atau kampus) untuk login Antigravity</li>
<li>Email aktif yang bisa kamu buka sekarang (untuk verifikasi GitHub)</li>
<li>Ruang disk kosong ±1 GB dan izin install aplikasi di laptop</li>
<li>Koneksi internet stabil</li>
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
<p>Hari ini agent menulis ketiganya di file terpisah: <code>index.html</code>, <code>css/style.css</code>, dan <code>js/main.js</code>. Ini struktur yang rapi dan mudah dirawat.</p>`,
        key: 'Nama index.html itu wajib. Browser selalu mencari file dengan nama ini sebagai halaman utama.',
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'github', title: 'Akun GitHub', color: '#3f9b5a', minutes: '5–15', level: 'Praktik',
    sub: 'Daftar akun GitHub gratis. Username kamu = alamat website kamu.',
    learn: ['Pilih username yang profesional', 'Daftar dan verifikasi akun', 'Login ke dashboard GitHub', 'Repo username.github.io (kosong) dibuat'],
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
<p>Jangan tutup tab GitHub. Sekarang kita buat repo untuk website kamu.</p>`,
        key: 'Checkpoint: kamu bisa melihat tombol hijau New di dashboard? Akun kamu siap.',
      },
      {
        title: 'Klik New', short: 'New', tag: 'praktik', visual: 'ghDashboard', learn: 3,
        body: `<p>Di dashboard, klik tombol hijau <strong>New</strong> (atau ikon <strong>+</strong> di kanan atas → <strong>New repository</strong>).</p>`,
        key: 'Repository (repo) = folder proyek yang disimpan online di GitHub.',
      },
      {
        title: 'Nama repo: username.github.io', short: 'Nama repo', tag: 'praktik', visual: 'ghNewRepo', learn: 3,
        body: `<ol>
<li><strong>Repository name</strong>: ketik <code>username.github.io</code> — ganti "username" dengan username kamu, persis.</li>
<li>Pilih <strong>Public</strong>.</li>
<li><strong>Jangan</strong> centang <em>Add a README</em>, .gitignore, atau license. Repo harus kosong.</li>
<li>Klik <strong>Create repository</strong>.</li>
</ol>`,
        warn: 'Nama repo harus sama persis dengan username + .github.io. Contoh: username ranidesain → repo ranidesain.github.io.',
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'tools', title: 'Install Git & Antigravity', color: '#7a63c9', minutes: '15–35', level: 'Praktik',
    sub: 'Siapkan laptop: Git untuk kirim file ke GitHub, Antigravity untuk AI agent. Kita install bersama.',
    learn: ['Git terpasang (git --version)', 'Siap login GitHub dari laptop', 'Antigravity terpasang', 'Login Antigravity selesai'],
    steps: [
      {
        title: 'Install Git', short: 'Git', tag: 'praktik', visual: 'gitInstall', learn: 0,
        body: `<p><strong>Git</strong> mencatat setiap perubahan file dan mengirimnya ke GitHub. Agent memakai Git untuk push.</p>
<ol>
<li><strong>Windows:</strong> download <a href="https://git-scm.com/downloads" target="_blank" rel="noopener">Git for Windows</a>, install dengan pilihan bawaan (klik Next sampai selesai). Paket ini sudah berisi <em>Git Credential Manager</em> untuk login GitHub.</li>
<li><strong>Mac:</strong> buka <strong>Terminal</strong>, ketik <code>git --version</code>, Enter. Jika muncul tawaran install <em>Command Line Tools</em>, klik <strong>Install</strong>, tunggu selesai.</li>
<li>Cek: buka Terminal (Mac) / Git Bash (Windows), ketik <code>git --version</code>, Enter. Muncul <code>git version 2.x.x</code> = berhasil.</li>
</ol>`,
        key: 'Nama dan email untuk commit tidak perlu diisi manual. Agent mengeceknya saat push pertama dan akan bertanya jika masih kosong.',
        copy: [{ label: 'Cek Git', text: 'git --version' }],
      },
      {
        title: 'Siapkan login GitHub', short: 'Login GitHub', tag: 'praktik', visual: 'agLogin', learn: 1,
        body: `<p><strong>Windows:</strong> tidak perlu apa-apa sekarang. Saat push pertama, jendela login GitHub muncul di browser.</p>
<p><strong>Mac:</strong></p>
<ol>
<li>Download dan install <a href="https://cli.github.com" target="_blank" rel="noopener">GitHub CLI</a> (installer macOS).</li>
<li>Di Terminal, jalankan <code>gh auth login</code>.</li>
<li>Pilih <strong>GitHub.com</strong> → <strong>HTTPS</strong> → <strong>Yes</strong> (authenticate Git) → <strong>Login with a web browser</strong>.</li>
<li>Salin kode 8 huruf, tekan Enter, tempel kode di browser, lalu <strong>Authorize</strong>.</li>
</ol>`,
        warn: 'Pilihan di layar bisa sedikit berbeda antar versi. Panduan resmi: docs.github.com → Caching your GitHub credentials in Git.',
        copy: [{ label: 'Login GitHub di Mac', text: 'gh auth login' }],
      },
      {
        title: 'Download & install Antigravity', short: 'Antigravity', tag: 'praktik', visual: 'agInstall', learn: 2,
        body: `<p><strong>Google Antigravity</strong> adalah aplikasi AI agent. Agent bisa membaca folder kamu, menulis file, dan menjalankan perintah, dengan izin kamu.</p>
<ol>
<li>Buka <a href="https://antigravity.google/download" target="_blank" rel="noopener">antigravity.google/download</a>.</li>
<li><strong>Mac</strong> (macOS 13 atau lebih baru): download <code>.dmg</code>, buka, seret <strong>Antigravity</strong> ke <strong>Applications</strong>.</li>
<li><strong>Windows</strong> (10 64-bit atau 11): jalankan file <code>.exe</code>, ikuti wizard sampai selesai.</li>
</ol>
<p>Paket individu gratis dengan batas kuota agent. Google AI Pro/Ultra memberi kuota lebih besar.</p>`,
        warn: 'Antigravity berkembang cepat. Nama tombol dan syarat sistem bisa berubah. Cek antigravity.google/docs jika tampilan berbeda.',
        copy: [{ label: 'Link download', text: 'https://antigravity.google/download' }],
      },
      {
        title: 'Login & setup awal', short: 'Setup', tag: 'praktik', visual: 'agSetup', learn: 3,
        body: `<ol>
<li>Buka Antigravity. Klik <strong>Continue with Google</strong>.</li>
<li>Browser terbuka. Login dengan akun Google, lalu kembali ke aplikasi (klik <strong>Open Antigravity</strong> jika diminta).</li>
<li><em>"What best describes your work?"</em>: pilih yang paling dekat, atau <strong>Skip</strong>.</li>
<li>Pilih tema. Plugin tambahan boleh dilewati.</li>
<li>Setujui syarat penggunaan, klik <strong>Finish</strong>.</li>
</ol>`,
        key: 'Checkpoint: kamu melihat menu Projects di Antigravity? Laptop kamu siap.',
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'ai', optional: true, title: 'Demo: Gemini Canvas', color: '#4a7bd0', minutes: '35–40 · demo', level: 'Demo fasilitator',
    sub: 'Didemokan oleh fasilitator. Peserta cukup menonton, lalu lanjut ke modul 05. Tidak dihitung di progres.',
    learn: ['Buka Gemini Canvas', 'Upload desain + prompt master', 'Cek preview desktop & mobile', 'Revisi dengan prompt', 'Download file index.html'],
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
        body: `<p><strong>Opsi A: pakai gambar desain dari fasilitator</strong> <em>(disarankan)</em></p>
<p><a class="dl-btn" href="assets/desain-home.png" download="desain-home.png">⬇ Download gambar desain Home (PNG, 5 MB)</a></p>
<ol>
<li>Download gambar di atas, simpan di laptop.</li>
<li>Di Gemini, klik <strong>+</strong> → upload <code>desain-home.png</code>.</li>
<li>Salin <strong>Prompt master</strong> di bawah. Langsung tempel, tidak perlu diisi apa pun.</li>
<li>Pastikan Canvas aktif, lalu kirim.</li>
</ol>
<p><strong>Opsi B: tanpa gambar.</strong> Salin <strong>Prompt one-shot</strong>, tempel, lalu kirim. AI membuat website portfolio dengan gaya yang sudah ditentukan.</p>
<p><strong>Punya desain Figma sendiri?</strong> Upload 1 gambar desain desktop, lalu pakai prompt ketiga. Isi bagian ______ dengan warna HEX dan font kamu.</p>`,
        copy: [
          { label: 'Prompt master (dengan gambar fasilitator)', text: PROMPTS.master },
          { label: 'Prompt one-shot (tanpa gambar)', text: PROMPTS.oneShot },
          { label: 'Prompt untuk desain sendiri (1 gambar)', text: PROMPTS.masterSendiri },
        ],
        key: 'Prompt yang jelas = hasil yang mirip. AI tidak bisa membaca pikiran, tapi bisa membaca daftar aturan.',
      },
      {
        title: 'Cek preview', short: 'Preview', tag: 'praktik', visual: ['geminiCanvas', 'preview'], learn: 2,
        body: `<p>Tunggu Gemini selesai menulis kode (± 1–2 menit). Buka tab <strong>Preview</strong>.</p>
<ul>
<li>Bandingkan dengan gambar desain: layout, warna, font, urutan section.</li>
<li>Foto di website masih <strong>placeholder</strong> (foto acak dari internet). Ini normal.</li>
<li><strong>Jangan</strong> upload foto kamu ke chat Gemini untuk mengganti foto. Foto itu tidak bisa masuk ke website. Ganti foto nanti cukup dengan upload file ke GitHub (modul 05).</li>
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
          { label: 'Revisi: perbaiki nama file gambar', text: PROMPTS.revisiGambar },
        ],
        key: 'Seperti brief ke developer: "tombolnya kurang bagus" tidak jelas. "Tombol Hero warna #FF6A3D, sudut membulat 24px" jelas.',
      },
      {
        title: 'Download file HTML', short: 'Download', tag: 'praktik', visual: ['geminiCanvas', 'export'], learn: 4,
        body: `<ol>
<li>Di panel Canvas, klik <strong>Export</strong> (kanan atas).</li>
<li>Pilih <strong>Download code</strong>. Jangan pilih Google Sites.</li>
<li>Buka folder <strong>Downloads</strong>. Nama file bisa berbeda, contoh nama proyek kamu. Ganti namanya jadi <code>index.html</code>.</li>
<li>Klik 2× file itu. Website harus terbuka di browser, sama seperti preview.</li>
</ol>`,
        key: 'Download lebih aman daripada copy-paste: kode pasti lengkap, tidak ada bagian yang terpotong.',
        warn: 'Pastikan nama file persis index.html (huruf kecil, tanpa spasi, tanpa .txt di belakang). Di Windows, aktifkan View → File name extensions untuk melihat akhiran file.',
        copy: [{ label: 'Nama file', text: 'index.html' }],
      },
      {
        title: 'Kuota habis? Pakai cadangan', short: 'Cadangan', tag: 'praktik', visual: 'aiBackup', learn: 1,
        body: `<p>Akun gratis punya batas pemakaian. Jika Gemini menolak atau lambat:</p>
<ul>
<li><a href="https://chatgpt.com" target="_blank" rel="noopener">ChatGPT</a> (free): upload gambar yang sama + prompt yang sama.</li>
<li><a href="https://claude.ai" target="_blank" rel="noopener">Claude</a> (free): upload gambar yang sama + prompt yang sama.</li>
</ul>
<p>ChatGPT dan Claude tidak punya tombol Export yang sama. Salin kode lengkap, lalu di GitHub pakai <strong>Add file → Create new file</strong>, beri nama <code>index.html</code>, tempel kode, dan commit.</p>`,
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'build', title: 'Build dengan Antigravity', color: '#ff6a3d', minutes: '40–75', level: 'Praktik inti',
    sub: 'Inti workshop: download starter kit, buka di Antigravity, dan biarkan agent membangun website dari desain dengan aturan AGENTS.md.',
    learn: ['Starter kit ter-download dan ter-extract', 'Paham fungsi AGENTS.md', 'Folder terbuka sebagai project', 'Website ter-build dari desain', 'Foto sendiri tampil', 'Revisi pertama berhasil'],
    steps: [
      {
        title: 'Download starter kit', short: 'Starter kit', tag: 'praktik', visual: 'starterKit', learn: 0,
        body: `<p><a class="dl-btn" href="assets/starter-kit-workshop.zip" download="starter-kit-workshop.zip">⬇ Download starter-kit-workshop.zip (5 MB)</a></p>
<p><a class="dl-btn" href="assets/images.zip" download="images.zip">⬇ Download images.zip (1,5 MB)</a></p>
<p>Isi <code>images.zip</code>: 10 gambar contoh yang sudah di-crop dan diberi nama sesuai aturan. Belum punya foto sendiri? Pakai ini dulu.</p>
<ol>
<li>Download kedua file zip di atas.</li>
<li>Extract: <strong>Mac</strong> klik 2× file zip. <strong>Windows</strong> klik kanan → <strong>Extract All</strong>.</li>
<li>Pindahkan folder <code>starter-kit-workshop</code> ke tempat yang mudah dicari, contoh <code>Documents</code>.</li>
<li>Extract <code>images.zip</code>, lalu salin semua isi folder <code>images</code> ke <code>starter-kit-workshop/assets/images/</code>.</li>
</ol>
<p>Isi folder: desain (<code>design/desain-home.png</code>), aturan untuk agent (<code>AGENTS.md</code>), dan struktur file website.</p>`,
        warn: 'Windows: jangan buka folder langsung dari dalam zip. Extract dulu, kalau tidak agent tidak bisa menulis file.',
      },
      {
        title: 'Kenalan dengan AGENTS.md', short: 'AGENTS.md', tag: 'teori', visual: 'agentsMd', learn: 1,
        body: `<p><code>AGENTS.md</code> adalah <strong>brief untuk AI agent</strong>, seperti design brief untuk desainer. Antigravity membacanya otomatis setiap kali kamu memberi perintah.</p>
<p>Isinya: siapa kamu, struktur folder, aturan kode, detail desain, nama file gambar, alur git, dan larangan.</p>
<p>Karena penjelasan panjang sudah ada di sana, prompt kamu cukup singkat: <code>build</code>, <code>preview</code>, <code>revisi: ...</code>, <code>push</code>.</p>`,
        key: 'Best practice: tulis aturan sekali di AGENTS.md, bukan mengulang penjelasan panjang di setiap prompt.',
      },
      {
        title: 'Buka sebagai project', short: 'Project', tag: 'praktik', visual: ['agProject', 'kit'], learn: 2,
        body: `<ol>
<li>Di Antigravity, buka <strong>Projects</strong> → <strong>Create New Project</strong> → <strong>New Project</strong>.</li>
<li>Pilih folder <code>starter-kit-workshop</code> itu sendiri (bukan folder di atasnya).</li>
<li>Klik <strong>Start first conversation</strong>.</li>
<li>Kirim prompt cek di bawah. Agent harus menyebut isi AGENTS.md dengan benar.</li>
</ol>`,
        warn: 'Antigravity hanya membaca AGENTS.md di folder project, tidak di subfolder. Jika agent tidak tahu AGENTS.md, berarti folder yang dipilih salah.',
        key: 'Atur keamanan: di Project settings → Security Preset, pilih mode yang meminta review sebelum agent menjalankan perintah terminal.',
        copy: [{ label: 'Prompt cek AGENTS.md', text: PROMPTS.agCek }],
      },
      {
        title: 'Build website', short: 'Build', tag: 'praktik', visual: 'agBuild', learn: 3,
        body: `<ol>
<li>Kirim prompt <code>build</code> di bawah.</li>
<li>Agent menulis rencana, lalu mengisi <code>index.html</code>, <code>css/style.css</code>, dan <code>js/main.js</code>. Tunggu ±3–5 menit.</li>
<li>Agent menampilkan perubahan file. Klik <strong>Accept all</strong> (atau setujui per file).</li>
<li>Agent membuka preview, atau klik 2× <code>index.html</code> di folder.</li>
</ol>`,
        key: 'Hasil pertama jarang sempurna. Itu normal. Kamu akan merevisinya di step berikut.',
        copy: [{ label: 'Prompt build', text: PROMPTS.agBuild }],
      },
      {
        title: 'Cek preview', short: 'Preview', tag: 'praktik', visual: 'agPreview', learn: 3,
        body: `<ul>
<li>Bandingkan dengan <code>design/desain-home.png</code>: urutan section, warna, font, jarak.</li>
<li>Perkecil jendela browser untuk cek tampilan mobile.</li>
<li>Foto masih placeholder? Normal. Ganti di step berikut.</li>
</ul>`,
        copy: [{ label: 'Prompt: buka preview', text: 'preview' }, { label: 'Prompt: cek tampilan mobile', text: 'cek mobile' }],
      },
      {
        title: 'Ganti foto', short: 'Foto', tag: 'praktik', visual: 'agPhotos', learn: 4,
        body: `<ol>
<li>Sudah salin isi <code>images.zip</code>? Website langsung memakai gambar contoh. Ganti satu per satu dengan foto kamu nanti.</li>
<li>Ganti nama foto kamu sesuai daftar di bawah (huruf kecil, akhiran <code>.jpg</code>).</li>
<li>Salin ke folder <code>assets/images/</code>.</li>
<li>Refresh browser. Foto kamu menggantikan placeholder.</li>
<li>Ragu namanya benar? Kirim <code>cek gambar</code> ke agent.</li>
</ol>`,
        key: 'Tidak perlu minta agent mengganti foto. Nama file tetap + fallback sudah diatur di AGENTS.md.',
        copy: [{ label: 'Nama file gambar', text: 'foto-profil.jpg   (Hero, kartu freelance, Let\'s Talk · tegak ±600×700)\nlayanan-1.jpg, layanan-2.jpg, layanan-3.jpg   (Services · ±800×600)\nkarya-1.jpg, karya-2.jpg   (Selected Works · ±900×700)\npricing.jpg   (Pricing · persegi ±800×800)\ntestimoni-1.jpg, testimoni-2.jpg, testimoni-3.jpg   (foto bulat · persegi ±200×200)' }, { label: 'Prompt: cek gambar', text: 'cek gambar' }],
      },
      {
        title: 'Revisi pertama', short: 'Revisi', tag: 'praktik', visual: 'promptBank', learn: 5,
        body: `<p>Ubah isi website jadi milik kamu. Awali prompt dengan <code>revisi:</code> supaya agent hanya mengubah yang diminta.</p>
<ol>
<li>Kirim prompt data diri di bawah (ganti isi <code>[kurung siku]</code>).</li>
<li>Cek di browser. Tidak suka? Kirim <code>undo</code>.</li>
<li>Prompt revisi lain ada di modul 07 → <em>Bank prompt</em>.</li>
</ol>`,
        copy: [{ label: 'Revisi: data diri', text: PROMPTS.agRevisiData }, { label: 'Kembalikan perubahan terakhir', text: 'undo' }],
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'live', title: 'Push & Go Live', color: '#3f9b5a', minutes: '75–95', level: 'Praktik',
    sub: 'Agent mengirim file ke GitHub, lalu GitHub Pages menayangkan website kamu.',
    learn: ['Pages aktif', 'Website terbuka di browser', 'Tes di HP', 'Tahu cara atasi masalah umum', 'Push pertama berhasil'],
    steps: [
      {
        title: 'Push pertama lewat agent', short: 'Push', tag: 'praktik', visual: 'agPush', learn: 4,
        body: `<ol>
<li>Kirim prompt di bawah. Ganti <code>USERNAME</code> dengan username GitHub kamu.</li>
<li>Agent menjelaskan dan menjalankan: <code>git init</code> → <code>git add</code> → <code>git commit</code> → <code>git remote add</code> → <code>git push</code>. Baca, lalu izinkan satu per satu.</li>
<li><strong>Windows:</strong> jendela login GitHub muncul. Klik <strong>Sign in with your browser</strong>, lalu <strong>Authorize</strong>.</li>
<li><strong>Mac:</strong> jika push gagal karena login, jalankan <code>gh auth login</code> di Terminal (modul 03), lalu minta agent push lagi.</li>
<li>Buka repo kamu di github.com. File <code>index.html</code>, <code>css</code>, <code>js</code>, dan <code>assets</code> sudah ada.</li>
</ol>`,
        warn: 'Jangan izinkan perintah yang berisi "force", "reset --hard", atau "rm -rf". AGENTS.md sudah melarangnya, tapi tetap cek.',
        copy: [{ label: 'Prompt push pertama', text: PROMPTS.agPushFirst }],
      },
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
<tr><td>Push ditolak: login gagal</td><td>Windows: ulangi push, login di jendela browser. Mac: <code>gh auth login</code> di Terminal, lalu push lagi.</td></tr>
<tr><td>Push ditolak: repo sudah berisi file</td><td>Minta agent: <em>push</em>. AGENTS.md menyuruh agent pull dulu, lalu push lagi.</td></tr>
<tr><td>Gambar tidak muncul</td><td>Kirim <em>cek gambar</em> ke agent. Nama file harus persis sama, huruf kecil.</td></tr>
<tr><td>Tampilan HP berantakan</td><td>Kirim <em>cek mobile</em> ke agent, lalu <em>push</em>.</td></tr>
<tr><td>Kuota agent habis</td><td>Pindah ke modul <em>Cadangan: Upload Manual</em>, atau pinjam laptop teman untuk lanjut.</td></tr>
</table>`,
        copy: [{ label: 'Prompt: cek gambar', text: 'cek gambar' }, { label: 'Prompt: cek mobile', text: 'cek mobile' }],
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'iterasi', title: 'Revisi & Iterasi', color: '#ff6a3d', minutes: '95–115', level: 'Praktik',
    sub: 'Ubah website kapan saja: prompt ke agent, preview, push.',
    learn: ['Paham siklus revisi', 'Push setiap perubahan', 'Paham riwayat commit', 'Mencoba variasi prompt revisi'],
    steps: [
      {
        title: 'Siklus revisi', short: 'Siklus', tag: 'teori', visual: 'iterateLoop', learn: 0,
        body: `<p>Setiap kali ingin mengubah website, ulangi siklus ini:</p>
<ol>
<li>Tulis <code>revisi: ...</code> ke agent (1 perubahan per prompt).</li>
<li>Cek hasil di browser (refresh tab <code>index.html</code>).</li>
<li>Suka? Kirim <code>push</code>. Tidak suka? Kirim <code>undo</code>.</li>
<li>Tunggu 1–2 menit, refresh website live.</li>
</ol>`,
        key: 'Kamu tidak perlu menyalin kode atau upload file manual lagi. Semua lewat agent di folder yang sama.',
      },
      {
        title: 'Cara cepat revisi', short: 'Tips', tag: 'teori', visual: 'promptBank', learn: 3,
        body: `<p>Aturan supaya revisi cepat dan AI tidak merusak hasil:</p>
<ol>
<li><strong>1 prompt = 1 perubahan.</strong> Jangan gabung 5 permintaan sekaligus.</li>
<li>Awali dengan <code>revisi:</code> supaya agent hanya mengubah yang diminta (aturan di AGENTS.md).</li>
<li>Ganti teks di dalam <code>[kurung siku]</code> sesuai keinginan, lalu kirim.</li>
<li>Hasil rusak? Kirim <code>undo</code>, lalu coba prompt yang lebih spesifik.</li>
<li>Sudah puas? Kirim <code>push</code>.</li>
</ol>
<p>3 step berikut berisi bank prompt. Coba sebanyak yang kamu mau.</p>`,
        key: 'Foto tidak diganti lewat prompt. Taruh file dengan nama yang sama di assets/images/, lalu push.',
      },
      {
        title: 'Bank prompt: teks & gaya', short: 'Teks & gaya', tag: 'praktik', visual: ['promptBank', 'teks'], learn: 3,
        body: `<p>Prompt untuk mengubah <strong>isi teks</strong> dan <strong>gaya visual</strong>. Pilih satu, ganti isi <code>[kurung siku]</code>, kirim ke agent.</p>`,
        copy: [...BANK.teks, ...BANK.gaya],
      },
      {
        title: 'Bank prompt: layout & gambar', short: 'Layout & gambar', tag: 'praktik', visual: ['promptBank', 'layout'], learn: 3,
        body: `<p>Prompt untuk mengubah <strong>susunan section</strong> dan <strong>slot gambar</strong> (tempat, bentuk, efek). Isi foto tetap dari file yang kamu upload.</p>`,
        copy: [...BANK.layout, ...BANK.gambar],
      },
      {
        title: 'Bank prompt: interaksi & cek akhir', short: 'Interaksi', tag: 'praktik', visual: ['promptBank', 'interaksi'], learn: 3,
        body: `<p>Prompt untuk menambah <strong>animasi dan interaksi</strong>, lalu <strong>merapikan</strong> sebelum website dibagikan.</p>`,
        copy: [...BANK.interaksi, ...BANK.cek],
      },
      {
        title: 'Riwayat commit', short: 'Riwayat', tag: 'teori', visual: 'ghHistory', learn: 2,
        body: `<p>Klik jumlah <strong>commits</strong> di halaman repo untuk melihat semua perubahan.</p>
<p>Salah ubah dan sudah ter-push? Minta agent: <em>"Kembalikan website ke versi commit sebelumnya dengan git revert, lalu push."</em></p>`,
        key: 'Ini alasan developer memakai GitHub: tidak ada perubahan yang hilang.',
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
  /* ---------------------------------------------------- */
  {
    id: 'desain', optional: true, title: 'Bonus: Pakai Desain Sendiri', color: '#f2c14e', minutes: 'opsional', level: 'Bonus',
    sub: 'Ganti desain contoh dengan desain Figma kamu sendiri. Tidak dihitung di progres.',
    learn: ['Desain 1 halaman, 4–5 section', 'Frame desktop (mobile opsional)', 'Export PNG 2x', 'Nama file aset rapi', 'Warna HEX dan font tercatat'],
    steps: [
      {
        title: 'Batasi: 1 halaman, 4–5 section', short: 'Struktur', tag: 'praktik', visual: 'sectionWire', learn: 0,
        body: `<p>Agar selesai dalam 2 jam, desain kamu hanya <strong>1 halaman</strong> dengan section ini:</p>
<ol><li>Hero</li><li>Tentang</li><li>Karya</li><li>Kontak</li></ol>
<p>Desain kamu lebih panjang? Pilih 4 section inti dulu. Section lain bisa kamu tambah di rumah.</p>`,
      },
      {
        title: 'Frame desktop (mobile opsional)', short: 'Frame', tag: 'praktik', visual: 'frames', learn: 1,
        body: `<ul>
<li><strong>Desktop</strong>: lebar 1440 px. Ini yang wajib.</li>
<li><strong>Mobile</strong>: lebar 390 px. Opsional, untuk kamu sendiri sebagai acuan.</li>
</ul>
<p>Yang kamu upload ke AI cukup gambar desktop. AI membuat versi mobile dari aturan responsif di prompt.</p>`,
        key: 'Cukup 1 gambar desktop. Prompt sudah meminta AI membuat versi tablet dan mobile sendiri.',
      },
      {
        title: 'Export frame jadi PNG', short: 'Export', tag: 'praktik', visual: 'figmaExport', learn: 2,
        body: `<ol>
<li>Klik nama frame (contoh: <strong>Desktop</strong>) di panel Layers.</li>
<li>Di panel kanan bawah, cari <strong>Export</strong>, klik <strong>+</strong>.</li>
<li>Pilih <strong>2x</strong> dan <strong>PNG</strong>.</li>
<li>Klik <strong>Export Desktop</strong>.</li>
</ol>
<p>Ganti nama file jadi <code>desain-desktop.png</code>.</p>`,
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
        body: `<p><strong>Opsi A (di workshop):</strong> pakai <code>design/desain-home.png</code> yang sudah ada di starter kit.</p>
<p><a class="dl-btn" href="assets/desain-home.png" download="desain-home.png">⬇ Download gambar desain Home (PNG, 5 MB)</a></p>
<p><strong>Opsi B (di rumah):</strong> pakai prompt di bawah untuk membuat konsep desain dengan AI, lalu rapikan di Figma.</p>`,
        copy: [{ label: 'Prompt: generate konsep desain', text: PROMPTS.generateDesain }],
      },
      {
        title: 'Bangun dari desain kamu', short: 'Build', tag: 'praktik', visual: 'agEditor', learn: 2,
        body: `<ol>
<li>Simpan PNG desain kamu ke folder <code>design/</code> di starter kit, contoh <code>design/desain-saya.png</code>.</li>
<li>Siapkan foto dengan nama file yang kamu mau di <code>assets/images/</code>.</li>
<li>Kirim prompt di bawah ke agent. Agent tetap memakai aturan AGENTS.md (struktur file, fallback gambar, responsif).</li>
</ol>`,
        copy: [{ label: 'Prompt build dari desain sendiri', text: PROMPTS.agBuildSendiri }],
      },
    ],
  },
  /* ---------------------------------------------------- */
  {
    id: 'upload', optional: true, title: 'Cadangan: Upload Manual', color: '#8c8478', minutes: 'jika push gagal', level: 'Cadangan',
    sub: 'Pakai hanya jika push lewat agent gagal. Upload file starter kit langsung di github.com.',
    learn: ['Repo username.github.io dibuat', 'index.html ter-upload', 'Foto ter-upload (opsional)'],
    steps: [
      {
        title: 'Klik uploading an existing file', short: 'Upload', tag: 'praktik', visual: 'ghAddFile', learn: 1,
        body: `<p>Repo kamu masih kosong. Klik link <strong>uploading an existing file</strong>.</p>
<p>(Jika repo sudah ada isinya: klik <strong>Add file</strong> → <strong>Upload files</strong>.)</p>`,
      },
      {
        title: 'Upload index.html', short: 'index.html', tag: 'praktik', visual: ['ghUpload', 'html'], learn: 1,
        body: `<ol>
<li>Buka folder <code>starter-kit-workshop</code>. Pilih <code>index.html</code>, folder <code>css</code>, <code>js</code>, dan <code>assets</code>, lalu seret semuanya ke kotak upload. Folder <code>design</code> tidak perlu.</li>
<li>Tunggu sampai nama file muncul di bawah kotak.</li>
<li>Lanjut ke Commit.</li>
</ol>`,
        warn: 'Nama file harus index.html. Nama lain (contoh portfolio.html) membuat GitHub Pages tidak menampilkan website di alamat utama.',
      },
      {
        title: 'Commit = simpan', short: 'Commit', tag: 'praktik', visual: 'ghCommit', learn: 1,
        body: `<p>Di bawah kotak upload ada bagian <strong>Commit changes</strong>. Pesan default (<em>Add files via upload</em>) sudah cukup. Klik tombol hijau <strong>Commit changes</strong>.</p>`,
        key: 'Commit = simpan + catat riwayat. Setiap commit adalah titik yang bisa kamu lihat lagi nanti, seperti version history di Figma.',
      },
      {
        title: 'Ganti foto: cukup upload', short: 'Foto', tag: 'praktik', visual: 'ghUpload', learn: 2,
        body: `<p>Website kamu sudah memakai nama file tetap. Selama file belum ada, yang tampil adalah foto placeholder. <strong>Tidak perlu minta AI mengganti foto.</strong></p>
<ol>
<li>Siapkan foto kamu (JPG). Ganti namanya sesuai daftar di bawah, huruf kecil semua.</li>
<li>Di repo, klik <strong>Add file</strong> → <strong>Upload files</strong>.</li>
<li>Seret semua foto ke kotak upload, lalu klik <strong>Commit changes</strong>.</li>
<li>Tunggu 1–2 menit, refresh website. Foto kamu menggantikan placeholder.</li>
</ol>
<p>Ingin cek dulu di laptop? Taruh foto di folder yang sama dengan <code>index.html</code>, lalu klik 2× <code>index.html</code>.</p>`,
        key: 'Foto yang kamu upload di chat Gemini tidak masuk ke website. Gemini hanya bisa melihatnya. Foto harus ada sebagai file di samping index.html.',
        warn: 'Foto-profil.JPG ≠ foto-profil.jpg. Nama harus persis sama, termasuk huruf kecil dan akhiran .jpg.',
        copy: [
          { label: 'Nama file: prompt master (Hire Alea)', text: 'foto-profil.jpg   (Hero, kartu freelance, Let\'s Talk · tegak, ±600×700)\nlayanan-1.jpg, layanan-2.jpg, layanan-3.jpg   (Services · ±800×600)\nkarya-1.jpg, karya-2.jpg   (Selected Works · ±900×700)\npricing.jpg   (Pricing · persegi ±800×800)\ntestimoni-1.jpg, testimoni-2.jpg, testimoni-3.jpg   (foto bulat · persegi ±200×200)' },
          { label: 'Nama file: prompt one-shot', text: 'foto-profil.jpg   (Hero · tegak ±600×750)\nkarya-1.jpg sampai karya-6.jpg   (±800×600)\ntestimoni-1.jpg, testimoni-2.jpg, testimoni-3.jpg   (persegi ±200×200)' },
          { label: 'Nama file: prompt desain sendiri', text: 'foto-profil.jpg\nkarya-1.jpg, karya-2.jpg, karya-3.jpg' },
        ],
      },
    ],
  },
];
