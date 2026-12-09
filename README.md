# SAWIT.EDU V2

Platform belajar teknik berbahasa Indonesia dengan identitas visual palem tropis. Proyek ini memperluas aplikasi React/Vite yang sudah ada, termasuk progres lokal dan laboratorium V1.

## Mulai

```bash
npm install
npm run dev
```

Buka alamat Vite yang tampil di terminal, biasanya `http://localhost:5173`. Perintah ini menjalankan Vite dan server Tutor pada port 4174.

## Build dan produksi lokal

```bash
npm run test
npm run build
npm run start
```

`npm run start` menyajikan hasil `dist/` dan endpoint Tutor pada `http://localhost:4174`. Aplikasi memakai rute hash, sehingga dapat dibuka ulang tanpa aturan rewrite server.

## Tutor AI opsional

Tanpa kunci API, SAWIT Tutor bekerja dalam **mode panduan lokal**: pencarian materi terkurasi dan kalkulasi numerik terbatas. Mode ini diberi label jelas dan tidak mengaku sebagai AI.

Untuk mengaktifkan respons model melalui server, atur variabel lingkungan pada proses server:

```bash
OPENAI_API_KEY=... npm run dev
```

Model dapat diganti dengan `OPENAI_MODEL`. Kunci tetap di server dan tidak dikirim ke browser. Server memakai OpenAI Responses API. Jawaban AI harus diperiksa kembali, terutama satuan, domain, dan asumsi. Pesan dan jawaban Tutor disimpan lokal di browser.

## Sistem yang tersedia

- **SAWIT Academy:** tiga jalur Kalkulus I, Kalkulus II, dan Fisika Teknik, 16 bab dengan konsep, rumus bersyarat, contoh, latihan, dan tautan lab.
- **SAWIT Formula:** ensiklopedia rumus dengan pencarian, filter, bookmark, contoh, dan syarat pemakaian.
- **SAWIT Tutor:** asisten lokal berbasis aturan untuk konsep, contoh bertahap, hitungan terbatas, dan pertanyaan lanjutan; AI server opsional bila dikonfigurasi. Mode jawaban selalu diberi label. AI server menerima beberapa giliran percakapan terakhir sebagai konteks.
- **SAWIT Lab:** grafik, fisika, kimia, logika komputer, serta eksperimen kalkulus lanjut.
- **Graph Studio:** parser ekspresi matematika aman, grafik fungsi, data CSV, regresi linear, penyimpanan, ekspor CSV/SVG.
- **SAWIT RUN:** permainan lari Canvas dengan gambar resolusi tinggi mengikuti layar, perpindahan jalur yang halus, efek peti pecah dan koin, kuis konsep acak dari 83 soal lintas lima bidang, skor, serta beberapa akhir permainan. Kecepatan objek meningkat seiring lama berlari; soal memiliki batas 12 detik. Pemain dapat memilih map awal Hutan Sawit, Hutan Membara, Dasar Laut, atau Luar Angkasa; map berganti setiap 20 detik lari. Musik loop dan efek suara dibuat secara orisinal dengan Web Audio API; keduanya dapat dimatikan. Musik mulai setelah tombol mulai ditekan, berhenti saat jeda atau soal, dan lanjut saat lari diteruskan.

