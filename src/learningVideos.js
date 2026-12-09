// Video pendamping berbahasa Indonesia. ID mengarah ke video YouTube asli agar
// pemutar pada halaman dan tautan sumber membuka video yang sama.
const video=(title,youtubeId)=>({
  title,provider:'YouTube',language:'Indonesia',youtubeId,
  url:`https://www.youtube.com/watch?v=${youtubeId}`,
})

export const lessonVideos={
  'fungsi-kuadrat':[video('Menggambar grafik fungsi kuadrat','I4DsSSuVudA')],
  'vektor-dasar':[video('Panjang vektor pada bidang','9nAmtUnfgFQ')],
  'persamaan-linear':[video('Persamaan dan pertidaksamaan linear','4JBRIHYrGa0')],
  'trigonometri-sudut':[video('Ukuran sudut dan perbandingan trigonometri','TB9ec1IhVeo')],
  'eksponen-logaritma':[video('Hubungan eksponen dan logaritma','NGr1eUK-wsM')],
  'matriks-linear':[video('Matriks untuk menyelesaikan sistem persamaan linear','0H-6zcUkhDA')],
  'kompleks-dasar':[video('Pengantar bilangan kompleks','CQ8hKSscfKY')],
  'turunan-fungsi':[video('Laju perubahan rata-rata dan sesaat pada turunan','Igx0p4X3FcY')],
  'integral-tentu':[video('Luas daerah menggunakan integral dari dasar','cF8Gk6XEN74')],
  'limit-kontinuitas':[video('Definisi, notasi, dan contoh limit dasar','wD2jfUbBMIo'),video('Menguji kekontinuan fungsi','Q4bKVWoBv5U')],
  'aturan-rantai':[video('Aturan rantai dan turunan fungsi implisit','2dhXpG7lS78')],
  'optimasi-turunan':[video('Nilai maksimum dan minimum sebagai aplikasi turunan','elMIz0jp1ZA')],
  'substitusi-integral':[video('Integral dengan metode substitusi dasar','S5H-Lp88ZMY')],
  'deret-geometri':[video('Deret geometri tak hingga','5F9l6BifTnA')],
  'hukum-newton':[video('Hukum II Newton: gaya, massa, dan percepatan','CqZGK-PlctY')],
  'gerak-parabola':[video('Pengantar gerak parabola','JJS7Ba4L2_k')],
  'kinematika-satu-dimensi':[video('Kinematika gerak lurus satu dimensi','AQFXhlsWcNc')],
  'usaha-energi':[video('Usaha dan energi mekanik','V_f29d7ahok')],
  'momentum-tumbukan':[video('Tumbukan dan hukum kekekalan momentum','NYdKRZ1WbLM')],
  'fluida-hidrostatis':[video('Tekanan hidrostatis pada fluida statis','Z6PYU5WpP2E')],
  'rangkaian-dc':[video('Hukum Ohm dan Kirchhoff pada rangkaian DC','PQsL621Owaw')],
  'mol-stoikiometri':[video('Konsep mol dan stoikiometri','hT8yauRmwZA')],
  'molaritas':[video('Konsep mol dan molaritas','6BNrIGF0nNs')],
  'struktur-atom':[video('Struktur atom dan konfigurasi elektron','H_DJ2IWpDJE')],
  'ikatan-periodik':[video('Sistem periodik unsur','_QvBV3UREd8'),video('Ikatan ion, kovalen, dan logam','Vv1R9i2H96o')],
  'reaksi-stoikiometri':[video('Penyetaraan persamaan reaksi kimia','_Tc4_DotA_8')],
  'asam-basa':[video('Konsep larutan asam basa dan pH','Y6xBnfO3wyg')],
  'termokimia':[video('Termokimia: perhitungan entalpi reaksi','3U5jyhBKmHg')],
  'bilangan-biner':[video('Konversi biner ke desimal, oktal, dan heksadesimal','BIrgznasVmI')],
  'gerbang-logika':[video('Gerbang logika dan tabel kebenaran','NAcCtVbsLJI')],
  'arsitektur-cpu':[video('Siklus fetch, decode, execute pada CPU','Qi53-QI9ups')],
  'boolean-rangkaian':[video('Aljabar Boolean dan rangkaian logika','OJFGqAgOnOs')],
  'bahasa-c-dasar':[video('Tutorial dasar pemrograman bahasa C','UaHDAwe0e_s')],
  'sistem-operasi':[video('Proses booting komputer dari BIOS ke sistem operasi','mzjXX-VYvUU')],
  'jaringan-dasar':[video('Dasar jaringan komputer untuk pemula','zz-OEStfHCk'),video('Pengantar mikrokontroler Arduino','gJ-qd7U_Lw8')],
}

const chapterToLesson={
  'k1-limit':'limit-kontinuitas','k1-turunan':'turunan-fungsi','k1-aplikasi':'optimasi-turunan','k1-integral':'integral-tentu',
  'k2-deret':'deret-geometri','f-gerak':'kinematika-satu-dimensi','f-listrik':'rangkaian-dc',
}
const chapterOnly={
  'k1-fondasi':[video('Fungsi, komposisi, dan fungsi invers','jOrYdGYq7nY'),...lessonVideos['fungsi-kuadrat']],
  'k2-teknik':[...lessonVideos['substitusi-integral'],video('Metode integral parsial','TvoOlw9BYZE')],
  'k2-aplikasi':[video('Aplikasi integral: luas daerah','30wz9ZiLn0w'),video('Aplikasi integral: volume benda putar','GUGXn1TYUb4')],
  'k2-polar':[video('Koordinat dan grafik persamaan polar','0K_cobpQTck')],
  'k2-diferensial':[video('Pengantar persamaan diferensial','6KfAnKzud9s')],
  'f-gaya':[...lessonVideos['hukum-newton'],...lessonVideos['usaha-energi'],...lessonVideos['momentum-tumbukan']],
  'f-rotasi':[video('Dinamika rotasi dan kesetimbangan benda tegar','RHFxK7xH4b4')],
  'f-termal':[...lessonVideos['fluida-hidrostatis'],video('Konsep gelombang mekanik','ztJXWeC9-H8'),video('Hukum pertama termodinamika','KqAVFG39oH8')],
  'f-magnet-optik':[video('Induksi elektromagnetik: pengantar hukum Faraday','8EcAwLaiSu4'),video('Pembentukan bayangan pada lensa cembung','9509iF5rwdc')],
}
export const chapterVideos=Object.fromEntries([
  ...Object.entries(chapterToLesson).map(([chapter,lesson])=>[chapter,lessonVideos[lesson]]),
  ...Object.entries(chapterOnly),
])
