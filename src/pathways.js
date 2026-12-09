export const pathways=[
 {id:'kalkulus-1',title:'Kalkulus I',subtitle:'Dari fungsi hingga luas bertanda',source:'https://openstax.org/details/books/calculus-volume-1',chapters:[
  {id:'k1-fondasi',title:'Fondasi matematika',minutes:28,lead:'Kalkulus berbicara tentang perubahan. Sebelum menghitung limit, pastikan fungsi dan domainnya masuk akal.',topics:[
   ['Bilangan real dan interval','Bilangan real dapat ditata pada garis bilangan. Interval (a,b) tidak memuat ujung; [a,b] memuat keduanya. Ini penting saat menentukan tempat fungsi didefinisikan.'],
   ['Nilai mutlak','|x| adalah jarak x dari nol, sehingga tidak negatif. Persamaan |x−a|<r berarti a−r<x<a+r untuk r>0.'],
   ['Fungsi dan domain','Fungsi memasangkan setiap input domain ke tepat satu output. Penyebut tidak boleh nol, isi akar genap harus tidak negatif, dan argumen logaritma harus positif.'],
   ['Range, invers, komposisi','Range adalah himpunan output yang tercapai. Invers f⁻¹ membalik pasangan input-output jika f satu-ke-satu. Komposisi (f∘g)(x)=f(g(x)) harus memenuhi kedua domain.'],
   ['Keluarga fungsi','Polinom terdefinisi pada seluruh bilangan real. Fungsi rasional mengecualikan nol penyebut; eˣ selalu positif; ln x hanya untuk x>0; sin dan cos periodik.'],
   ['Transformasi fungsi','f(x)+k menggeser grafik vertikal k satuan; f(x−h) menggeser ke kanan h satuan. Perkalian af(x) meregangkan skala vertikal.']
  ],formulaIds:['domain-log','composition'],worked:['Tentukan domain g(x)=√(x−2)/(x−4).','Syarat akar: x−2≥0, jadi x≥2. Syarat penyebut: x≠4.','Domain adalah [2,4)∪(4,∞).'],check:{question:'Batas kiri domain √(x−3) adalah x = ...',answer:3,solution:'Isi akar harus ≥0, sehingga x−3≥0 dan x≥3.'},lab:'grafik'},
  {id:'k1-limit',title:'Limit dan kontinuitas',minutes:35,lead:'Limit menanyakan nilai yang didekati fungsi ketika input mendekati suatu titik, meski nilai fungsi tepat di titik itu berbeda.',topics:[
   ['Limit satu sisi','Limit kiri menggunakan x<a, limit kanan menggunakan x>a. Limit dua sisi ada hanya bila keduanya ada dan sama.'],
   ['Hukum limit','Jika limit komponen ada, penjumlahan, perkalian, dan pembagian dapat dihitung dari limitnya; pembagi pada limit tidak boleh nol.'],
   ['Bentuk tak tentu','Bentuk 0/0 belum menentukan nilai limit. Faktorisasi atau rasionalisasi sering menghapus faktor yang membuat substitusi langsung gagal.'],
   ['Limit trigonometri','Dalam radian, limₓ→₀ sin x/x=1 dan limₓ→₀ (1−cos x)/x²=1/2. Identitas trigonometri membantu mengubah bentuk lain.'],
   ['Teorema apit','Jika g(x)≤f(x)≤h(x) dekat a dan g serta h menuju L, maka f juga menuju L. Syarat ini berlaku di sekitar a, bukan hanya pada a.'],
   ['Limit di tak hingga','Perhatikan suku pangkat tertinggi pada fungsi rasional. Untuk x→∞, x²/(x²+1) menuju 1.'],
   ['Limit tak hingga','Jika nilai fungsi membesar tanpa batas saat x mendekati a, kita menulis limit menuju ±∞; ini bukan limit real yang berhingga.'],
   ['Kontinuitas','f kontinu di a jika f(a) terdefinisi, limₓ→ₐ f(x) ada, dan keduanya sama. Diskontinuitas dapat berupa lubang, loncatan, atau asimtot.']
  ],formulaIds:['lim-sinx','lim-cosx'],worked:['Hitung limₓ→₂ (x²−4)/(x−2). Substitusi langsung memberi 0/0.','Faktorkan pembilang: (x−2)(x+2). Untuk x≠2, hasilnya x+2.','Saat x→2, limitnya 4; fungsi asal tetap tidak terdefinisi tepat pada x=2.'],check:{question:'Berapa limₓ→₂ (x²−4)/(x−2)?',answer:4,solution:'Faktorkan x²−4=(x−2)(x+2); limit x+2 saat x→2 adalah 4.'},lab:'limit'},
  {id:'k1-turunan',title:'Turunan dan aturan diferensiasi',minutes:42,lead:'Turunan mengubah pertanyaan “berapa nilai?” menjadi “seberapa cepat nilai berubah?”.',topics:[
   ['Definisi pertama','f′(x)=limₕ→₀[f(x+h)−f(x)]/h. Limit ini adalah kemiringan garis sekan saat dua titik mendekat.'],
   ['Interpretasi geometri dan laju','f′(a) adalah kemiringan garis singgung di x=a. Jika f menyatakan posisi dalam meter, turunan terhadap waktu adalah kecepatan m/s.'],
   ['Aturan pangkat, hasil kali, hasil bagi','Untuk xⁿ, turunan nxⁿ⁻¹. Untuk fg, turunan f′g+fg′. Untuk f/g, turunan (gf′−fg′)/g² jika g≠0.'],
   ['Aturan rantai','Jika y=f(g(x)), turunan adalah f′(g(x))g′(x). Turunkan fungsi luar, lalu kalikan turunan fungsi dalam.'],
   ['Trigonometri, eksponensial, logaritma','d(sin x)/dx=cos x untuk radian; d(eˣ)/dx=eˣ; d(ln x)/dx=1/x pada x>0.'],
   ['Turunan implisit','Jika x dan y terikat oleh persamaan, turunkan kedua sisi terhadap x sambil mengingat y=y(x); turunan y² adalah 2y·y′.'],
   ['Turunan tingkat tinggi','Turunan kedua f″ mengukur perubahan kemiringan. Untuk posisi s(t), s′(t) adalah kecepatan dan s″(t) percepatan.'],
   ['Related rates','Hubungan geometri antar besaran diturunkan terhadap waktu. Semua laju harus dihitung pada saat yang sama dan dengan satuan konsisten.']
  ],formulaIds:['deriv-def','product-rule','quotient-rule','chain-rule','deriv-sin','deriv-exp'],worked:['Turunkan y=(x²+1)³ dengan aturan rantai.','Fungsi luar u³ memiliki turunan 3u²; fungsi dalam u=x²+1 memiliki turunan 2x.','Jadi y′=3(x²+1)²·2x=6x(x²+1)².'],check:{question:'Jika f(x)=x³+2x, berapa f′(2)?',answer:14,solution:'f′(x)=3x²+2; f′(2)=12+2=14.'},lab:'sekan'},
  {id:'k1-aplikasi',title:'Aplikasi turunan',minutes:38,lead:'Turunan membantu membaca bentuk grafik, mengoptimalkan rancangan, dan memperkirakan hasil di dekat titik operasi.',topics:[
   ['Garis singgung dan normal','Garis singgung di x=a memiliki kemiringan f′(a). Garis normal tegak lurus, sehingga kemiringannya −1/f′(a) bila f′(a)≠0.'],
   ['Titik kritis dan ekstrem','Titik kritis terjadi saat f′=0 atau f′ tidak ada di dalam domain. Bandingkan juga ujung interval untuk ekstrem global pada interval tertutup.'],
   ['Naik, turun, cekung','f′>0 berarti fungsi naik; f′<0 turun. f″>0 berarti cekung ke atas; perubahan tanda f″ dapat menandai titik belok.'],
   ['Uji turunan pertama dan kedua','Perubahan tanda f′ dari positif ke negatif menandai maksimum lokal. Jika f′(a)=0 dan f″(a)>0, a adalah minimum lokal.'],
   ['Optimasi','Tentukan variabel, batas fisik, fungsi tujuan, lalu cari titik kritis dan bandingkan nilainya pada domain yang relevan.'],
   ['Pendekatan linear dan diferensial','Dekat x=a, f(x)≈f(a)+f′(a)(x−a). Diferensial dy=f′(x)dx memperkirakan perubahan kecil.'],
   ["Aturan L'Hôpital",'Hanya gunakan untuk bentuk limit 0/0 atau ∞/∞ setelah syarat turunan dan limit hasil bagi turunan terpenuhi; turunkan pembilang dan penyebut secara terpisah.'],
   ['Gerak','Jika s(t) posisi, v(t)=s′(t) dan a(t)=s″(t). Tanda kecepatan menunjukkan arah, bukan selalu kelajuan.']
  ],formulaIds:['linear-approx','lhopital'],worked:['Sebuah persegi panjang berkeliling 20 m memiliki panjang x dan lebar 10−x, dengan 0<x<10.','Luas A(x)=x(10−x)=10x−x². Turunannya A′(x)=10−2x.','A′(x)=0 saat x=5. Karena A″=−2<0, luas maksimum 25 m² terjadi pada persegi 5 m × 5 m.'],check:{question:'Untuk A(x)=10x−x², pada x berapa luas maksimum?',answer:5,solution:'A′=10−2x=0 menghasilkan x=5; A″=−2<0.'},lab:'optimasi'},
  {id:'k1-integral',title:'Pengantar integral',minutes:39,lead:'Integral menjumlahkan kontribusi kecil menjadi akumulasi total.',topics:[
   ['Anti turunan','F adalah anti turunan f jika F′=f. Anti turunan berbeda hanya dengan suatu konstanta pada interval yang sama.'],
   ['Integral tak tentu','∫f(x)dx menyatakan keluarga anti turunan F(x)+C. Untuk xⁿ dengan n≠−1, gunakan xⁿ⁺¹/(n+1)+C.'],
   ['Integral khusus','∫1/x dx=ln|x|+C pada interval yang tidak melewati nol; ∫eˣ dx=eˣ+C.'],
   ['Integral tentu','∫ₐᵇ f(x)dx adalah akumulasi bertanda. Bagian di bawah sumbu x menyumbang negatif.'],
   ['Jumlah Riemann','Bagi [a,b] menjadi partisi, pilih sampel, lalu jumlahkan f(xᵢ*)Δx. Limit saat lebar partisi menuju nol memberi integral untuk fungsi yang dapat diintegralkan.'],
   ['Teorema dasar kalkulus','Jika F′=f dan f kontinu pada [a,b], maka ∫ₐᵇ f(x)dx=F(b)−F(a).'],
   ['Substitusi dasar dan luas','Untuk ∫f(g(x))g′(x)dx, pakai u=g(x). Luas geometris antara grafik dan sumbu x memerlukan |f(x)| jika f melintasi sumbu.']
  ],formulaIds:['integral-power','integral-log','ftc'],worked:['Hitung ∫₀² 2x dx dengan teorema dasar kalkulus.','Anti turunan 2x adalah x².','Evaluasi F(2)−F(0)=4−0=4 satuan luas bertanda.'],check:{question:'Berapa nilai ∫₀² 2x dx?',answer:4,solution:'Anti turunan 2x adalah x². Selisih 2²−0²=4.'},lab:'integral'}
 ]},
 {id:'kalkulus-2',title:'Kalkulus II',subtitle:'Integrasi lanjut, deret, dan model perubahan',source:'https://openstax.org/details/books/calculus-volume-2',chapters:[
  {id:'k2-teknik',title:'Teknik integrasi',minutes:44,lead:'Tidak semua integral cocok dengan satu aturan. Pilih teknik berdasarkan struktur fungsi dan domainnya.',topics:[
   ['Substitusi lanjut','Pilih u agar faktor du muncul setelah perubahan variabel; pada integral tentu, ubah juga batas integrasi.'],
   ['Integrasi parsial','Dari aturan hasil kali, ∫u dv=uv−∫v du. Pilih u yang menjadi lebih sederhana setelah diturunkan.'],
   ['Integral trigonometri','Identitas sin²x+cos²x=1 dan rumus sudut ganda membantu menyederhanakan hasil kali atau pangkat fungsi trigonometri.'],
   ['Substitusi trigonometri','Untuk √(a²−x²), x=a sinθ cocok pada interval yang menjaga tanda akar; gambarkan segitiga untuk kembali ke x.'],
   ['Pecahan parsial','Pecah fungsi rasional menjadi komponen sederhana setelah pembilang berderajat lebih rendah daripada penyebut.'],
   ['Integral tak wajar','Jika batas tak hingga atau integran tak terbatas, definisikan integral sebagai limit; nilai hanya ada jika limit berhingga.'],
   ['Integrasi numerik','Aturan trapesium mendekati kurva dengan garis lurus. Aturan Simpson memakai polinom kuadrat dan memerlukan jumlah subinterval genap.'],
   ['Kesalahan pendekatan','Bandingkan hasil numerik dengan anti turunan jika tersedia. Galat menyusut saat partisi diperkecil untuk fungsi cukup mulus.']
  ],formulaIds:['integration-parts','trapezoid','simpson'],worked:['Hitung ∫₀¹ x eˣ dx dengan integrasi parsial. Pilih u=x dan dv=eˣdx.','Maka du=dx dan v=eˣ, sehingga ∫x eˣdx=x eˣ−∫eˣdx=(x−1)eˣ+C.','Evaluasi dari 0 hingga 1: 0−(−1)=1.'],check:{question:'Berapa ∫₀¹ 2x dx menurut aturan trapesium satu panel?',answer:1,solution:'(1−0)[f(0)+f(1)]/2=(0+2)/2=1. Fungsi linear membuat hasil tepat.'},lab:'numerik'},
  {id:'k2-aplikasi',title:'Aplikasi integral',minutes:42,lead:'Model geometri dan gaya mengubah irisan kecil menjadi luas, volume, kerja, atau nilai rata-rata.',topics:[
   ['Luas di antara kurva','Jika f(x)≥g(x) pada [a,b], luas A=∫ₐᵇ[f(x)−g(x)]dx. Cari titik potong sebelum memilih batas.'],
   ['Metode cakram dan cincin','Putar irisan tegak lurus sumbu rotasi. Volume cincin π∫(R²−r²)dx dengan R≥r≥0.'],
   ['Metode kulit silinder','Irisan sejajar sumbu rotasi memberi V=2π∫(jari-jari)(tinggi)dx; pilih koordinat yang memudahkan.'],
   ['Panjang busur dan luas permukaan','Untuk y=f(x) mulus, panjang busur ∫√(1+(f′)²)dx. Memutar busur memerlukan faktor keliling 2πr.'],
   ['Kerja dan gaya','Kerja oleh gaya searah perpindahan adalah W=∫F(x)dx. Gaya pegas ideal mengikuti F=kx dari titik keseimbangan.'],
   ['Tekanan fluida','Tekanan hidrostatis p=ρgh bergantung kedalaman. Gaya pada pelat diperoleh dari integral tekanan kali elemen luas.'],
   ['Nilai rata-rata dan pusat massa','Rata-rata f pada [a,b] adalah (1/(b−a))∫ₐᵇf(x)dx. Pusat massa adalah momen dibagi massa total.']
  ],formulaIds:['area-between','washer','shell','average-value'],worked:['Cari luas antara y=2x dan y=x² pada 0≤x≤2.','Di interval ini 2x≥x², sehingga A=∫₀²(2x−x²)dx.','Anti turunannya x²−x³/3. A=4−8/3=4/3 satuan luas.'],check:{question:'Luas antara y=2x dan y=x² pada [0,2] adalah berapa? Isi desimal hingga 3 angka.',answer:1.333,tolerance:.001,solution:'∫₀²(2x−x²)dx=4−8/3=4/3≈1,333.'},lab:'volume'},
  {id:'k2-deret',title:'Barisan dan deret',minutes:46,lead:'Jumlah tak hingga dapat memiliki nilai berhingga, tetapi hanya jika syarat konvergensi terpenuhi.',topics:[
   ['Barisan dan limit','Barisan adalah fungsi pada bilangan bulat positif. Konvergen bila suku mendekati satu bilangan real.'],
   ['Deret dan jumlah parsial','Deret Σaₙ konvergen jika barisan jumlah parsial Sₙ mendekati nilai berhingga. Syarat perlu: aₙ→0, tetapi itu belum cukup.'],
   ['Geometri dan teleskopik','Deret geometri arⁿ berjumlah a/(1−r) hanya untuk |r|<1. Deret teleskopik menyisakan sejumlah suku setelah pembatalan.'],
   ['Uji integral dan perbandingan','Untuk suku positif, bandingkan dengan integral fungsi menurun atau deret acuan yang perilakunya diketahui.'],
   ['Uji rasio dan akar','Limit |aₙ₊₁/aₙ| atau akar ke-n |aₙ| di bawah 1 menjamin konvergensi absolut; di atas 1 divergensi. Nilai 1 tidak menentukan.'],
   ['Deret berselang-seling','Jika besar suku menurun ke nol, uji Leibniz menjamin konvergensi. Periksa juga konvergensi absolut dengan Σ|aₙ|.'],
   ['Deret pangkat','Deret Σcₙ(x−a)ⁿ memiliki radius konvergensi R; titik ujung interval harus diuji satu per satu.'],
   ['Taylor dan Maclaurin','Polinom Taylor mendekati fungsi dekat pusat dengan turunannya. Deret Maclaurin berpusat di nol; galat perlu diperhatikan di luar daerah dekat pusat.']
  ],formulaIds:['geometric-series','exp-series','sin-series'],worked:['Hitung Σₙ₌₀∞ 3(1/2)ⁿ.','Ini deret geometri dengan a=3 dan r=1/2. Karena |r|<1, rumus berlaku.','Jumlahnya a/(1−r)=3/(1/2)=6.'],check:{question:'Berapa jumlah Σₙ₌₀∞ 2(1/2)ⁿ?',answer:4,solution:'a=2, r=1/2, maka S=2/(1−1/2)=4.'},lab:'taylor'},
  {id:'k2-polar',title:'Parametrik dan polar',minutes:32,lead:'Beberapa lintasan lebih mudah dinyatakan dengan parameter waktu atau jarak dan sudut daripada y sebagai fungsi x.',topics:[
   ['Persamaan parametrik','Kurva diberikan oleh x(t), y(t). Nilai t yang sama menentukan satu titik; arah kurva mengikuti pertambahan t.'],
   ['Turunan parametrik','Jika dx/dt≠0, dy/dx=(dy/dt)/(dx/dt). Panjang busur adalah ∫√[(dx/dt)²+(dy/dt)²]dt.'],
   ['Koordinat polar','Titik dinyatakan sebagai (r,θ) dengan x=r cosθ dan y=r sinθ. Satu titik dapat punya lebih dari satu representasi polar.'],
   ['Grafik polar','r(θ) menggambarkan jarak dari kutub untuk setiap sudut. Nilai r negatif memindahkan titik ke arah berlawanan.'],
   ['Luas polar','Luas sektor kecil sekitar ½r²dθ, sehingga A=½∫αᵝr(θ)²dθ untuk daerah yang disapu sekali.']
  ],formulaIds:['param-derivative','polar-area'],worked:['Lingkaran berjari-jari 2 dapat ditulis x(t)=2cos t, y(t)=2sin t, 0≤t≤2π.','Turunan dx/dt=−2sin t dan dy/dt=2cos t.','Kelajuan sepanjang lintasan √(4sin²t+4cos²t)=2. Panjang satu putaran ∫₀²π2dt=4π.'],check:{question:'Untuk r=2 pada 0≤θ≤π, berapa luas sektor? Gunakan π≈3,14159.',answer:6.28318,tolerance:.001,solution:'A=½∫₀π4dθ=2π≈6,28318.'},lab:'polar'},
  {id:'k2-diferensial',title:'Persamaan diferensial awal',minutes:35,lead:'Persamaan diferensial menghubungkan suatu besaran dengan laju perubahannya.',topics:[
   ['Persamaan terpisah','Jika dy/dx=g(x)h(y), pisahkan dy/h(y)=g(x)dx pada daerah h(y)≠0; periksa solusi kesetimbangan yang mungkin hilang.'],
   ['Pertumbuhan dan peluruhan','Model dy/dt=ky memiliki solusi y(t)=y₀eᵏᵗ. k positif memberi pertumbuhan, k negatif peluruhan.'],
   ['Masalah nilai awal','Nilai y(t₀) menentukan konstanta solusi dari keluarga kurva. Kondisi awal harus diterapkan setelah integrasi.'],
   ['Pendinginan Newton','dT/dt=−k(T−Tₐ) untuk lingkungan bersuhu tetap Tₐ dan k>0; perbedaan suhu menyusut eksponensial.'],
   ['Aplikasi teknik','Model sederhana ini dipakai untuk pendinginan, pengisian atau peluruhan, dan proses lain saat laju sebanding dengan keadaan.']
  ],formulaIds:['growth','cooling'],worked:['Selesaikan dy/dt=0,1y dengan y(0)=5.','Pisahkan dy/y=0,1dt lalu integrasikan: ln|y|=0,1t+C.','Kondisi awal memberi y(t)=5e⁰·¹ᵗ. Setelah 10 satuan waktu, y(10)=5e≈13,59.'],check:{question:'Untuk y(t)=5e⁰·¹ᵗ, berapa y(0)?',answer:5,solution:'e⁰=1, sehingga y(0)=5.'},lab:'peluruhan'}
 ]}
]
pathways.push({id:'fisika-teknik',title:'Fisika Teknik',subtitle:'Gerak, energi, fluida, listrik, dan cahaya',source:'https://openstax.org/details/books/university-physics-volume-1',chapters:[
 {id:'f-gerak',title:'Besaran, vektor, dan gerak',minutes:38,lead:'Fisika dimulai dari pengukuran yang jelas dan model gerak yang memisahkan arah horizontal serta vertikal.',topics:[
  ['Besaran fisika dan SI','Panjang memakai meter, massa kilogram, waktu sekon. Satuan turunan harus konsisten; angka tanpa satuan sering tidak cukup untuk menyatakan hasil fisika.'],
  ['Analisis dimensi','Kedua sisi persamaan harus memiliki dimensi sama. Kecepatan berdimensi L/T dan percepatan L/T²; pemeriksaan ini membantu menemukan rumus keliru.'],
  ['Skalar dan vektor','Skalar memiliki besar; vektor memiliki besar dan arah. Komponen vektor dijumlahkan per sumbu sebelum besarnya dihitung.'],
  ['Gerak satu dan dua dimensi','Pada percepatan konstan, v=v₀+at dan Δx=v₀t+½at². Pada dua dimensi, terapkan persamaan pada tiap sumbu.'],
  ['Gerak peluru','Tanpa hambatan udara, vₓ konstan sementara vᵧ berubah oleh gravitasi. Waktu terbang dan jangkauan sederhana mengasumsikan tinggi awal sama dengan tinggi akhir.']
 ],formulaIds:['phys-velocity','phys-position','phys-projectile'],worked:['Benda mulai dari diam dengan percepatan konstan 3 m/s² selama 4 s.','v=v₀+at=0+3(4)=12 m/s.','Perpindahan Δx=v₀t+½at²=½(3)(4²)=24 m.'],check:{question:'Dari diam, percepatan 2 m/s² selama 5 s memberi kecepatan akhir berapa m/s?',answer:10,solution:'v=v₀+at=0+2(5)=10 m/s.'},lab:'proyektil'},
 {id:'f-gaya',title:'Gaya, kerja, dan momentum',minutes:42,lead:'Gaya mengubah momentum, sementara kerja memindahkan energi. Keduanya memberi cara berbeda untuk menelaah gerak.',topics:[
  ['Hukum Newton','Hukum II menyatakan ΣF=ma untuk massa tetap pada kerangka inersial. Hukum III memasangkan gaya yang bekerja pada dua benda berbeda.'],
  ['Gesekan dan bidang miring','Gesekan kinetik ideal sering dimodelkan fₖ=μₖN, berlawanan arah gerak relatif. Pada bidang miring, uraikan gaya berat menjadi komponen sejajar dan tegak lurus bidang.'],
  ['Usaha, energi, daya','Usaha W=F·d untuk gaya konstan adalah hasil kali titik. Energi kinetik ½mv² dan daya P=W/Δt; energi mekanik kekal jika gaya nonkonservatif diabaikan.'],
  ['Momentum dan tumbukan','Momentum p=mv adalah vektor. Dalam sistem terisolasi, momentum total kekal, termasuk pada tumbukan tidak lenting; energi kinetik tidak selalu kekal.']
 ],formulaIds:['phys-newton','phys-work','phys-momentum'],worked:['Troli 4 kg didorong 20 N ke kanan; gesekan kinetik 4 N ke kiri.','Gaya resultan 20−4=16 N ke kanan.','Percepatan a=ΣF/m=16/4=4 m/s² ke kanan.'],check:{question:'Gaya 20 N ke kanan dan gesekan 4 N ke kiri pada massa 4 kg menghasilkan percepatan berapa m/s²?',answer:4,solution:'ΣF=16 N dan a=16/4=4 m/s².'},lab:'newton'},
 {id:'f-rotasi',title:'Rotasi, gravitasi, dan osilasi',minutes:39,lead:'Gerak melingkar dan berulang memerlukan konsep sudut, torsi, dan gaya pemulih.',topics:[
  ['Gerak rotasi','Sudut dalam radian, kecepatan sudut ω=dθ/dt, dan percepatan sudut α=dω/dt. Untuk rotasi sumbu tetap, τₙₑₜ=Iα.'],
  ['Torsi dan kesetimbangan','Torsi τ=rF sinθ. Benda tegar setimbang jika jumlah gaya dan jumlah torsi keduanya nol.'],
  ['Gravitasi','Dua massa saling tarik dengan F=Gm₁m₂/r² untuk massa titik atau benda sferis pada jarak pusat r.'],
  ['Osilasi harmonik sederhana','Pada pegas ideal, F=−kx dan ω=√(k/m). Solusi x(t)=A cos(ωt+φ) jika redaman diabaikan.']
 ],formulaIds:['phys-torque','phys-gravity','phys-shm'],worked:['Pegas ideal k=200 N/m menarik massa 2 kg tanpa redaman.','Frekuensi sudut ω=√(k/m)=√(200/2)=10 rad/s.','Periodenya T=2π/ω≈0,628 s.'],check:{question:'Untuk k=200 N/m dan m=2 kg, frekuensi sudut ω berapa rad/s?',answer:10,solution:'ω=√(k/m)=√100=10 rad/s.'},lab:'osilasi'},
 {id:'f-termal',source:'https://openstax.org/details/books/university-physics-volume-2',title:'Gelombang, fluida, dan termal',minutes:43,lead:'Energi dapat merambat sebagai gelombang, tersimpan dalam fluida, dan berpindah sebagai kalor.',topics:[
  ['Gelombang mekanik dan bunyi','Gelombang memerlukan medium; cepat rambat v=fλ. Bunyi di udara merupakan gelombang longitudinal, dan frekuensinya menentukan tinggi nada.'],
  ['Fluida','Tekanan p=F/A dan tekanan hidrostatis tambahan ρgh untuk fluida diam berdensitas konstan. Gaya apung sama dengan berat fluida yang dipindahkan.'],
  ['Suhu dan kalor','Suhu mengukur keadaan termal, sedangkan kalor adalah energi berpindah karena beda suhu. Untuk perubahan suhu tanpa perubahan fase, Q=mcΔT.'],
  ['Termodinamika','Hukum I: ΔU=Q−W jika W adalah kerja oleh sistem. Pilih konvensi tanda dan batas sistem dengan jelas.']
 ],formulaIds:['phys-wave','phys-hydro','phys-heat','phys-firstlaw'],worked:['Gelombang pada tali memiliki frekuensi 5 Hz dan panjang gelombang 0,8 m.','Cepat rambat v=fλ=(5 s⁻¹)(0,8 m)=4 m/s.','Nilai ini berlaku untuk medium dan kondisi tali yang sedang dimodelkan.'],check:{question:'Frekuensi 5 Hz dan panjang gelombang 0,8 m memberi cepat rambat berapa m/s?',answer:4,solution:'v=fλ=5×0,8=4 m/s.'},lab:'gelombang'},
 {id:'f-listrik',source:'https://openstax.org/details/books/university-physics-volume-2',title:'Elektrostatika dan rangkaian DC',minutes:42,lead:'Muatan dan potensial menjelaskan sumber gaya listrik; arus serta hambatan menentukan perilaku rangkaian.',topics:[
  ['Elektrostatika','Muatan sejenis tolak-menolak, berlainan jenis tarik-menarik. Hukum Coulomb berlaku untuk muatan titik diam pada jarak r.'],
  ['Potensial dan kapasitansi','Potensial listrik adalah energi potensial per satuan muatan. Kapasitor ideal memenuhi C=Q/V dan menyimpan energi ½CV².'],
  ['Arus dan hambatan','Arus I=dQ/dt. Pada resistor ohmik pada kondisi tetap, V=IR. Resistivitas dan geometri memengaruhi hambatan.'],
  ['Rangkaian DC','Hambatan seri dijumlahkan. Untuk paralel, jumlah kebalikan hambatan sama dengan kebalikan hambatan ekuivalen; hukum Kirchhoff menjaga muatan dan energi.']
 ],formulaIds:['phys-coulomb','phys-capacitance','phys-ohm','phys-series'],worked:['Dua resistor 3 Ω dan 6 Ω disusun seri pada baterai ideal 18 V.','Hambatan ekuivalen R=3+6=9 Ω.','Arus yang sama melewati keduanya: I=V/R=18/9=2 A.'],check:{question:'Resistor seri 3 Ω dan 6 Ω pada 18 V menghasilkan arus berapa A?',answer:2,solution:'R total=9 Ω dan I=18/9=2 A.'},lab:'ohm'},
 {id:'f-magnet-optik',source:'https://openstax.org/details/books/university-physics-volume-2',title:'Magnet, induksi, dan optik',minutes:38,lead:'Medan magnet dan perubahan fluks menghubungkan mekanika dengan listrik; cahaya dapat dimodelkan dengan sinar pada pendekatan geometri.',topics:[
  ['Magnetisme','Gaya magnet pada muatan bergerak F=qv×B; besarnya |q|vB sinθ. Gaya tegak lurus kecepatan tidak melakukan kerja pada partikel titik.'],
  ['Induksi elektromagnetik','GGL induksi ε=−N dΦᴮ/dt. Tanda negatif menyatakan arah yang menentang perubahan fluks menurut hukum Lenz.'],
  ['Optik awal','Pada lensa tipis dalam pendekatan paraaksial, 1/f=1/dₒ+1/dᵢ. Tanda jarak mengikuti konvensi yang dipilih.'],
  ['Aplikasi teknik','Induksi menjadi dasar generator; model lensa membantu rancangan sensor optik. Hasil ideal perlu diuji terhadap kerugian dan aberasi nyata.']
 ],formulaIds:['phys-magnetic','phys-faraday','phys-lens'],worked:['Sebuah lensa konvergen ideal memiliki f=10 cm dan benda pada dₒ=20 cm.','1/dᵢ=1/f−1/dₒ=1/10−1/20=1/20 cm⁻¹.','Jadi dᵢ=20 cm, bayangan nyata pada sisi lain lensa menurut konvensi ini.'],check:{question:'Lensa ideal f=10 cm dengan benda 20 cm di depannya menghasilkan jarak bayangan berapa cm?',answer:20,solution:'1/dᵢ=1/10−1/20=1/20, maka dᵢ=20 cm.'},lab:'optik'}
]})

