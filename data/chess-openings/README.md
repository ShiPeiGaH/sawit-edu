# Sumber katalog pembukaan catur

File `a.tsv` hingga `e.tsv` berasal dari [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings), cabang `master`, diambil pada 28 Oktober 2026. Dataset tersebut dirilis dengan dedikasi **CC0 / domain publik**. Nama dan notasi PGN adalah data sumber; penjelasan berbahasa Indonesia pada antarmuka SAWIT.EDU ditulis secara terpisah.

Jalankan `npm run import:openings` untuk mengonversi PGN menjadi urutan UCI dan menghasilkan `src/openings/a.json` hingga `e.json`. Skrip memvalidasi setiap langkah dengan aturan catur lokal. Hasil impor saat ini: **3.865 baris valid, 0 gagal**.

Katalog besar berisi nama dan satu urutan legal untuk tiap baris. Delapan panduan gambit pada `src/chessLearning.js` memiliki uraian khusus yang lebih mendalam. Katalog tidak menyatakan bahwa setiap nama pembukaan merupakan pilihan langkah terbaik.
