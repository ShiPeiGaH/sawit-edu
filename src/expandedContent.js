// Materi tambahan ditulis sebagai data agar katalog, ruang belajar, dan latihan tetap sinkron.
const L=(id,course,title,level,minutes,lead,concepts,formula,steps,mistake,practice,lab,source,assumptions,application)=>({id,course,title,level,minutes,lead,definition:concepts[0],concepts,formula,steps,mistake,practice,lab,source,assumptions,application})
const P=(question,answer,explanation,tolerance=1e-6)=>({question,answer,explanation,tolerance})
export const extraLessons=[
 L('persamaan-linear','matematika','Persamaan dan pertidaksamaan','Mudah',20,'Model teknik sering dimulai dari hubungan yang harus diselesaikan sambil menjaga domainnya.',[
  'Persamaan linear ax+b=0 dengan a≠0 memiliki satu penyelesaian, x=−b/a. Operasi yang sama pada kedua sisi menjaga kesetaraan, selama pembagian tidak dilakukan oleh nol.',
  'Pertidaksamaan menyatakan himpunan nilai. Ketika kedua sisi dikali atau dibagi bilangan negatif, arah tanda < atau > harus dibalik.',
  'Hasil akhirnya sebaiknya ditulis sebagai interval. Tanda kurung berarti ujung tidak termasuk; tanda siku berarti ujung termasuk.'
 ],'ax+b=0 ⇒ x=−b/a;  −2x<6 ⇒ x>−3',[
  'Selesaikan 3(2x−1)≤9. Sebarkan: 6x−3≤9.',
  'Tambahkan 3 pada kedua sisi: 6x≤12. Bagi dengan 6 positif: x≤2.',
  'Himpunan solusi adalah (−∞,2]. Periksa x=2: kedua sisi bernilai 9.'
 ],'Saat membagi pertidaksamaan dengan bilangan negatif, balik arah tandanya.',[P('Selesaikan 5x−7=18. Berapa x?',5,'5x=25, jadi x=5.'),P('Batas kanan solusi 2x+1≤9 adalah x=...',4,'2x≤8, maka x≤4.')],'grafik','math','a≠0 pada rumus persamaan linear; semua operasi pembagian harus memakai penyebut tak nol.','Menentukan batas kapasitas, biaya, atau toleransi desain.'),
 L('trigonometri-sudut','matematika','Trigonometri dan sudut','Mudah',22,'Sinus dan cosinus menghubungkan sudut dengan komponen vektor, gelombang, dan rotasi.',[
  'Pada segitiga siku-siku, sin θ = sisi depan/hipotenusa, cos θ = sisi samping/hipotenusa, dan tan θ = sin θ/cos θ saat cos θ≠0.',
  'Pada lingkaran satuan, titik pada sudut θ memiliki koordinat (cos θ,sin θ). Definisi ini berlaku juga untuk sudut di luar segitiga siku-siku.',
  'Radian adalah satuan sudut alami kalkulus: 180°=π rad. Pastikan mode kalkulator sesuai satuan sudut pada soal.'
 ],'sin²θ+cos²θ=1;  tan θ=sin θ/cos θ',[
  'Vektor panjang 10 membentuk sudut 30° terhadap sumbu x positif.',
  'Komponen mendatarnya 10cos30°=5√3≈8,66.',
  'Komponen vertikalnya 10sin30°=5. Kuadrat kedua komponen berjumlah 100.'
 ],'Jangan memasukkan derajat ke fungsi yang mengharapkan radian tanpa konversi.',[P('Berapa sin 30°?',0.5,'Pada lingkaran satuan, sin 30°=1/2.'),P('Sudut 180° setara berapa radian? Gunakan π≈3,14159.',3.14159,'180°=π rad.',.00001)],'grafik','math','Identitas berlaku untuk sudut real; tan θ hanya terdefinisi ketika cos θ≠0.','Menguraikan gaya dan perpindahan menjadi komponen.'),
 L('eksponen-logaritma','matematika','Eksponen dan logaritma','Sedang',23,'Pertumbuhan berulang dan skala logaritmik muncul pada sinyal, peluruhan, serta pengukuran.',[
  'Untuk basis a>0 dan a≠1, logₐx adalah bilangan y sehingga aʸ=x. Domain logaritma adalah x>0.',
  'Aturan aᵐaⁿ=aᵐ⁺ⁿ dan logₐ(xy)=logₐx+logₐy berlaku sesuai domain. Logaritma tidak mendistribusi terhadap penjumlahan.',
  'Fungsi eˣ dan ln x saling invers. Persamaan eksponensial dapat diselesaikan dengan mengambil logaritma pada kedua sisi positif.'
 ],'aʸ=x ⇔ logₐx=y;  ln(eˣ)=x',[
  'Selesaikan 2ˣ=16. Karena 16=2⁴, maka x=4.',
  'Untuk 3e²ᵗ=12, bagi dengan 3: e²ᵗ=4.',
  'Ambil ln: 2t=ln4, sehingga t=(ln4)/2≈0,693.'
 ],'log(x+y) umumnya tidak sama dengan log x + log y.',[P('Berapa log₂32?',5,'2⁵=32.'),P('Jika eˣ=1, berapa x?',0,'ln 1=0, sehingga x=0.')],'grafik','math','Basis logaritma positif dan bukan 1; argumen logaritma positif.','Menganalisis peluruhan eksponensial dan rentang dinamis sinyal.'),
 L('matriks-linear','matematika','Matriks dan sistem linear','Sedang',25,'Matriks merangkum banyak persamaan sekaligus dan memudahkan perhitungan transformasi.',[
  'Matriks A berukuran m×n memiliki m baris dan n kolom. Perkalian AB hanya terdefinisi jika banyak kolom A sama dengan banyak baris B.',
  'Sistem linear dapat ditulis Ax=b. Untuk matriks 2×2, determinan ad−bc menentukan apakah invers ada; invers hanya ada bila determinan tidak nol.',
  'Eliminasi baris mengubah sistem menjadi bentuk yang lebih mudah, asalkan operasi baris diterapkan ke ruas kanan juga.'
 ],'det[[a,b],[c,d]]=ad−bc;  Ax=b',[
  'Selesaikan x+y=5 dan 2x−y=1.',
  'Jumlahkan kedua persamaan: 3x=6, jadi x=2.',
  'Substitusikan ke x+y=5: y=3. Periksa 2(2)−3=1.'
 ],'Jangan menukar perkalian AB dengan BA; keduanya bisa berbeda atau salah satunya tak terdefinisi.',[P('Determinan [[2,1],[3,4]] adalah...',5,'2·4−1·3=5.'),P('Jika x+y=5 dan 2x−y=1, berapa y?',3,'x=2, sehingga y=3.')],'grafik','math','Untuk invers matriks persegi, determinan harus tidak nol.','Menyelesaikan sistem jaringan listrik dan transformasi koordinat.'),
 L('kompleks-dasar','matematika','Bilangan kompleks','Sedang',22,'Bilangan kompleks membantu memodelkan osilasi dan rangkaian arus bolak-balik.',[
  'Bilangan kompleks z=a+bi mempunyai bagian real a dan imajiner b, dengan i²=−1.',
  'Konjugat z̄=a−bi dan modulus |z|=√(a²+b²). Perkalian z·z̄=|z|² memudahkan pembagian kompleks.',
  'Bidang kompleks menempatkan a pada sumbu horizontal dan b pada sumbu vertikal. Sudut atau argumen menyatakan arah terhadap sumbu real.'
 ],'i²=−1; |a+bi|=√(a²+b²)',[
  'Kalikan (2+i)(1−3i). Sebarkan menjadi 2−6i+i−3i².',
  'Karena i²=−1, hasilnya 2−5i+3=5−5i.',
  'Modulus 3+4i adalah √(3²+4²)=5.'
 ],'i bukan variabel real; selalu ganti i² dengan −1 saat menyederhanakan.',[P('Berapa modulus 5+12i?',13,'√(25+144)=13.'),P('Bagian real dari (2+i)(1−3i) adalah...',5,'Hasil kali adalah 5−5i.')],'grafik','math','a dan b real; argumen memerlukan perhatian pada kuadran.','Representasi fasor pada analisis rangkaian AC.'),
 L('limit-kontinuitas','kalkulus','Limit dan kontinuitas','Sedang',27,'Limit membaca perilaku fungsi dekat titik, termasuk ketika fungsi tidak didefinisikan tepat di titik tersebut.',[
  'Limit dua sisi ada jika limit kiri dan kanan ada dan sama. Nilai f(a) dapat berbeda dari limit, atau bahkan tidak terdefinisi.',
  'Bentuk 0/0 adalah bentuk tak tentu. Faktorisasi, rasionalisasi, atau identitas trigonometri diperlukan sebelum substitusi.',
  'f kontinu di a jika f(a) terdefinisi, limit saat x→a ada, dan nilainya sama dengan f(a).'
 ],'limₓ→ₐ f(x)=L;  limₓ→₀ sin x/x=1',[
  'Cari limₓ→₃ (x²−9)/(x−3). Substitusi memberi 0/0.',
  'Faktorkan pembilang: (x−3)(x+3). Untuk x≠3, sederhanakan menjadi x+3.',
  'Saat x mendekati 3, limitnya 6. Fungsi asal tetap memiliki lubang di x=3.'
 ],'Jangan menganggap 0/0 sebagai nilai limit; bentuk itu meminta penyederhanaan atau analisis lanjut.',[P('Berapa limₓ→₃ (x²−9)/(x−3)?',6,'Setelah faktor x−3 dicoret pada x≠3, x+3→6.'),P('limₓ→₀ sin x/x dalam radian adalah...',1,'Limit dasar trigonometri ini bernilai 1.')],'limit','calculus','Limit trigonometri dasar memakai radian; penyederhanaan hanya sah di titik sekitar, bukan pada penyebut nol.','Memeriksa kelancaran model respons sistem dekat titik operasi.'),
 L('aturan-rantai','kalkulus','Aturan rantai dan turunan implisit','Sedang',28,'Fungsi majemuk perlu diturunkan dari lapisan luar ke dalam; hubungan x dan y kadang harus diturunkan bersama.',[
  'Jika y=f(g(x)), aturan rantai memberi y′=f′(g(x))g′(x). Turunan fungsi dalam tidak boleh diabaikan.',
  'Untuk persamaan yang menyatakan y secara implisit, perlakukan y sebagai fungsi x. Turunan y² terhadap x menjadi 2y·dy/dx.',
  'Syarat diferensiabilitas berlaku pada fungsi dalam dan luar di titik yang relevan. Pada titik dengan penyebut hasil akhir nol, kemiringan mungkin tak terdefinisi.'
 ],'d[f(g(x))]/dx=f′(g(x))g′(x)',[
  'Turunkan y=(3x²+1)⁴. Ambil u=3x²+1.',
  'Turunan luar u⁴ adalah 4u³; turunan dalam u′=6x.',
  'Jadi y′=24x(3x²+1)³. Untuk x²+y²=25, turunan implisit memberi 2x+2yy′=0, sehingga y′=−x/y untuk y≠0.'
 ],'Turunan (g(x))⁴ bukan sekadar 4g(x)³; kalikan juga g′(x).',[P('Jika y=(x²+1)³, berapa y′ pada x=1?',24,'y′=6x(x²+1)²; pada x=1 nilainya 24.'),P('Pada lingkaran x²+y²=25 di titik (3,4), berapa dy/dx?',-.75,'dy/dx=−x/y=−3/4=−0,75.')],'sekan','calculus','Fungsi terkait harus dapat diturunkan; rumus y′=−x/y mensyaratkan y≠0.','Mencari sensitivitas keluaran rangkaian terhadap parameter tersembunyi.'),
 L('optimasi-turunan','kalkulus','Optimasi dengan turunan','Sedang',29,'Turunan mengubah persoalan desain menjadi pencarian nilai terbaik dalam batas yang sah.',[
  'Tentukan fungsi tujuan dan domain fisiknya. Titik kritis muncul ketika turunan nol atau tidak ada di bagian dalam domain.',
  'Maksimum atau minimum global pada interval tertutup perlu dibandingkan dengan nilai di ujung interval. Uji turunan kedua membantu mengklasifikasikan titik stasioner.',
  'Pendekatan linear f(a+Δx)≈f(a)+f′(a)Δx berguna untuk perubahan kecil; akurasinya menurun saat Δx membesar.'
 ],'f′(x*)=0;  f″(x*)>0 ⇒ minimum lokal',[
  'Persegi panjang berkeliling 24 m memiliki lebar x dan panjang 12−x, dengan 0<x<12.',
  'Luas A=x(12−x)=12x−x², sehingga A′=12−2x=0 saat x=6.',
  'A″=−2<0, jadi luas maksimum 36 m² pada bentuk 6 m × 6 m.'
 ],'Titik kritis saja belum cukup; periksa domain dan ujung interval.',[P('Untuk A(x)=12x−x², pada x berapa luas maksimum?',6,'A′=12−2x=0, maka x=6.'),P('Nilai maksimum A(x)=12x−x² adalah...',36,'A(6)=72−36=36.')],'optimasi','calculus','Uji turunan kedua ini berlaku saat turunan kedua ada dan titik stasioner berada dalam domain.','Mengoptimalkan luas penampang dengan batas bahan.'),
 L('substitusi-integral','kalkulus','Substitusi pada integral','Sedang',28,'Substitusi membalik aturan rantai sehingga bentuk majemuk menjadi integral yang lebih sederhana.',[
  'Jika u=g(x), maka du=g′(x)dx. Kenali faktor turunan fungsi dalam sebelum melakukan substitusi.',
  'Pada integral tentu, ubah batas x=a dan x=b menjadi u=g(a) dan u=g(b), atau kembali ke x sebelum memasukkan batas.',
  'Anti turunan harus diperiksa dengan menurunkannya. Untuk integral tak tentu, sertakan konstanta C.'
 ],'∫f(g(x))g′(x)dx=∫f(u)du',[
  'Hitung ∫2x(x²+1)³dx. Pilih u=x²+1, sehingga du=2x dx.',
  'Integral menjadi ∫u³du=u⁴/4+C.',
  'Kembalikan u: (x²+1)⁴/4+C. Turunannya memang 2x(x²+1)³.'
 ],'Jangan mengubah integran menjadi u tetapi meninggalkan batas integral dalam x.',[P('Berapa ∫₀¹ 2x dx?',1,'Anti turunannya x²; nilai 1²−0²=1.'),P('Untuk u=x²+1, berapa du/dx pada x=2?',4,'du/dx=2x=4.')],'integral','calculus','Substitusi memerlukan fungsi yang dapat diturunkan pada interval terkait.','Menghitung akumulasi energi ketika gaya bergantung pada kuadrat posisi.'),
 L('deret-geometri','kalkulus','Barisan, deret, dan pendekatan','Sulit',30,'Jumlah tak hingga tidak selalu tak hingga; perilaku suku menentukan apakah deret mendekati nilai berhingga.',[
  'Deret Σaₙ konvergen jika jumlah parsialnya mendekati bilangan berhingga. Syarat aₙ→0 perlu, tetapi tidak cukup.',
  'Deret geometri Σₙ₌₀∞ arⁿ berjumlah a/(1−r) hanya jika |r|<1. Jika |r|≥1 dan a≠0, deret tidak konvergen.',
  'Deret Taylor mendekati fungsi di sekitar titik pusat menggunakan turunan. Jumlah suku lebih banyak biasanya meningkatkan ketelitian di daerah konvergensi.'
 ],'Σₙ₌₀∞ arⁿ=a/(1−r), |r|<1',[
  'Hitung 4+2+1+½+…; ini deret geometri dengan a=4 dan r=½.',
  'Karena |r|<1, gunakan S=4/(1−½)=8.',
  'Jumlah tiga suku pertama adalah 7; sisa sesudah tiga suku adalah 1.'
 ],'Jangan memakai rumus a/(1−r) jika |r|≥1.',[P('Jumlah 3+1,5+0,75+… adalah...',6,'a=3, r=0,5, jadi S=3/(1−0,5)=6.'),P('Jika r=1, apakah deret geometri dengan a=2 konvergen? Jawab 1 untuk ya, 0 untuk tidak.',0,'Suku selalu 2, sehingga jumlah parsial terus bertambah.')],'taylor','calculus','Rumus jumlah memerlukan |r|<1 dan suku awal a berhingga.','Menganalisis galat pendekatan numerik berulang.'),
 L('kinematika-satu-dimensi','fisika','Kinematika gerak lurus','Mudah',22,'Posisi, perpindahan, kecepatan, dan percepatan menjawab pertanyaan yang berbeda tentang gerak.',[
  'Perpindahan Δx=x_akhir−x_awal memperhitungkan arah; jarak tempuh menjumlahkan panjang lintasan. Kecepatan rata-rata adalah Δx/Δt.',
  'Untuk percepatan konstan, v=v₀+at dan Δx=v₀t+½at². Persamaan ini tidak otomatis berlaku jika percepatan berubah terhadap waktu.',
  'Grafik posisi-waktu memiliki kemiringan kecepatan. Luas bertanda di bawah grafik kecepatan-waktu memberi perpindahan.'
 ],'v=v₀+at;  Δx=v₀t+½at²',[
  'Mobil bergerak dengan v₀=4 m/s dan percepatan tetap 2 m/s² selama 3 s.',
  'Kecepatan akhir v=4+2(3)=10 m/s.',
  'Perpindahan Δx=4(3)+½(2)(3²)=12+9=21 m.'
 ],'Jangan menyamakan perpindahan dengan jarak jika arah gerak berubah.',[P('Dari diam dengan a=3 m/s² selama 4 s, berapa kecepatan akhir (m/s)?',12,'v=0+3·4=12 m/s.'),P('Dengan v₀=4 m/s, a=2 m/s², t=3 s, berapa perpindahan (m)?',21,'Δx=4·3+½·2·9=21 m.')],'jatuh','physics','Percepatan dianggap konstan dan gerak berada pada satu sumbu.','Membaca data posisi kendaraan uji.'),
 L('usaha-energi','fisika','Usaha dan energi mekanik','Sedang',24,'Pendekatan energi sering lebih singkat daripada menguraikan gaya sepanjang seluruh lintasan.',[
  'Usaha oleh gaya konstan adalah W=F·s=Fs cosθ. Satuan usaha dan energi adalah joule, J=N·m.',
  'Energi kinetik Eₖ=½mv² dan energi potensial gravitasi dekat permukaan Eₚ=mgh. Pilihan h=0 adalah acuan, bukan sifat mutlak benda.',
  'Jika hanya gaya konservatif bekerja, Eₖ+Eₚ tetap. Gesekan mengubah energi mekanik menjadi bentuk lain; energi total tetap terjaga.'
 ],'Eₖ=½mv²; Eₚ=mgh; W_net=ΔEₖ',[
  'Benda 2 kg bergerak 3 m/s. Energi kinetiknya ½(2)(3²)=9 J.',
  'Jika kecepatannya menjadi 5 m/s, energi kinetik akhir 25 J.',
  'Usaha resultan yang dibutuhkan adalah 25−9=16 J.'
 ],'Kelajuan dikuadratkan; menggandakan kelajuan membuat energi kinetik empat kali lebih besar.',[P('Energi kinetik benda 4 kg pada 3 m/s adalah berapa J?',18,'½·4·3²=18 J.'),P('Usaha resultan dari Eₖ awal 9 J ke 25 J adalah berapa J?',16,'W_net=ΔEₖ=25−9=16 J.')],'energi','physics','Rumus mgh memakai g hampir konstan dekat permukaan Bumi; konservasi energi mekanik mensyaratkan kerja nonkonservatif nol.','Menghitung kebutuhan pengereman atau pengangkatan.'),
 L('momentum-tumbukan','fisika','Momentum dan tumbukan','Sedang',26,'Momentum melacak gerak sistem saat gaya luar dapat diabaikan selama tumbukan singkat.',[
  'Momentum p=mv adalah vektor. Impuls J=∫Fdt sama dengan perubahan momentum; pada gaya konstan J=FΔt.',
  'Momentum total sistem terisolasi kekal. Pada tumbukan tidak lenting sempurna, benda menyatu dan energi kinetik umumnya berkurang.',
  'Arah harus diberi tanda. Dua benda yang bergerak berlawanan memiliki momentum bertanda berlawanan dalam satu dimensi.'
 ],'p=mv;  p_awal,total=p_akhir,total',[
  'Benda 2 kg bergerak 3 m/s menumbuk benda 1 kg yang diam; keduanya menempel.',
  'Momentum awal 2·3+1·0=6 kg·m/s.',
  'Massa gabungan 3 kg, jadi kecepatan akhir 6/3=2 m/s. Energi kinetik turun dari 9 J ke 6 J.'
 ],'Momentum kekal pada sistem terisolasi, tetapi energi kinetik tidak selalu kekal.',[P('Benda 2 kg pada 3 m/s menempel pada benda 1 kg diam. Berapa kecepatan akhir (m/s)?',2,'(2·3+1·0)/(2+1)=2 m/s.'),P('Momentum benda 4 kg pada 2 m/s adalah berapa kg·m/s?',8,'p=mv=4·2=8.')],'energi','physics','Gaya luar selama tumbukan diabaikan; arah positif harus dinyatakan.','Menganalisis keselamatan tumbukan dan impuls.'),
 L('fluida-hidrostatis','fisika','Fluida dan tekanan hidrostatis','Sedang',24,'Tekanan fluida diam bertambah dengan kedalaman dan memengaruhi rancangan tangki.',[
  'Tekanan p=F/A memiliki satuan pascal (Pa=N/m²). Pada kedalaman h dalam fluida berdensitas konstan, kenaikan tekanan Δp=ρgh.',
  'Tekanan mutlak di kedalaman h adalah p_permukaan+ρgh. Rumus ρgh sendiri adalah tekanan ukur relatif terhadap permukaan.',
  'Gaya apung pada benda sama dengan berat fluida yang dipindahkan; volume yang dipindahkan menentukan besar gaya.'
 ],'Δp=ρgh;  F_apung=ρgV_terdesak',[
  'Air dengan ρ=1000 kg/m³ mengisi tangki. Ambil g=10 m/s².',
  'Pada h=2 m, kenaikan tekanan Δp=1000·10·2=20.000 Pa.',
  'Nilai itu sama dengan 20 kPa di atas tekanan permukaan.'
 ],'Jangan mencampur tekanan tambahan ρgh dengan tekanan mutlak.',[P('Untuk ρ=1000 kg/m³, g=10 m/s², h=3 m, berapa Δp dalam kPa?',30,'Δp=30.000 Pa=30 kPa.'),P('Berapa pascal dalam 1 kPa?',1000,'Awalan kilo berarti 1000.')],'fluida','physics','Fluida diam, densitas konstan, dan g hampir konstan.','Menentukan tekanan pada dasar reservoir.'),
 L('rangkaian-dc','fisika','Hukum Ohm dan rangkaian DC','Sedang',27,'Hubungan arus, tegangan, dan hambatan menentukan perilaku rangkaian sederhana.',[
  'Untuk resistor ohmik pada suhu tetap, V=IR. Tegangan diukur dalam volt, arus ampere, hambatan ohm.',
  'Resistor seri dilalui arus yang sama dan R_total=ΣR. Resistor paralel memiliki tegangan sama dan 1/R_total=Σ1/R.',
  'Daya listrik pada resistor P=VI=I²R=V²/R. Pilih bentuk yang sesuai dengan besaran yang diketahui.'
 ],'V=IR;  P=VI;  R_seri=R₁+R₂',[
  'Resistor 4 Ω dan 6 Ω disusun seri pada sumber ideal 20 V.',
  'Hambatan total 10 Ω, sehingga arus I=20/10=2 A.',
  'Tegangan pada resistor 4 Ω adalah 2·4=8 V; pada 6 Ω adalah 12 V. Jumlahnya 20 V.'
 ],'Pada rangkaian seri arus sama, sedangkan tegangan terbagi; jangan menukar dengan rangkaian paralel.',[P('Resistor seri 4 Ω dan 6 Ω pada 20 V dialiri arus berapa A?',2,'R_total=10 Ω; I=20/10=2 A.'),P('Daya resistor pada V=12 V dan I=2 A berapa W?',24,'P=VI=12·2=24 W.')],'ohm','physics','Resistor dianggap ohmik, sumber ideal, dan keadaan tunak DC.','Merancang batas daya komponen elektronik.'),
 L('struktur-atom','kimia','Struktur atom dan konfigurasi elektron','Mudah',23,'Jumlah proton menentukan unsur; elektron menentukan banyak sifat kimianya.',[
  'Nomor atom Z adalah banyak proton. Pada atom netral, banyak elektron sama dengan Z. Nomor massa A=proton+neutron untuk satu isotop tertentu.',
  'Elektron menempati orbital menurut tingkat energi, prinsip Pauli, dan aturan Hund. Kulit valensi berpengaruh pada kecenderungan ikatan.',
  'Isotop memiliki Z sama tetapi neutron berbeda. Ion terbentuk ketika atom kehilangan atau menerima elektron; inti tidak berubah pada ionisasi kimia.'
 ],'Z=p;  A=p+n;  atom netral: e=p',[
  'Atom natrium-23 memiliki Z=11 dan A=23.',
  'Jumlah proton 11, neutron 23−11=12, dan elektron atom netral 11.',
  'Ion Na⁺ memiliki 10 elektron karena kehilangan satu elektron; protonnya tetap 11.'
 ],'Nomor massa isotop adalah bilangan bulat, berbeda dari massa atom relatif rata-rata pada tabel periodik.',[P('Natrium-23 dengan Z=11 memiliki berapa neutron?',12,'A−Z=23−11=12.'),P('Ion Na⁺ memiliki berapa elektron?',10,'Atom Na netral punya 11 elektron; Na⁺ kehilangan satu.')],'molar','chemistry','Notasi A mengacu pada isotop tertentu; konfigurasi dasar memakai keadaan atom berenergi terendah.','Memilih unsur semikonduktor dan memahami dopan.'),
 L('ikatan-periodik','kimia','Sistem periodik dan ikatan kimia','Sedang',25,'Letak unsur dalam tabel periodik membantu memperkirakan elektron valensi dan jenis ikatan.',[
  'Unsur dalam golongan yang sama sering memiliki pola elektron valensi serupa. Jari-jari atom dan energi ionisasi memperlihatkan tren umum, dengan pengecualian.',
  'Ikatan ion melibatkan tarik-menarik ion bermuatan berlawanan setelah perpindahan elektron dalam model sederhana. Ikatan kovalen berbagi pasangan elektron.',
  'Struktur Lewis menghitung elektron valensi, membentuk ikatan, lalu memeriksa muatan formal. Aturan oktet berguna tetapi tidak universal.'
 ],'muatan formal = e_valensi − e_bebas − ½e_ikatan',[
  'Untuk H₂O, oksigen menyumbang 6 elektron valensi dan dua H menyumbang 2, total 8.',
  'Dua ikatan O−H memakai 4 elektron. Empat elektron sisa menjadi dua pasangan bebas pada O.',
  'Struktur ini memiliki dua ikatan kovalen O−H dan dua pasangan elektron bebas pada O.'
 ],'Jangan menganggap semua senyawa memenuhi oktet; H hanya memerlukan duet.',[P('Berapa elektron valensi total pada H₂O?',8,'O menyumbang 6 dan dua H menyumbang 2.'),P('Berapa pasangan elektron bebas pada O dalam H₂O?',2,'Empat elektron bukan ikatan membentuk dua pasangan.')],'molar','chemistry','Model Lewis menjelaskan susunan elektron valensi; bentuk molekul memerlukan analisis geometri tambahan.','Memahami polaritas bahan dan pemilihan pelarut.'),
 L('reaksi-stoikiometri','kimia','Penyetaraan reaksi dan stoikiometri','Sedang',27,'Koefisien reaksi menghubungkan jumlah mol, bukan massa langsung.',[
  'Persamaan reaksi setara menjaga jumlah atom tiap unsur. Ubah koefisien, jangan indeks dalam rumus senyawa.',
  'Perbandingan koefisien memberi rasio mol. Konversi massa ke mol dilakukan dengan n=m/M sebelum memakai rasio reaksi.',
  'Pereaksi pembatas habis lebih dulu menurut koefisien; hasil teoritis ditentukan olehnya, bukan oleh pereaksi yang massanya lebih kecil.'
 ],'2H₂ + O₂ → 2H₂O;  n=m/M',[
  'Jika tersedia 4 mol H₂ dan 1 mol O₂, reaksi memerlukan rasio H₂:O₂=2:1.',
  'Satu mol O₂ hanya bereaksi dengan 2 mol H₂. O₂ adalah pereaksi pembatas.',
  'Produk yang terbentuk secara teoritis 2 mol H₂O; 2 mol H₂ tersisa.'
 ],'Jangan membandingkan massa pereaksi tanpa mengubahnya menjadi mol terlebih dahulu.',[P('Reaksi 2H₂+O₂→2H₂O. Dari 1 mol O₂ dengan H₂ berlebih, terbentuk berapa mol H₂O?',2,'Rasio O₂:H₂O adalah 1:2.'),P('Dari 4 mol H₂ dan 1 mol O₂, berapa mol H₂ tersisa?',2,'Satu mol O₂ menghabiskan 2 mol H₂.')],'molar','chemistry','Perhitungan mengasumsikan reaksi berjalan tuntas sesuai persamaan dan hasil teoritis tanpa kehilangan.','Menghitung kebutuhan bahan baku reaktor.'),
 L('asam-basa','kimia','Asam, basa, dan pH','Sedang',26,'pH menyatakan keasaman pada skala logaritmik dan memerlukan perhatian pada konsentrasi serta suhu.',[
  'Dalam air, pH=−log₁₀[H₃O⁺] dengan konsentrasi dalam mol/L sebagai pendekatan aktivitas pada larutan encer.',
  'Pada 25 °C dalam air, pH+pOH≈14. Nilai ini berubah dengan suhu karena tetapan ionisasi air berubah.',
  'Asam kuat terionisasi hampir sempurna pada larutan encer; asam lemah memerlukan kesetimbangan dan tidak bisa langsung disamakan dengan konsentrasi H₃O⁺.'
 ],'pH≈−log₁₀[H₃O⁺];  pH+pOH≈14 pada 25 °C',[
  'Larutan asam kuat encer mempunyai [H₃O⁺]=10⁻³ mol/L.',
  'pH≈−log₁₀(10⁻³)=3.',
  'Jika [H₃O⁺] turun sepuluh kali, pH naik satu unit pada pendekatan ini.'
 ],'Jangan memakai pH+pOH=14 tanpa menyebut kondisi 25 °C dalam air.',[P('Jika [H₃O⁺]=10⁻⁴ mol/L, pH perkiraannya berapa?',4,'pH≈−log₁₀(10⁻⁴)=4.'),P('Pada 25 °C, jika pH=5, pOH kira-kira berapa?',9,'pH+pOH≈14, maka pOH≈9.')],'molar','chemistry','Pendekatan konsentrasi mengganti aktivitas untuk larutan encer; hubungan pH+pOH≈14 dinyatakan pada 25 °C.','Memantau proses pencucian dan pengolahan air.'),
 L('termokimia','kimia','Termokimia dan kalor reaksi','Sedang',25,'Perubahan entalpi membantu menghitung kalor proses pada tekanan tetap.',[
  'Pada tekanan tetap ketika hanya kerja tekanan-volume relevan, kalor reaksi qₚ=ΔH. Reaksi eksoterm memiliki ΔH<0, endoterm ΔH>0.',
  'Kalor sensibel tanpa perubahan fase didekati Q=mcΔT dengan c kalor jenis pada rentang suhu yang sesuai.',
  'Hukum Hess menyatakan perubahan entalpi total tidak bergantung lintasan reaksi. Saat persamaan reaksi dibalik, tanda ΔH juga dibalik.'
 ],'Q=mcΔT;  qₚ=ΔH',[
  'Air 0,50 kg dipanaskan dari 20 °C ke 30 °C dengan c≈4,18 kJ/(kg·°C).',
  'ΔT=10 °C, sehingga Q=0,50·4,18·10=20,9 kJ.',
  'Ini energi yang diserap air dalam model tanpa kehilangan kalor.'
 ],'Gunakan massa dan satuan kalor jenis yang serasi; perubahan suhu 10 °C sama besarnya dengan 10 K.',[P('Air 1 kg dengan c=4,2 kJ/(kg·°C) naik 5 °C. Berapa Q dalam kJ?',21,'Q=1·4,2·5=21 kJ.'),P('Reaksi dengan ΔH=−50 kJ bersifat eksoterm? Jawab 1 untuk ya, 0 untuk tidak.',1,'ΔH negatif berarti sistem melepaskan kalor pada tekanan tetap.')],'termo','chemistry','c dianggap konstan pada rentang suhu; contoh mengabaikan kehilangan kalor dan perubahan fase.','Menghitung beban pemanas pada proses kimia.'),
 L('arsitektur-cpu','komputer','Arsitektur komputer dan siklus CPU','Mudah',24,'CPU memproses instruksi melalui kerja sama register, ALU, unit kontrol, dan memori.',[
  'Unit kontrol mengatur urutan instruksi; ALU melakukan operasi aritmetika dan logika. Register menyimpan nilai kecil yang sangat dekat dengan eksekusi.',
  'Siklus sederhana fetch–decode–execute mengambil instruksi dari memori, menafsirkan opcode, lalu menjalankan operasi. Prosesor nyata dapat memakai pipeline dan mekanisme lebih rumit.',
  'Cache menyimpan salinan data yang sering dibutuhkan lebih dekat ke CPU daripada RAM. RAM bersifat volatil; ROM atau memori nonvolatil menjaga isi tanpa daya.'
 ],'fetch → decode → execute',[
  'Program counter menunjuk alamat instruksi berikutnya.',
  'CPU mengambil instruksi ke register instruksi (fetch), lalu unit kontrol menafsirkan opcode (decode).',
  'ALU menjalankan operasi penjumlahan yang diminta (execute), kemudian hasil ditempatkan sesuai instruksi.'
 ],'Jangan menyamakan register, cache, RAM, dan penyimpanan permanen; fungsi dan latensinya berbeda.',[P('Tahap yang menafsirkan opcode adalah nomor berapa jika fetch=1, decode=2, execute=3?',2,'Decode menafsirkan opcode.'),P('Apakah RAM biasa mempertahankan isi setelah daya mati? Jawab 1 untuk ya, 0 untuk tidak.',0,'RAM biasa bersifat volatil.')],'cpu','computer','Siklus ini model pengantar; urutan mikroarsitektur nyata bergantung desain prosesor.','Memahami bottleneck memori dan instruksi.'),
 L('boolean-rangkaian','komputer','Aljabar Boolean dan rangkaian digital','Sedang',26,'Rangkaian digital dapat dianalisis dengan ekspresi logika dan tabel kebenaran.',[
  'AND bernilai 1 hanya jika semua masukan 1; OR bernilai 1 jika sedikitnya satu 1; NOT membalik 0 dan 1.',
  'XOR bernilai 1 bila dua masukan berbeda. Hukum De Morgan: ¬(A∧B)=¬A∨¬B dan ¬(A∨B)=¬A∧¬B.',
  'Tabel kebenaran dengan n masukan biner memiliki 2ⁿ baris. Setiap baris mengevaluasi ekspresi untuk satu kombinasi masukan.'
 ],'¬(A∧B)=¬A∨¬B;  A⊕B=1 bila A≠B',[
  'Evaluasi Y=(A∧B)∨¬A untuk A=0, B=1.',
  'A∧B=0 dan ¬A=1, sehingga Y=0∨1=1.',
  'Untuk A=1, B=0, kedua suku bernilai 0, sehingga Y=0.'
 ],'OR inklusif berbeda dari XOR ketika kedua masukan 1.',[P('Untuk A=0 dan B=1, nilai (A∧B)∨¬A adalah...',1,'0∧1=0 dan ¬0=1; hasil OR=1.'),P('Tabel kebenaran untuk 3 masukan biner memiliki berapa baris?',8,'2³=8 kombinasi.')],'logika','computer','Masukan dianggap biner ideal 0/1; waktu tunda gerbang tidak dimodelkan.','Menyederhanakan logika kendali perangkat digital.'),
 L('bahasa-c-dasar','komputer','Dasar pemrograman C','Sedang',27,'Bahasa C menuntut perhatian pada tipe data, alur kendali, dan batas memori.',[
  'Program C biasanya memiliki fungsi main. Pernyataan berakhir dengan titik koma; variabel bertipe int menyimpan bilangan bulat dalam rentang implementasi.',
  'Operator / pada dua int melakukan pembagian bilangan bulat. Ekspresi 7/2 menghasilkan 3, sedangkan 7.0/2 menghasilkan 3.5.',
  'Loop for mengulang selama kondisi benar. Array C berindeks mulai nol; akses di luar batas merupakan kesalahan serius.'
 ],'int x = 7 / 2;  /* x bernilai 3 */',[
  'Perhatikan: int sum=0; for(int i=1; i<=3; i++) sum+=i;',
  'Iterasi pertama sum=1, kedua sum=3, ketiga sum=6.',
  'Setelah i menjadi 4, syarat i<=3 salah dan loop berhenti. Kode ini dijelaskan, tidak dijalankan di browser.'
 ],'Jangan mengira 7/2 pada dua int menghasilkan 3,5; hasilnya 3 dalam pembagian integer.',[P('Dalam C, berapa nilai int x=7/2?',3,'Kedua operand int, maka bagian pecahan dibuang.'),P('Loop i=1 hingga i<=3 menjumlahkan i. Berapa hasilnya?',6,'1+2+3=6.')],'cpu','computer','Contoh mengasumsikan int mampu menampung hasil; browser ini tidak mengeksekusi kode C.','Membaca firmware sederhana dan menghindari kesalahan indeks.'),
 L('sistem-operasi','komputer','Sistem operasi dan proses booting','Mudah',23,'Sistem operasi mengatur proses, memori, berkas, dan perangkat keras.',[
  'Sistem operasi menyediakan abstraksi seperti proses dan berkas. Penjadwal memilih proses yang mendapat waktu CPU.',
  'Saat boot, firmware menyiapkan perangkat dan memulai pemuat sistem operasi; kemudian kernel mengambil alih pengelolaan sumber daya.',
  'Memori virtual memetakan alamat proses ke memori fisik dan membantu isolasi proses. Detail implementasi berbeda antar sistem.'
 ],'firmware → bootloader → kernel → layanan pengguna',[
  'Ketika komputer dinyalakan, firmware menjalankan pemeriksaan serta inisialisasi awal.',
  'Bootloader memuat kernel; kernel menyiapkan driver, memori, dan proses awal.',
  'Layanan pengguna kemudian membuka antarmuka login atau desktop.'
 ],'Jangan mengira bootloader sama dengan kernel; keduanya mempunyai tugas dan waktu kerja berbeda.',[P('Komponen yang umumnya memuat kernel saat boot adalah nomor berapa jika firmware=1, bootloader=2, kernel=3?',2,'Bootloader memuat kernel setelah firmware.'),P('Apakah RAM bersifat nonvolatil? Jawab 1 untuk ya, 0 untuk tidak.',0,'RAM biasa kehilangan isi saat daya mati.')],'cpu','computer','Alur boot merupakan model umum; perangkat tertentu dapat berbeda.','Menelusuri kegagalan startup komputer.'),
 L('jaringan-dasar','komputer','Dasar jaringan komputer dan mikrokontroler','Sedang',25,'Perangkat saling bertukar data melalui protokol, sedangkan mikrokontroler menghubungkan perangkat lunak dengan sensor dan aktuator.',[
  'Alamat IP mengidentifikasi antarmuka dalam jaringan IP. Router meneruskan paket antar jaringan; switch menghubungkan perangkat dalam jaringan lokal.',
  'TCP menyediakan aliran byte andal dan berurutan melalui mekanisme kontrol; UDP lebih sederhana tanpa jaminan pengiriman bawaan.',
  'Mikrokontroler menggabungkan CPU, memori, dan periferal I/O dalam satu chip. Programnya dapat membaca sensor dan mengubah keluaran digital.'
 ],'bit rate = jumlah bit / waktu;  8 bit = 1 byte',[
  'Data 8000 bit dikirim dengan laju ideal 2000 bit/s tanpa overhead.',
  'Waktu minimum teoritis =8000/2000=4 s.',
  'Pada jaringan nyata, header, antrean, dan retransmisi dapat menambah waktu.'
 ],'Jangan menyamakan bit/s dengan byte/s; 1 byte terdiri dari 8 bit.',[P('Pada 2000 bit/s, waktu ideal mengirim 8000 bit berapa s?',4,'8000/2000=4 s.'),P('Berapa bit dalam 3 byte?',24,'3·8=24 bit.')],'biner','computer','Perhitungan laju ideal mengabaikan overhead protokol dan kemacetan.','Menghitung kebutuhan komunikasi sensor terhubung.'),
]
const N=(id,course,topic,level,prompt,answer,solution,tolerance=1e-6)=>({id,course,topic,level,kind:'number',prompt,answer,solution,tolerance})
const C=(id,course,topic,level,prompt,options,answer,solution)=>({id,course,topic,level,kind:'choice',prompt,options,answer,solution})
export const extraQuestions=[
 N('em1','matematika','Persamaan','Mudah','Jika 4x+7=23, berapa x?',4,'4x=16, sehingga x=4.'),
 C('em2','matematika','Pertidaksamaan','Sedang','Solusi −2x<8 adalah...', ['x<−4','x>−4','x<4','x>4'],1,'Bagi kedua sisi dengan −2 dan balik tanda: x>−4.'),
 N('em3','matematika','Trigonometri','Mudah','Berapa cos 60°?',.5,'cos 60°=1/2 pada lingkaran satuan.'),
 N('em4','matematika','Eksponen','Sedang','Jika 3ˣ=81, berapa x?',4,'81=3⁴, sehingga x=4.'),
 C('em5','matematika','Logaritma','Sedang','Manakah domain ln(2x−6)?',['x≥3','x>3','x<3','semua real'],1,'Argumen logaritma harus positif: 2x−6>0, jadi x>3.'),
 N('em6','matematika','Matriks','Sedang','Berapa determinan matriks [[3,2],[1,5]]?',13,'det=3·5−2·1=13.'),
 N('em7','matematika','Bilangan kompleks','Sulit','Berapa bagian real dari (1+2i)(3−i)?',5,'3−i+6i−2i²=5+5i, sebab i²=−1.'),
 C('em8','matematika','Matriks','Sulit','Jika det(A)=0 untuk matriks persegi 2×2, maka...',['A pasti punya invers','A tidak punya invers','A harus matriks nol','A adalah identitas'],1,'Determinan nol berarti matriks singular dan tidak memiliki invers.'),
 N('em9','matematika','Vektor','Mudah','Berapa panjang vektor (8,15)?',17,'√(8²+15²)=√289=17.'),
 C('em10','matematika','Fungsi','Sulit','Domain f(x)=√(x−1)/(x−3) adalah...',['[1,∞)','[1,3)∪(3,∞)','(1,3)','(3,∞)'],1,'Isi akar mensyaratkan x≥1 dan penyebut mensyaratkan x≠3.'),
 N('ek1','kalkulus','Limit','Mudah','Berapa limₓ→₂ (x+5)?',7,'Polinom kontinu, jadi substitusi langsung memberi 2+5=7.'),
 N('ek2','kalkulus','Limit','Sedang','Berapa limₓ→₄ (x²−16)/(x−4)?',8,'Faktorkan menjadi (x−4)(x+4); limit x+4=8.'),
 C('ek3','kalkulus','Kontinuitas','Sedang','Syarat kontinuitas f di x=a adalah...',['f(a) saja ada','limit kiri saja ada','f(a) ada dan sama dengan limit dua sisi','turunan kedua ada'],2,'Kontinuitas memerlukan f(a) terdefinisi dan limₓ→ₐf(x)=f(a).'),
 N('ek4','kalkulus','Turunan','Sedang','Jika f(x)=(2x+1)³, berapa f′(1)?',54,'f′=3(2x+1)²·2=6(2x+1)²; pada x=1 hasil 54.'),
 N('ek5','kalkulus','Turunan implisit','Sulit','Pada x²+y²=25 di titik (4,3), berapa dy/dx? Tulis desimal tiga angka.',-1.333,'2x+2yy′=0; y′=−x/y=−4/3≈−1,333.',.001),
 N('ek6','kalkulus','Integral','Mudah','Berapa ∫₀³ 2 dx?',6,'Luas persegi panjang dengan tinggi 2 dan lebar 3 adalah 6.'),
 N('ek7','kalkulus','Integral','Sedang','Berapa ∫₀¹ 6x² dx?',2,'Anti turunannya 2x³; nilai dari 0 sampai 1 adalah 2.'),
 N('ek8','kalkulus','Optimasi','Sulit','Untuk f(x)=−x²+10x−9, berapa nilai maksimum f?',16,'Puncak di x=−b/(2a)=5; f(5)=−25+50−9=16.'),
 C('ek9','kalkulus','Deret','Sedang','Deret geometri Σₙ₌₀∞ 4(−1/2)ⁿ...',['divergen','berjumlah 8/3','berjumlah 8','berjumlah −8/3'],1,'|r|=1/2<1, jadi S=4/(1+1/2)=8/3.'),
 N('ek10','kalkulus','Deret','Sulit','Jumlah 5+1+0,2+0,04+… adalah berapa?',6.25,'a=5, r=0,2; S=5/(1−0,2)=6,25.'),
 N('ef1','fisika','Kinematika','Mudah','Dari diam dengan a=4 m/s² selama 3 s, berapa v akhir (m/s)?',12,'v=v₀+at=0+4·3=12 m/s.'),
 N('ef2','fisika','Kinematika','Sedang','Dari diam dengan a=2 m/s² selama 5 s, berapa perpindahan (m)?',25,'Δx=½at²=½·2·25=25 m.'),
 N('ef3','fisika','Energi','Mudah','Energi kinetik massa 2 kg pada 4 m/s adalah berapa J?',16,'Eₖ=½mv²=½·2·16=16 J.'),
 C('ef4','fisika','Momentum','Sedang','Dalam tumbukan tidak lenting pada sistem terisolasi, besaran yang pasti kekal adalah...',['energi kinetik','momentum total','kelajuan tiap benda','suhu'],1,'Momentum total kekal jika impuls gaya luar dapat diabaikan; energi kinetik bisa berkurang.'),
 N('ef5','fisika','Momentum','Sulit','Benda 3 kg pada 4 m/s menempel pada benda 1 kg yang diam. Berapa v akhir (m/s)?',3,'Momentum awal 12 kg·m/s dibagi massa gabungan 4 kg memberi 3 m/s.'),
 N('ef6','fisika','Fluida','Sedang','Pada air ρ=1000 kg/m³, g=10 m/s², kedalaman 5 m, berapa kenaikan tekanan (kPa)?',50,'ρgh=1000·10·5=50.000 Pa=50 kPa.'),
 N('ef7','fisika','Listrik','Mudah','Resistor 5 Ω dialiri 3 A. Berapa tegangan (V)?',15,'V=IR=3·5=15 V.'),
 N('ef8','fisika','Rangkaian DC','Sulit','Resistor 6 Ω dan 3 Ω paralel pada 12 V. Berapa arus total (A)?',6,'R_ekuivalen=(6·3)/(6+3)=2 Ω; I=12/2=6 A.'),
 C('ef9','fisika','Termodinamika','Sedang','Dengan konvensi W = kerja oleh sistem, hukum I termodinamika adalah...',['ΔU=Q+W','ΔU=Q−W','ΔU=W−Q','ΔU=0 selalu'],1,'Energi dalam bertambah oleh kalor masuk dan berkurang oleh kerja yang dilakukan sistem.'),
 N('ef10','fisika','Gelombang','Sedang','Gelombang berfrekuensi 8 Hz dan panjang 0,5 m. Berapa cepat rambatnya (m/s)?',4,'v=fλ=8·0,5=4 m/s.'),
 N('ec1','kimia','Atom','Mudah','Atom netral dengan Z=8 memiliki berapa elektron?',8,'Pada atom netral jumlah elektron sama dengan proton, yaitu Z=8.'),
 N('ec2','kimia','Isotop','Sedang','Isotop karbon-14 memiliki Z=6. Berapa neutronnya?',8,'A−Z=14−6=8 neutron.'),
 C('ec3','kimia','Ikatan','Sedang','Pada H₂O, ikatan O−H dalam model Lewis adalah...',['kovalen','logam','ion murni','tidak ada ikatan'],0,'O dan H berbagi pasangan elektron dalam ikatan kovalen polar.'),
 N('ec4','kimia','Stoikiometri','Mudah','Reaksi 2H₂+O₂→2H₂O: dari 2 mol O₂ dengan H₂ berlebih terbentuk berapa mol H₂O?',4,'Rasio O₂:H₂O=1:2, sehingga 2 mol O₂ memberi 4 mol H₂O.'),
 N('ec5','kimia','Larutan','Sedang','Sebanyak 0,20 mol zat dalam 0,50 L larutan memiliki molaritas berapa mol/L?',.4,'c=n/V=0,20/0,50=0,40 mol/L.'),
 N('ec6','kimia','Asam basa','Sedang','Pada larutan encer dengan [H₃O⁺]=10⁻² mol/L, berapa pH perkiraan?',2,'pH≈−log₁₀(10⁻²)=2.'),
 C('ec7','kimia','Asam basa','Sulit','Mengapa pH+pOH≈14 tidak universal?',['berlaku hanya untuk gas','K_w berubah dengan suhu','pH tidak berdimensi','karena air tidak punya ion'],1,'Nilai pK_w≈14 dipakai untuk air sekitar 25 °C; konstanta ionisasi air berubah dengan suhu.'),
 N('ec8','kimia','Termokimia','Sedang','Air 2 kg dengan c=4 kJ/(kg·°C) dipanaskan 5 °C. Berapa Q (kJ)?',40,'Q=mcΔT=2·4·5=40 kJ.'),
 C('ec9','kimia','Reaksi','Sulit','Saat menyetarakan reaksi kimia, apa yang boleh diubah?',['indeks atom senyawa','jenis unsur','koefisien di depan rumus','muatan inti'],2,'Koefisien dapat diubah untuk menjaga jumlah atom; mengubah indeks berarti mengubah zat.'),
 N('ec10','kimia','Mol','Sedang','Berapa massa 0,5 mol zat dengan massa molar 40 g/mol (g)?',20,'m=nM=0,5·40=20 g.'),
 N('et1','komputer','Biner','Mudah','Berapa nilai desimal 1001₂?',9,'1·8+0·4+0·2+1·1=9.'),
 N('et2','komputer','Biner','Sedang','Berapa nilai desimal 101101₂?',45,'32+0+8+4+0+1=45.'),
 C('et3','komputer','CPU','Mudah','Unit CPU yang menjalankan operasi aritmetika dasar adalah...',['ALU','RAM','ROM','router'],0,'ALU adalah arithmetic logic unit.'),
 C('et4','komputer','Memori','Sedang','Komponen mana yang biasanya volatil?',['ROM','RAM','SSD','flash'],1,'RAM biasa kehilangan isi setelah daya mati.'),
 N('et5','komputer','Boolean','Sedang','Berapa keluaran (A AND B) OR (NOT A) untuk A=0, B=1?',1,'A AND B=0; NOT A=1; 0 OR 1=1.'),
 N('et6','komputer','Rangkaian digital','Sulit','Tabel kebenaran untuk 5 masukan biner memerlukan berapa baris?',32,'Setiap masukan punya 2 kemungkinan, jadi 2⁵=32.'),
 N('et7','komputer','Bahasa C','Sedang','Dalam C, int a=9/4 menghasilkan nilai berapa?',2,'Dua operand bertipe int menghasilkan pembagian integer; bagian pecahan dibuang.'),
 C('et8','komputer','Bahasa C','Sulit','Untuk array int a[4], indeks sah adalah...',['1 sampai 4','0 sampai 3','0 sampai 4','−1 sampai 2'],1,'Array empat elemen berindeks 0,1,2,3.'),
 N('et9','komputer','Jaringan','Mudah','Berapa bit dalam 5 byte?',40,'Satu byte berisi 8 bit; 5·8=40 bit.'),
 C('et10','komputer','Jaringan','Sedang','Perangkat yang meneruskan paket antar jaringan IP adalah...',['router','ALU','register','kapasitor'],0,'Router memilih jalur dan meneruskan paket antar jaringan.'),
]
export const extraFlashcards=[
 {id:'xf-m1',course:'matematika',topic:'Pertidaksamaan',front:'Apa yang terjadi pada tanda pertidaksamaan saat dibagi bilangan negatif?',back:'Arah tanda dibalik. Contoh: −2x<6 menjadi x>−3.'},
 {id:'xf-m2',course:'matematika',topic:'Trigonometri',front:'Kapan tan θ tidak terdefinisi?',back:'Saat cos θ=0, karena tan θ=sin θ/cos θ.'},
 {id:'xf-m3',course:'matematika',topic:'Matriks',front:'Kapan matriks persegi 2×2 memiliki invers?',back:'Jika determinannya ad−bc tidak nol.'},
 {id:'xf-m4',course:'matematika',topic:'Bilangan kompleks',front:'Berapa i² dan modulus a+bi?',back:'i²=−1 dan |a+bi|=√(a²+b²).'},
 {id:'xf-k1',course:'kalkulus',topic:'Limit',front:'Apakah bentuk 0/0 langsung berarti limit nol?',back:'Tidak. 0/0 adalah bentuk tak tentu; sederhanakan atau analisis limitnya.'},
 {id:'xf-k2',course:'kalkulus',topic:'Aturan rantai',front:'Apa turunan f(g(x))?',back:'f′(g(x))g′(x), jika fungsi terkait dapat diturunkan.'},
 {id:'xf-k3',course:'kalkulus',topic:'Optimasi',front:'Apa yang harus diperiksa selain titik kritis untuk ekstrem global interval tertutup?',back:'Nilai fungsi pada kedua ujung interval.'},
 {id:'xf-k4',course:'kalkulus',topic:'Deret',front:'Kapan deret geometri Σarⁿ memiliki jumlah a/(1−r)?',back:'Hanya saat |r|<1.'},
 {id:'xf-f1',course:'fisika',topic:'Kinematika',front:'Apa beda perpindahan dan jarak tempuh?',back:'Perpindahan memperhitungkan arah dari posisi awal ke akhir; jarak menjumlahkan panjang lintasan.'},
 {id:'xf-f2',course:'fisika',topic:'Energi',front:'Apa yang terjadi pada Eₖ jika kelajuan dilipatduakan?',back:'Energi kinetik menjadi empat kali, karena Eₖ=½mv².'},
 {id:'xf-f3',course:'fisika',topic:'Momentum',front:'Apakah energi kinetik selalu kekal dalam tumbukan?',back:'Tidak. Momentum total kekal pada sistem terisolasi, tetapi energi kinetik dapat berkurang.'},
 {id:'xf-f4',course:'fisika',topic:'Fluida',front:'Apakah ρgh tekanan mutlak di kedalaman h?',back:'Tidak. ρgh adalah kenaikan tekanan relatif terhadap tekanan pada permukaan.'},
 {id:'xf-c1',course:'kimia',topic:'Atom',front:'Apa beda nomor atom Z dan nomor massa A?',back:'Z adalah jumlah proton; A adalah jumlah proton dan neutron pada suatu isotop.'},
 {id:'xf-c2',course:'kimia',topic:'Stoikiometri',front:'Apa yang boleh diubah saat menyetarakan reaksi?',back:'Koefisien di depan rumus, bukan indeks unsur dalam rumus.'},
 {id:'xf-c3',course:'kimia',topic:'Asam basa',front:'Pada kondisi apa pH+pOH≈14?',back:'Untuk air sekitar 25 °C; nilainya berubah jika suhu berubah.'},
 {id:'xf-c4',course:'kimia',topic:'Termokimia',front:'Apa arti ΔH<0 pada reaksi tekanan tetap?',back:'Reaksi eksoterm: sistem melepaskan kalor ke lingkungan.'},
 {id:'xf-t1',course:'komputer',topic:'CPU',front:'Apa urutan model siklus instruksi dasar?',back:'Fetch → decode → execute.'},
 {id:'xf-t2',course:'komputer',topic:'Boolean',front:'Bagaimana hasil XOR saat dua masukan sama?',back:'0, baik untuk pasangan 0–0 maupun 1–1.'},
 {id:'xf-t3',course:'komputer',topic:'Bahasa C',front:'Berapa hasil 7/2 jika kedua operand bertipe int dalam C?',back:'3; pembagian integer membuang bagian pecahan.'},
 {id:'xf-t4',course:'komputer',topic:'Jaringan',front:'Apa hubungan bit dan byte?',back:'1 byte = 8 bit.'},
]
// Soal tambahan untuk tryout dan gerbang SAWIT RUN.
export const bonusQuestions=[
 N('bm1','matematika','Persamaan kuadrat','Sedang','Salah satu akar x²−7x+12=0 adalah 3. Berapa akar lainnya?',4,'Faktorkan (x−3)(x−4)=0; akar lain 4.'),
 N('bm2','matematika','Vektor','Sedang','Hasil perkalian titik (2,3)·(4,−1) adalah...',5,'2·4+3·(−1)=8−3=5.'),
 N('bm3','matematika','Logaritma','Mudah','Berapa log₁₀ 1000?',3,'10³=1000.'),
 C('bm4','matematika','Fungsi invers','Sulit','Jika f(x)=2x+3, maka f⁻¹(x)=...',['(x−3)/2','2x−3','(x+3)/2','1/(2x+3)'],0,'Dari y=2x+3, tukar x dan y lalu selesaikan y=(x−3)/2.'),
 N('bk1','kalkulus','Turunan','Mudah','Jika f(x)=5x⁴, berapa f′(1)?',20,'f′(x)=20x³, jadi f′(1)=20.'),
 N('bk2','kalkulus','Integral','Sedang','Berapa ∫₀² 4x dx?',8,'Anti turunan 4x adalah 2x²; pada batas 2 nilainya 8.'),
 C('bk3','kalkulus','Limit','Sulit','Jika limit kiri f di a adalah 2 dan limit kanan adalah 3, maka limit dua sisi...',['2','3','2,5','tidak ada'],3,'Limit dua sisi mensyaratkan limit kiri dan kanan sama.'),
 N('bk4','kalkulus','Deret','Sedang','Jumlah 8+4+2+1+… adalah...',16,'Deret geometri a=8, r=1/2; S=8/(1−1/2)=16.'),
 N('bf1','fisika','Torsi','Sedang','Gaya 10 N tegak lurus lengan 0,5 m menghasilkan torsi berapa N·m?',5,'τ=rF sin90°=0,5·10=5 N·m.'),
 N('bf2','fisika','Gelombang','Mudah','Gelombang v=12 m/s dengan frekuensi 3 Hz memiliki panjang gelombang berapa m?',4,'λ=v/f=12/3=4 m.'),
 N('bf3','fisika','Kalor','Sedang','Benda 2 kg dengan c=500 J/(kg·K) naik suhu 3 K. Berapa kalor (J)?',3000,'Q=mcΔT=2·500·3=3000 J.'),
 C('bf4','fisika','Rangkaian DC','Sulit','Dua resistor 4 Ω dan 4 Ω dipasang paralel. Hambatan ekuivalennya...',['8 Ω','4 Ω','2 Ω','1 Ω'],2,'1/R=1/4+1/4=1/2, maka R=2 Ω.'),
 N('bc1','kimia','Molaritas','Mudah','Larutan 2 mol zat dalam 4 L memiliki molaritas berapa mol/L?',.5,'c=n/V=2/4=0,5 mol/L.'),
 N('bc2','kimia','Isotop','Sedang','Magnesium-24 dengan Z=12 memiliki berapa neutron?',12,'Neutron=A−Z=24−12=12.'),
 C('bc3','kimia','Termokimia','Sedang','Jika reaksi dibalik menurut hukum Hess, tanda ΔH...',['tetap','berbalik','menjadi nol','selalu positif'],1,'Membalik reaksi mengubah tanda perubahan entalpi.'),
 N('bc4','kimia','Asam basa','Sulit','Jika [H₃O⁺]=10⁻⁵ mol/L pada larutan encer, berapa pH perkiraannya?',5,'pH≈−log₁₀(10⁻⁵)=5.'),
 N('bt1','komputer','Heksadesimal','Mudah','Nilai desimal A₁₆ adalah...',10,'Digit A pada basis 16 bernilai 10.'),
 N('bt2','komputer','Boolean','Sedang','Untuk A=1 dan B=0, berapa NOT(A AND B)?',1,'A AND B=0, lalu NOT 0=1.'),
 N('bt3','komputer','Bahasa C','Sedang','Loop C for(int i=0;i<4;i++) berjalan berapa kali?',4,'i mengambil nilai 0,1,2,3; total empat iterasi.'),
 C('bt4','komputer','Jaringan','Sulit','Protokol yang menyediakan aliran byte andal dan berurutan adalah...',['UDP','TCP','IP saja','ICMP'],1,'TCP menyediakan mekanisme pengiriman andal dan urutan byte.'),
]