export const pathwayFormulas=[
 {id:'domain-log',name:'Domain logaritma',chapter:'k1-fondasi',text:'ln x terdefinisi untuk x > 0',assumptions:'Argumen logaritma real harus positif.',example:'ln(x−2) memerlukan x>2.',application:'Menentukan domain model pertumbuhan.'},
 {id:'composition',name:'Komposisi fungsi',chapter:'k1-fondasi',text:'(f∘g)(x) = f(g(x))',assumptions:'x harus berada di domain g dan g(x) di domain f.',example:'f(u)=u², g(x)=x+1 menghasilkan (f∘g)(x)=(x+1)².',application:'Menggabungkan beberapa model sistem.'},
 {id:'lim-sinx',name:'Limit sinus dasar',chapter:'k1-limit',text:'limₓ→₀ sin x / x = 1',assumptions:'x dalam radian; x mendekati 0 dan x≠0.',example:'limₓ→₀ sin(3x)/x=3.',application:'Pendekatan sudut kecil pada getaran.'},
 {id:'lim-cosx',name:'Limit kosinus dasar',chapter:'k1-limit',text:'limₓ→₀ (1−cos x)/x² = 1/2',assumptions:'x dalam radian; x mendekati 0 dan x≠0.',example:'limₓ→₀ (1−cos 2x)/x²=2.',application:'Pendekatan sudut kecil pada geometri.'},
 {id:'deriv-def',name:'Definisi turunan',chapter:'k1-turunan',text:'f′(x)=limₕ→₀ [f(x+h)−f(x)]/h',assumptions:'Limit harus ada dan berhingga.',example:'Untuk f(x)=x², hasilnya f′(x)=2x.',application:'Laju sesaat posisi terhadap waktu.'},
 {id:'product-rule',name:'Aturan hasil kali',chapter:'k1-turunan',text:'(fg)′=f′g+fg′',assumptions:'f dan g terdiferensialkan.',example:'d(x sin x)/dx=sin x+x cos x.',application:'Menurunkan hasil kali besaran yang berubah.'},
 {id:'quotient-rule',name:'Aturan hasil bagi',chapter:'k1-turunan',text:'(f/g)′=(gf′−fg′)/g²',assumptions:'f dan g terdiferensialkan; g(x)≠0.',example:'d(x/(x+1))/dx=1/(x+1)².',application:'Laju perubahan rasio dua sinyal.'},
 {id:'chain-rule',name:'Aturan rantai',chapter:'k1-turunan',text:'[f(g(x))]′=f′(g(x))g′(x)',assumptions:'g terdiferensialkan dan f terdiferensialkan di g(x).',example:'d(sin x²)/dx=2x cos x².',application:'Model dengan variabel perantara.'},
 {id:'deriv-sin',name:'Turunan sinus',chapter:'k1-turunan',text:'d(sin x)/dx=cos x',assumptions:'x dalam radian.',example:'d(sin 2x)/dx=2cos 2x.',application:'Kecepatan pada osilasi harmonik.'},
 {id:'deriv-exp',name:'Turunan eksponensial',chapter:'k1-turunan',text:'d(eˣ)/dx=eˣ',assumptions:'x real.',example:'d(e²ˣ)/dx=2e²ˣ.',application:'Laju proses pertumbuhan.'},
 {id:'linear-approx',name:'Pendekatan linear',chapter:'k1-aplikasi',text:'f(x)≈f(a)+f′(a)(x−a)',assumptions:'f terdiferensialkan dekat a; x dekat a.',example:'√4,1≈2+(0,1)/4=2,025.',application:'Perkiraan cepat dan analisis galat sensor.'},
 {id:'lhopital',name:"Aturan L'Hôpital",chapter:'k1-aplikasi',text:'lim f/g = lim f′/g′',assumptions:'Bentuk awal 0/0 atau ±∞/±∞; f,g terdiferensialkan dekat titik; g′≠0; limit rasio turunan ada atau ±∞.',example:'limₓ→₀ sin x/x=lim cos x/1=1.',application:'Mengevaluasi rasio model dekat titik singular.'},
 {id:'integral-power',name:'Integral pangkat',chapter:'k1-integral',text:'∫xⁿ dx=xⁿ⁺¹/(n+1)+C',assumptions:'n≠−1; berlaku pada interval domain real yang sesuai.',example:'∫x²dx=x³/3+C.',application:'Akumulasi laju berpangkat.'},
 {id:'integral-log',name:'Integral 1/x',chapter:'k1-integral',text:'∫(1/x)dx=ln|x|+C',assumptions:'x≠0; konstanta dapat berbeda pada interval positif dan negatif.',example:'∫₁ᵉ(1/x)dx=1.',application:'Model skala logaritmik.'},
 {id:'ftc',name:'Teorema dasar kalkulus',chapter:'k1-integral',text:'∫ₐᵇ f(x)dx=F(b)−F(a)',assumptions:'f kontinu pada [a,b] dan F′=f.',example:'∫₀²2x dx=4.',application:'Menghitung perpindahan dari kecepatan.'},
 {id:'integration-parts',name:'Integrasi parsial',chapter:'k2-teknik',text:'∫u dv=uv−∫v du',assumptions:'u dan v terdiferensialkan pada interval terkait.',example:'∫x eˣdx=(x−1)eˣ+C.',application:'Integral produk fungsi dalam kerja dan energi.'},
 {id:'trapezoid',name:'Aturan trapesium satu panel',chapter:'k2-teknik',text:'∫ₐᵇf(x)dx≈(b−a)[f(a)+f(b)]/2',assumptions:'f kontinu; galat dapat dibatasi bila f″ terbatas.',example:'∫₀¹x²dx≈(1)(0+1)/2=0,5; nilai tepat 1/3.',application:'Integrasi data pengukuran diskret.'},
 {id:'simpson',name:'Aturan Simpson 1/3',chapter:'k2-teknik',text:'∫ₐᵇf(x)dx≈(b−a)[f(a)+4f((a+b)/2)+f(b)]/6',assumptions:'f cukup mulus; untuk komposit, jumlah subinterval harus genap.',example:'Untuk f(x)=x² pada [0,2], hasil 8/3 tepat.',application:'Integrasi numerik sinyal yang mulus.'},
 {id:'area-between',name:'Luas antar kurva',chapter:'k2-aplikasi',text:'A=∫ₐᵇ[f(x)−g(x)]dx',assumptions:'f(x)≥g(x) pada [a,b]; jika berpotongan, pecah interval.',example:'Antara 2x dan x² pada [0,2], A=4/3.',application:'Luas penampang desain.'},
 {id:'washer',name:'Volume metode cincin',chapter:'k2-aplikasi',text:'V=π∫ₐᵇ[R(x)²−r(x)²]dx',assumptions:'R≥r≥0; irisan tegak lurus sumbu putar.',example:'Putar y=x pada [0,1] terhadap sumbu x: V=π/3.',application:'Volume komponen putar berongga.'},
 {id:'shell',name:'Volume metode kulit',chapter:'k2-aplikasi',text:'V=2π∫ₐᵇr(x)h(x)dx',assumptions:'r,h≥0; irisan sejajar sumbu putar.',example:'Putar daerah di bawah y=x pada [0,1] terhadap sumbu y: V=2π/3.',application:'Volume benda hasil pemesinan putar.'},
 {id:'average-value',name:'Nilai rata-rata fungsi',chapter:'k2-aplikasi',text:'fᵣₐₜₐ=(1/(b−a))∫ₐᵇf(x)dx',assumptions:'f terintegralkan pada [a,b], a<b.',example:'Rata-rata f(x)=x pada [0,2] adalah 1.',application:'Rata-rata suhu atau beban sepanjang waktu.'},
 {id:'geometric-series',name:'Jumlah deret geometri',chapter:'k2-deret',text:'Σₙ₌₀∞ arⁿ=a/(1−r)',assumptions:'|r|<1.',example:'Σₙ₌₀∞(1/2)ⁿ=2.',application:'Penjumlahan respons berulang yang meredam.'},
 {id:'exp-series',name:'Deret Maclaurin eksponensial',chapter:'k2-deret',text:'eˣ=Σₙ₌₀∞xⁿ/n!',assumptions:'Konvergen untuk seluruh x real.',example:'e≈1+1+1/2+1/6+…',application:'Pendekatan numerik proses eksponensial.'},
 {id:'sin-series',name:'Deret Maclaurin sinus',chapter:'k2-deret',text:'sin x=x−x³/3!+x⁵/5!−…',assumptions:'x dalam radian; konvergen untuk seluruh x real.',example:'Untuk x kecil, sin x≈x.',application:'Pendekatan sudut kecil pada getaran.'},
 {id:'param-derivative',name:'Turunan kurva parametrik',chapter:'k2-polar',text:'dy/dx=(dy/dt)/(dx/dt)',assumptions:'dx/dt≠0 dan kedua turunan ada.',example:'x=t²,y=t³ memberi dy/dx=3t/2 untuk t≠0.',application:'Kemiringan lintasan robot.'},
 {id:'polar-area',name:'Luas daerah polar',chapter:'k2-polar',text:'A=½∫αᵝ r(θ)²dθ',assumptions:'Daerah disapu sekali; θ dalam radian.',example:'r=2, 0≤θ≤π memberi A=2π.',application:'Luas pola radial.'},
 {id:'growth',name:'Pertumbuhan eksponensial',chapter:'k2-diferensial',text:'dy/dt=ky ⇒ y(t)=y₀eᵏᵗ',assumptions:'k konstan; nilai awal y(0)=y₀.',example:'y₀=5,k=0,1 memberi y(10)=5e.',application:'Model pertumbuhan atau peluruhan sederhana.'},
 {id:'cooling',name:'Pendinginan Newton',chapter:'k2-diferensial',text:'T(t)=Tₐ+(T₀−Tₐ)e⁻ᵏᵗ',assumptions:'Tₐ dan k>0 konstan; perpindahan panas dimodelkan linear.',example:'Selisih suhu terhadap lingkungan mengecil secara eksponensial.',application:'Perkiraan waktu pendinginan komponen.'},
 {id:'phys-velocity',name:'Kecepatan percepatan konstan',chapter:'f-gerak',text:'v=v₀+at',assumptions:'Percepatan a konstan pada interval waktu; satuan SI.',example:'v₀=0, a=2 m/s², t=5 s memberi v=10 m/s.',application:'Gerak lurus kendaraan pada model sederhana.'},
 {id:'phys-position',name:'Perpindahan percepatan konstan',chapter:'f-gerak',text:'Δx=v₀t+½at²',assumptions:'Percepatan konstan; pilih arah positif.',example:'Dari diam, a=2 m/s² selama 5 s memberi Δx=25 m.',application:'Perkiraan jarak pengereman ideal.'},
 {id:'phys-projectile',name:'Posisi gerak peluru ideal',chapter:'f-gerak',text:'x=v₀cosθ·t; y=v₀sinθ·t−½gt²',assumptions:'Tanpa hambatan udara; g konstan; y awal nol.',example:'v₀=20 m/s, θ=30°, g=10 m/s² memberi tinggi puncak 5 m.',application:'Perkiraan lintasan awal proyektil.'},
 {id:'phys-newton',name:'Hukum II Newton',chapter:'f-gaya',text:'ΣF=ma',assumptions:'Kerangka inersial dan massa tetap; gaya dijumlahkan sebagai vektor.',example:'ΣF=16 N pada 4 kg memberi a=4 m/s².',application:'Merancang gaya aktuator.'},
 {id:'phys-work',name:'Usaha gaya konstan',chapter:'f-gaya',text:'W=Fd cosθ',assumptions:'Gaya konstan sepanjang perpindahan d; θ sudut antara F dan d.',example:'10 N searah perpindahan 2 m memberi W=20 J.',application:'Energi pemindahan beban.'},
 {id:'phys-momentum',name:'Momentum linear',chapter:'f-gaya',text:'p=mv',assumptions:'Massa tetap; kecepatan relatif terhadap kerangka acuan yang dipilih.',example:'Massa 2 kg dengan v=3 m/s memiliki p=6 kg·m/s.',application:'Analisis tumbukan.'},
 {id:'phys-torque',name:'Besar torsi',chapter:'f-rotasi',text:'τ=rF sinθ',assumptions:'r jarak dari poros; θ sudut antara lengan dan gaya.',example:'r=0,2 m, F=10 N tegak lurus memberi τ=2 N·m.',application:'Desain tuas dan poros.'},
 {id:'phys-gravity',name:'Gravitasi Newton',chapter:'f-rotasi',text:'F=Gm₁m₂/r²',assumptions:'Massa titik atau benda sferis; r jarak pusat; model Newton.',example:'Gaya berkurang menjadi seperempat jika r digandakan.',application:'Perkiraan orbit dan gaya tarik.'},
 {id:'phys-shm',name:'Frekuensi sudut pegas',chapter:'f-rotasi',text:'ω=√(k/m)',assumptions:'Pegas ideal, massa titik, tanpa redaman, k>0 dan m>0.',example:'k=200 N/m dan m=2 kg memberi ω=10 rad/s.',application:'Desain isolator getaran sederhana.'},
 {id:'phys-wave',name:'Cepat rambat gelombang',chapter:'f-termal',text:'v=fλ',assumptions:'Gelombang periodik pada medium yang sama.',example:'f=5 Hz, λ=0,8 m memberi v=4 m/s.',application:'Analisis gelombang pada tali atau bunyi.'},
 {id:'phys-hydro',name:'Tekanan hidrostatis',chapter:'f-termal',text:'p=p₀+ρgh',assumptions:'Fluida diam, ρ dan g konstan; h kedalaman dari permukaan.',example:'Tambahan tekanan air pada 2 m sekitar 19,6 kPa untuk ρ≈1000 kg/m³.',application:'Desain dinding tangki.'},
 {id:'phys-heat',name:'Kalor sensibel',chapter:'f-termal',text:'Q=mcΔT',assumptions:'Tidak ada perubahan fase; c dianggap konstan pada rentang suhu.',example:'m=1 kg, c=4200 J/(kg·K), ΔT=2 K memberi Q=8400 J.',application:'Perhitungan pemanasan komponen.'},
 {id:'phys-firstlaw',name:'Hukum I termodinamika',chapter:'f-termal',text:'ΔU=Q−W',assumptions:'W positif bila kerja dilakukan oleh sistem; tentukan batas sistem.',example:'Q=100 J dan W=30 J memberi ΔU=70 J.',application:'Neraca energi mesin kalor.'},
 {id:'phys-coulomb',name:'Gaya Coulomb',chapter:'f-listrik',text:'F=k|q₁q₂|/r²',assumptions:'Muatan titik diam; r>0; medium menentukan k.',example:'Jika jarak digandakan, gaya menjadi seperempat.',application:'Perkiraan gaya elektrostatik.'},
 {id:'phys-capacitance',name:'Kapasitansi',chapter:'f-listrik',text:'C=Q/V',assumptions:'V beda potensial pada kapasitor; V≠0 untuk rasio langsung.',example:'Q=2 μC pada 1 V memberi C=2 μF.',application:'Penyimpanan energi listrik.'},
 {id:'phys-ohm',name:'Hukum Ohm',chapter:'f-listrik',text:'V=IR',assumptions:'Elemen ohmik pada kondisi hambatan R tetap.',example:'I=2 A dan R=6 Ω memberi V=12 V.',application:'Analisis rangkaian DC.'},
 {id:'phys-series',name:'Hambatan seri',chapter:'f-listrik',text:'Rₑₖ=R₁+R₂+…',assumptions:'Komponen ideal tersusun seri sehingga arus sama.',example:'3 Ω dan 6 Ω seri memberi 9 Ω.',application:'Menyederhanakan rangkaian.'},
 {id:'phys-magnetic',name:'Gaya magnet pada muatan',chapter:'f-magnet-optik',text:'|F|=|q|vB sinθ',assumptions:'Muatan bergerak pada medan B; θ sudut v terhadap B.',example:'Jika v sejajar B, gaya magnet nol.',application:'Pembelokan partikel bermuatan.'},
 {id:'phys-faraday',name:'Hukum Faraday',chapter:'f-magnet-optik',text:'ε=−N dΦᴮ/dt',assumptions:'N lilitan; fluks terdefinisi pada tiap lilitan; tanda mengikuti orientasi pilihan.',example:'N=10, perubahan fluks 0,2 Wb dalam 1 s memberi besar GGL 2 V.',application:'Generator dan transformator.'},
 {id:'phys-lens',name:'Persamaan lensa tipis',chapter:'f-magnet-optik',text:'1/f=1/dₒ+1/dᵢ',assumptions:'Lensa tipis, sinar paraaksial, konvensi tanda konsisten.',example:'f=10 cm dan dₒ=20 cm memberi dᵢ=20 cm.',application:'Sensor dan sistem pencitraan.'},

]
export const chapterById=id=>pathways.flatMap(p=>p.chapters.map(ch=>({...ch,pathway:p}))).find(ch=>ch.id===id)