Tampilan SAWIT RUN memakai lebar area belajar yang tersedia. Dialog soal dibuka di atas halaman, dapat digulir pada layar pendek, dan tombol **Lanjut berlari** tetap terlihat setelah menjawab atau waktu habis.
- **Ruang Belajar:** 35 pelajaran pada lima mata kuliah, dengan uraian konsep, contoh bertahap, penerapan, dan **10 latihan per pelajaran** (350 latihan). Semua latihan perlu dijawab benar sebelum pelajaran baru dapat ditandai selesai.
- **Bank Soal:** 433 soal pilihan ganda dan numerik, termasuk 350 soal per materi, dengan pembahasan, filter mata kuliah, materi/topik, dan tingkat. Pilih judul materi pada filter untuk berlatih dari sepuluh soal khusus materi tersebut. Sesi acak memakai hingga 12 soal latihan atau 15 soal tryout; SAWIT RUN tetap memakai 83 soal singkat awal.
- **Flashcard:** 30 kartu konsep yang dapat dibalik dan ditandai untuk ditinjau ulang.
- **Profil mahasiswa:** potret Makoto Yuki dari [situs resmi Persona 3 Reload](https://asia.sega.com/p3r/en/) pada kartu profil dan avatar navigasi, serta mini game ular makan apel di sampingnya. Ular bergerak otomatis; tombol arah atau panah keyboard dapat dipakai untuk bermain. Di bawahnya terdapat panel game dengan tab **Minesweeper**, **Tic-Tac-Toe**, **Sudoku**, dan **Catur**. Minesweeper mendukung bendera dan pembukaan aman; Sudoku membuat teka-teki unik dengan catatan. Tic-Tac-Toe dan catur memiliki dua mode: **Lawan Bot** (bot lokal tanpa jaringan) dan **Multiplayer Lokal** (dua orang bergiliran pada perangkat yang sama). Catur mendukung aturan gerak, skakmat, rokade, en passant, dan promosi. Bidak catur meluncur ke petak tujuan, tangkapan dan skak memiliki efek, serta tersedia level bot 400/800/1200/1600. Angka Elo tersebut adalah **label perkiraan kesulitan simulasi**, belum rating terkalibrasi. Papan tiap game tetap ada selama halaman profil terbuka; mengganti mode atau level bot memulai partai baru. Aset potret dimuat dari situs SEGA/ATLUS saat tersedia; bila gagal, avatar inisial ditampilkan.

Data belajar dan karya tersimpan di `localStorage`; tidak ada akun atau sinkronisasi. Game memakai perspektif 2D orisinal. Model volume putar adalah proyeksi 3D wireframe dalam Canvas. Contoh C tetap latihan membaca kode, tanpa eksekusi C di browser.

Gerak bidak dan penanda langkah sah pada catur mengambil inspirasi dari [panduan animasi papan](https://support.chess.com/en/articles/9090964-what-are-the-board-animations-on-chess-com) dan [penanda langkah sah](https://support.chess.com/en/articles/8708625-how-do-i-turn-on-off-the-legal-moves-dots-on-the-board) Chess.com. Tampilan, warna, dan kode catur SAWIT.EDU dibuat sendiri.

Panel catur kini memiliki buku **3.865 nama dan jalur pembukaan** dari [dataset Lichess Chess Openings](https://github.com/lichess-org/chess-openings) yang berlisensi CC0: 1.315 nama gambit, 1.851 nama pertahanan, dan 699 nama pembukaan/variasi lain. Cari berdasarkan nama, ECO, atau langkah PGN; filter jenis dan volume ECO; lalu putar urutan legal pada papan. **Delapan panduan mendalam**—Raja, Menteri, Evans, Denmark, Skotlandia, Budapest, Albin, dan Smith–Morra—tetap memiliki uraian ide, risiko, dan rujukan khusus. Entri katalog lain memiliki keterangan langkah ringkas yang dibuat dari perpindahan bidak; jangan menganggapnya setara dengan panduan mendalam. Nama pembukaan terdeteksi dari urutan awal partai yang cocok. Data sumber di `data/chess-openings/` dan hasilnya dapat dibuat ulang dengan `npm run import:openings`.

Setiap **35 pelajaran Ruang Belajar** dan **16 bab Academy** kini memiliki video pendamping **berbahasa Indonesia** yang dipilih sesuai topik di `src/learningVideos.js`. Semua kartu memiliki pemutar YouTube yang dibuka langsung di halaman setelah diklik. Tautan ke video asli tersedia untuk melihat kanal pembuat dan sebagai jalan alternatif jika pemilik video membatasi sematan. Rujukan teks akademik pada materi tetap ditampilkan terpisah.

Setelah partai selesai, atau melalui tombol **Akhiri & evaluasi**, aplikasi meninjau langkah pemain dengan label Book, Brilliant, Great Move, Best, Excellent, Good, Inaccuracy, Mistake, Miss, atau Blunder, alasan singkat, serta alternatif lokal. Ulasan memakai nilai materi/posisi, satu balasan lawan, dan lanjutan terbatas untuk pengorbanan; labelnya **perkiraan edukatif**, tidak setara dengan [klasifikasi resmi Game Review Chess.com](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc). Dalam mode bot, hanya langkah pemain putih ditampilkan di ulasan; mode dua pemain menampilkan keduanya.

Antarmuka menambahkan transisi halaman 2D dan arsiran dekoratif bergaya goresan manga dengan aksen hijau palem. Animasi menghormati pengaturan `prefers-reduced-motion`.

Beranda memakai potret resmi Pak Prabowo dari [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Prabowo_Subianto_2024_official_portrait.jpg) dalam bingkai bergerak, dipadukan dengan ilustrasi SVG 2D orisinal berupa sawit bergoyang, obor, api, asap, dan bara. Foto dimuat langsung dari Commons saat pengguna terhubung ke internet; karikatur SVG sebelumnya tetap tampil jika foto gagal dimuat. Adegan komposit bersifat fiksi dan bukan dokumentasi peristiwa nyata. Kredit foto tersedia di footer. Animasi berhenti saat pengguna memilih pengurangan gerak.

Rujukan kategori desain efek suara (koin, benturan, lompatan) adalah [jfxr](https://jfxr.frozenfractal.com/). Musik lari dirancang sebagai loop ritmis orisinal, dengan [contoh musik endless runner yang cerah dan energik](https://www.construct.net/en/game-assets/sounds/music/endless-runner-585) sebagai rujukan suasana. Implementasi memakai [MDN Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) dan mengikuti [panduan autoplay MDN](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay). Semua bunyi disintesis sendiri; tidak ada suara atau aset visual yang disalin dari game komersial.

## Batas cakupan

Bab kalkulus dan fisika mencakup topik yang diterima pada tingkat ringkasan terstruktur dengan contoh dan latihan per bab. Setiap subtopik belum menjadi pelajaran tersendiri. Materi V1 di lima bidang masih tersedia. Tabel periodik interaktif memuat 20 unsur pertama. Formula memakai MathML dan dapat ditingkatkan oleh MathJax ketika CDN tersedia.

Rujukan utama: [OpenStax Calculus Volume 1](https://openstax.org/details/books/calculus-volume-1), [OpenStax Calculus Volume 2](https://openstax.org/details/books/calculus-volume-2), [OpenStax University Physics](https://openstax.org/details/books/university-physics-volume-1), dan [NIST Periodic Table](https://www.nist.gov/pml/periodic-table-elements).
