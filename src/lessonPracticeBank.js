// Soal tambahan deterministik. Setiap materi memakai soal lama di awal,
// lalu dilengkapi hingga sepuluh soal dengan variasi konsep dan perhitungan.
const N=(question,answer,explanation,tolerance=1e-6)=>({type:'number',question,answer,explanation,tolerance})
const C=(question,options,answer,explanation)=>({type:'choice',question,options,answer,explanation})
const fmt=n=>Number(n.toFixed(6))
const bank={
  'fungsi-kuadrat':()=>[
    ...[4,6,8,10].map(b=>N(`Untuk f(x)=x²−${b}x+3, berapa koordinat x titik puncaknya?`,b/2,`Sumbu simetri x=−b/(2a)=${b}/2=${b/2}.`)),
    ...[2,3,4].map(x=>N(`Jika f(x)=x²−2x+1, berapa f(${x})?`,(x-1)**2,`f(${x})=(${x}−1)²=${(x-1)**2}.`)),
    N('Berapa diskriminan x²−4x+4=0?',0,'D=b²−4ac=16−16=0.'),
    C('Jika koefisien x² negatif, parabola membuka ke arah mana?',['Atas','Bawah','Kanan','Kiri'],1,'Tanda a<0 membuat parabola membuka ke bawah.'),
    N('Berapa jumlah akar x²−5x+6=0?',5,'Menurut Vieta, jumlah akar =−b/a=5.')
  ],
  'vektor-dasar':()=>[
    ...[[3,4],[8,15],[7,24],[9,12]].map(([x,y])=>N(`Berapa panjang vektor (${x},${y})?`,Math.hypot(x,y),`|v|=√(${x}²+${y}²)=${Math.hypot(x,y)}.`)),
    ...[[2,3,4,5],[-1,6,3,-2]].map(([a,b,c,d])=>N(`Komponen x dari (${a},${b})+(${c},${d}) adalah...`,a+c,`Jumlahkan komponen x: ${a}+(${c})=${a+c}.`)),
    N('Berapa hasil kali titik (2,3)·(4,−1)?',5,'2·4+3·(−1)=5.'),
    N('Jika v=(3,−2), berapa komponen y dari 4v?',-8,'Kalikan komponen y dengan 4: 4(−2)=−8.'),
    C('Besaran manakah yang merupakan vektor?',['Massa','Suhu','Perpindahan','Energi'],2,'Perpindahan memiliki besar dan arah.')
  ],
  'persamaan-linear':()=>[
    ...[[3,2,14],[4,-3,17],[5,7,32],[7,-1,20],[2,9,25]].map(([a,b,c])=>N(`Selesaikan ${a}x${b<0?b:`+${b}`}=${c}. Berapa x?`,(c-b)/a,`${a}x=${c-b}, jadi x=(${c-b})/${a}=${(c-b)/a}.`)),
    ...[[2,3,11],[3,-2,13]].map(([a,b,c])=>N(`Untuk ${a}x${b<0?b:`+${b}`}≤${c}, berapa batas kanan x?`,(c-b)/a,`Karena ${a}>0, x≤(${c-b})/${a}=${(c-b)/a}.`)),
    C('Saat kedua sisi pertidaksamaan dibagi −2, apa yang terjadi pada tanda < ?',['Tetap <','Berubah menjadi >','Berubah menjadi =','Hilang'],1,'Pembagian oleh bilangan negatif membalik arah pertidaksamaan.'),
    C('Interval x>3 ditulis sebagai...',['[3,∞)','(3,∞)','(−∞,3]','(−∞,3)'],1,'Batas 3 tidak termasuk karena tanda > ketat.')
  ],
  'trigonometri-sudut':()=>[
    ...[[270,-1],[90,1],[0,0],[150,.5]].map(([d,a])=>N(`Berapa sin ${d}°?`,a,`Nilai sinus sudut istimewa ${d}° adalah ${a}.`)),
    N('Berapa cos 60°?',.5,'cos 60°=1/2.'),N('Berapa cos 0°?',1,'cos 0°=1.'),
    N('Vektor panjang 12 membentuk sudut 30°. Berapa komponen vertikalnya?',6,'vᵧ=12 sin 30°=6.'),
    N('Berapa tan 45°?',1,'tan 45°=sin45°/cos45°=1.'),
    C('Fungsi apa yang memberi komponen horizontal vektor berbesar v dan sudut θ dari sumbu x?',['v sin θ','v cos θ','v tan θ','v/θ'],1,'Komponen horizontal adalah v cos θ.')
  ],
  'eksponen-logaritma':()=>[
    ...[3,4,6,7].map(p=>N(`Berapa log₂(${2**p})?`,p,`Karena 2^${p}=${2**p}, log₂(${2**p})=${p}.`)),
    ...[2,3].map(p=>N(`Jika 3^x=${3**p}, berapa x?`,p,`Samakan pangkat dengan basis 3: x=${p}.`)),
    N('Berapa ln(e⁴)?',4,'ln dan eksponensial basis e adalah fungsi invers.'),
    N('Berapa 2³·2²?',32,'Jumlahkan pangkat: 2³·2²=2⁵=32.'),
    C('Domain ln x pada bilangan real adalah...',['x≥0','x>0','Semua x real','x≠1'],1,'Logaritma natural hanya terdefinisi untuk argumen positif.')
  ],
  'matriks-linear':()=>[
    ...[[2,1,3,4],[3,2,1,5],[4,1,2,3],[5,2,3,2]].map(([a,b,c,d])=>N(`Berapa determinan matriks [[${a},${b}],[${c},${d}]]?`,a*d-b*c,`det=ad−bc=${a}·${d}−${b}·${c}=${a*d-b*c}.`)),
    N('Elemen baris 1 kolom 2 dari [[2,7],[4,5]] adalah...',7,'Baris pertama adalah (2,7); kolom kedua bernilai 7.'),
    N('Komponen pertama dari [[1,2],[3,4]]·(2,1) adalah...',4,'Baris pertama: 1·2+2·1=4.'),
    N('Elemen baris 2 kolom 1 dari [[1,2],[3,4]]+[[5,6],[7,8]] adalah...',10,'Elemen tersebut 3+7=10.'),
    C('Kapan matriks persegi 2×2 memiliki invers?',['Determinan nol','Determinan tidak nol','Semua elemen positif','Diagonal sama'],1,'Matriks 2×2 invertibel jika determinannya tidak nol.'),
    C('Ukuran hasil kali A(2×3) dan B(3×4) adalah...',['2×4','3×3','4×2','Tidak terdefinisi'],0,'Dimensi dalam sama (3); dimensi luar menjadi 2×4.')
  ],
  'kompleks-dasar':()=>[
    ...[[3,4],[9,12],[8,15]].map(([a,b])=>N(`Berapa modulus ${a}+${b}i?`,Math.hypot(a,b),`|z|=√(${a}²+${b}²)=${Math.hypot(a,b)}.`)),
    N('Berapa bagian real dari (2+3i)+(4−i)?',6,'Bagian real 2+4=6.'),
    N('Berapa bagian imajiner dari (2+3i)+(4−i)?',2,'Koefisien i adalah 3−1=2.'),
    N('Berapa nilai real i⁴?',1,'i²=−1, sehingga i⁴=(−1)²=1.'),
    N('Berapa nilai real (2+i)(2−i)?',5,'Perkalian konjugat: 2²+1²=5.'),
    C('Konjugat 3−4i adalah...',['−3+4i','3+4i','−3−4i','4−3i'],1,'Konjugat membalik tanda bagian imajiner.'),
    C('Nilai i² adalah...',['1','0','−1','i'],2,'Definisi satuan imajiner ialah i²=−1.')
  ],
  'turunan-fungsi':()=>[
    ...[[2,3,1],[3,4,2],[4,1,3],[5,-2,1]].map(([a,b,x])=>N(`Jika f(x)=${a}x²${b<0?b:`+${b}`}x, berapa f′(${x})?`,2*a*x+b,`f′(x)=${2*a}x${b<0?b:`+${b}`}; f′(${x})=${2*a*x+b}.`)),
    ...[[2,3],[3,2]].map(([n,x])=>N(`Jika f(x)=x^${n}, berapa kemiringan garis singgung di x=${x}?`,n*x**(n-1),`f′(x)=${n}x^${n-1}; di x=${x} nilainya ${n*x**(n-1)}.`)),
    N('Untuk s(t)=t²+3t meter, berapa kecepatan saat t=2 s (m/s)?',7,'v(t)=s′(t)=2t+3; v(2)=7 m/s.'),
    N('Jika f(x)=7, berapa f′(5)?',0,'Turunan konstanta adalah nol.'),
    C('Secara geometri, f′(a) menyatakan...',['Luas daerah','Kemiringan garis singgung','Panjang busur','Nilai maksimum global'],1,'Turunan di titik adalah kemiringan garis singgung jika ada.')
  ],
  'integral-tentu':()=>[
    ...[1,2,3,4].map(b=>N(`Berapa ∫₀^${b} 2x dx?`,b*b,`Antiturunan 2x adalah x²; evaluasi ${b}²−0=${b*b}.`)),
    N('Berapa ∫₀² x² dx?',8/3,'Antiturunan x² adalah x³/3; (2³−0)/3=8/3.',1e-4),
    N('Berapa ∫₀³ 1 dx?',3,'Luas persegi panjang: tinggi 1, lebar 3.'),
    N('Berapa ∫₋₁¹ x dx?',0,'Fungsi ganjil pada interval simetris memiliki integral nol.'),
    N('Berapa ∫₀² (−2) dx?',-4,'Integral bertanda = (−2)·2=−4.'),
    C('Jika grafik f berada seluruhnya di bawah sumbu x, ∫f(x)dx pada interval itu...',['Positif','Negatif','Selalu nol','Tidak terdefinisi'],1,'Akumulasi bertanda di bawah sumbu x bernilai negatif.')
  ],
  'limit-kontinuitas':()=>[
    ...[1,2,3,4].map(a=>N(`Berapa lim x→${a} dari (x²−${a*a})/(x−${a})?`,2*a,`Faktorkan (x−${a})(x+${a}); limitnya ${a}+${a}=${2*a}.`)),
    ...[[2,3],[3,4]].map(([a,b])=>N(`Berapa lim x→${a} dari (2x+${b})?`,2*a+b,`Fungsi polinom kontinu; substitusi x=${a} memberi ${2*a+b}.`)),
    N('Berapa lim x→0 dari sin x / x (x dalam radian)?',1,'Limit trigonometri dasar dalam radian bernilai 1.'),
    C('Limit dua sisi di a ada jika...',['Limit kiri dan kanan sama','f(a)=0','Penyebut nol','Grafik selalu naik'],0,'Limit kiri dan kanan harus sama dan berhingga untuk limit dua sisi berhingga.'),
    C('Syarat kontinuitas di a adalah...',['f(a) tidak terdefinisi','lim x→a f(x)=f(a)','Limit kiri berbeda dari kanan','Turunan selalu nol'],1,'Fungsi kontinu jika f(a) ada dan sama dengan limit dua sisinya.')
  ],
  'aturan-rantai':()=>[
    ...[[2,1,2],[3,1,2],[2,2,3],[4,1,2]].map(([a,b,n])=>N(`Jika f(x)=(${a}x+${b})^${n}, berapa f′(1)?`,n*a*(a+b)**(n-1),`Aturan rantai: f′(x)=${n}(${a}x+${b})^${n-1}·${a}; di x=1 hasil ${n*a*(a+b)**(n-1)}.`)),
    N('Jika x²+y²=25 dan y>0, berapa dy/dx di (3,4)?',-.75,'Turunkan implisit: 2x+2y y′=0; y′=−x/y=−3/4.'),
    N('Jika y=(x²+1)², berapa y′ di x=1?',8,'y′=2(x²+1)·2x=4x(x²+1); di 1 hasil 8.'),
    C('Dalam turunan (g(x))³, faktor yang sering terlupa adalah...',['g′(x)','3','g(x)','Konstanta integrasi'],0,'Aturan rantai mengalikan turunan fungsi luar dengan g′(x).'),
    C('Turunan sin(2x) adalah...',['cos(2x)','2cos(2x)','−2cos(2x)','sin(2x)'],1,'Turunan luar sin adalah cos; turunan dalam 2x adalah 2.'),
    N('Jika y=e^{3x}, berapa y′ di x=0?',3,'Aturan rantai: y′=3e^{3x}; di x=0 hasil 3.')
  ],
  'optimasi-turunan':()=>[
    ...[[2,4],[3,6],[4,8],[5,10]].map(([a,b])=>N(`Fungsi f(x)=−x²+${b}x+${a} maksimum pada x berapa?`,b/2,`f′(x)=−2x+${b}=0, jadi x=${b/2}; f″=−2<0.`)),
    ...[12,16,20].map(p=>N(`Persegi panjang berkeliling ${p} cm memiliki luas maksimum saat tiap sisi berapa cm?`,p/4,`Luas maksimum untuk keliling tetap terjadi pada persegi; sisi=${p}/4=${p/4} cm.`)),
    C('Syarat perlu titik ekstrem interior pada fungsi yang dapat diturunkan adalah...',['f′(x)=0','f(x)=0','f″(x)=0','x=0'],0,'Pada ekstrem interior yang terdiferensialkan, turunan pertama nol.'),
    C('Jika f′ berubah dari positif ke negatif, titik tersebut adalah...',['Minimum lokal','Maksimum lokal','Titik tak kontinu','Asimtot'],1,'Fungsi naik lalu turun, jadi terjadi maksimum lokal.')
  ],
  'substitusi-integral':()=>[
    ...[1,2,3,4].map(a=>N(`Berapa ∫₀¹ 2x(x²+${a}) dx?`,a+.5,`Gunakan u=x²+${a}, du=2x dx. Batas u=${a} sampai ${a+1}; ∫u du=[u²/2]=${a+.5}.`)),
    ...[1,2,3].map(a=>N(`Berapa ∫₀¹ ${a}e^{${a}x} dx?`,Math.exp(a)-1,`Substitusi u=${a}x; integral =e^${a}−1≈${fmt(Math.exp(a)-1)}.`,1e-4)),
    N('Berapa ∫₀² 2x dx?',4,'Substitusi u=x² memberi batas 0 sampai 4; ∫du=4.'),
    C('Untuk ∫2x cos(x²)dx, substitusi yang tepat adalah...',['u=2x','u=x²','u=cos x','u=sin x'],1,'Turunan x² adalah 2x, tepat dengan faktor di integran.')
  ],
  'deret-geometri':()=>[
    ...[2,3,4,5].map(n=>N(`Berapa jumlah ${n} suku pertama 1+2+4+8+⋯?`,2**n-1,`Deret geometri dengan a=1 dan r=2: Sₙ=(2^${n}−1)/(2−1)=${2**n-1}.`)),
    ...[[8,.5],[12,.25]].map(([a,r])=>N(`Berapa jumlah deret tak hingga dengan suku pertama ${a} dan rasio ${r}?`,a/(1-r),`Karena |r|<1, S∞=a/(1−r)=${a}/(1−${r})=${a/(1-r)}.`)),
    N('Jika aₙ=3n+1, berapa suku ke-4?',13,'a₄=3·4+1=13.'),
    C('Deret geometri ∑ arⁿ konvergen jika...',['|r|<1','r>1','r=1','a=0 saja'],0,'Rasio mutlak kurang dari satu membuat suku mendekati nol cukup cepat.'),
    C('Jika suku aₙ tidak mendekati nol, maka ∑aₙ...',['Pasti konvergen','Pasti divergen','Pasti bernilai nol','Tidak dapat diuji'],1,'Syarat perlu konvergensi deret adalah suku aₙ→0.')
  ],
  'hukum-newton':()=>[
    ...[[18,3],[24,4],[35,5],[48,6]].map(([f,m])=>N(`Gaya resultan ${f} N bekerja pada massa ${m} kg. Berapa percepatannya (m/s²)?`,f/m,`a=ΣF/m=${f}/${m}=${f/m} m/s².`)),
    ...[[3,4],[5,2]].map(([m,a])=>N(`Benda ${m} kg dipercepat ${a} m/s². Berapa gaya resultannya (N)?`,m*a,`ΣF=ma=${m}·${a}=${m*a} N.`)),
    N('Gaya 20 N ke kanan dan gesekan 5 N ke kiri bekerja pada massa 3 kg. Berapa percepatan ke kanan (m/s²)?',5,'ΣF=20−5=15 N; a=15/3=5 m/s².'),
    C('Gaya yang dipakai dalam ΣF=ma adalah...',['Gaya terbesar saja','Jumlah vektor semua gaya','Berat saja','Gaya gesek saja'],1,'ΣF adalah gaya resultan.'),
    C('Satuan SI gaya adalah...',['kg·m/s²','kg·m/s','kg/s²','m/s²'],0,'Satu newton sama dengan satu kg·m/s².')
  ],
  'gerak-parabola':()=>[
    ...[20,30,40].map(v=>N(`Peluru diluncurkan ${v} m/s pada 30° tanpa hambatan udara. Berapa kecepatan awal vertikalnya (m/s)?`,v/2,`vᵧ₀=v₀ sin30°=${v}/2=${v/2} m/s.`)),
    ...[10,20,30].map(vy=>N(`Dengan vᵧ₀=${vy} m/s dan g=10 m/s², berapa waktu ke puncak (s)?`,vy/10,`Di puncak vᵧ=0; t=vᵧ₀/g=${vy}/10=${vy/10} s.`)),
    N('Dengan vᵧ₀=20 m/s dan g=10 m/s², berapa tinggi maksimum (m)?',20,'h=vᵧ₀²/(2g)=400/20=20 m.'),
    N('Dengan vᵧ₀=10 m/s dan g=10 m/s², berapa waktu total hingga kembali ke ketinggian awal (s)?',2,'Waktu total=2vᵧ₀/g=2 s, jika kembali ke tinggi awal.'),
    C('Tanpa hambatan udara, percepatan horizontal peluru adalah...',['g','−g','0','Bergantung massa'],2,'Komponen horizontal berkecepatan tetap, jadi aₓ=0.')
  ],
  'kinematika-satu-dimensi':()=>[
    ...[[2,3,4],[5,2,3],[0,4,5],[10,-2,3]].map(([v,a,t])=>N(`Jika v₀=${v} m/s, a=${a} m/s², t=${t} s, berapa v akhir (m/s)?`,v+a*t,`v=v₀+at=${v}+(${a})(${t})=${v+a*t} m/s.`)),
    ...[[0,2,4],[3,2,3],[5,-1,2]].map(([v,a,t])=>N(`Jika v₀=${v} m/s, a=${a} m/s², t=${t} s, berapa perpindahan (m)?`,v*t+.5*a*t*t,`Δx=v₀t+½at²=${v*t}+½(${a})(${t}²)=${v*t+.5*a*t*t} m.`)),
    N('Kecepatan berubah dari 4 menjadi 16 m/s dalam 3 s. Berapa percepatan tetapnya (m/s²)?',4,'a=(v−v₀)/t=(16−4)/3=4 m/s².'),
    C('Rumus v=v₀+at mengasumsikan...',['Percepatan konstan','Kecepatan konstan','Massa nol','Waktu nol'],0,'Persamaan ini berlaku untuk percepatan tetap.')
  ],
  'usaha-energi':()=>[
    ...[[2,3],[4,5],[1,8]].map(([m,v])=>N(`Benda ${m} kg bergerak ${v} m/s. Berapa energi kinetiknya (J)?`,.5*m*v*v,`Eₖ=½mv²=½(${m})(${v}²)=${.5*m*v*v} J.`)),
    ...[[2,3],[5,2]].map(([m,h])=>N(`Massa ${m} kg berada pada ketinggian ${h} m; ambil g=10 m/s². Berapa energi potensialnya (J)?`,m*10*h,`Eₚ=mgh=${m}·10·${h}=${m*10*h} J.`)),
    N('Gaya 12 N searah perpindahan 5 m. Berapa usaha (J)?',60,'W=Fs=12·5=60 J.'),
    N('Mesin melakukan usaha 120 J dalam 4 s. Berapa daya rata-ratanya (W)?',30,'P=W/t=120/4=30 W.'),
    C('Jika gaya tegak lurus perpindahan, usahanya...',['Maksimum','Nol','Selalu negatif','Sama dengan gaya'],1,'W=Fs cos90°=0.'),
    C('Dalam sistem ideal tanpa rugi, energi mekanik...',['Hilang','Tetap','Selalu bertambah','Sama dengan massa'],1,'Energi mekanik kekal jika hanya gaya konservatif yang bekerja.')
  ],
  'momentum-tumbukan':()=>[
    ...[[2,3],[4,5],[1,12],[6,2]].map(([m,v])=>N(`Massa ${m} kg bergerak ${v} m/s. Berapa momentumnya (kg·m/s)?`,m*v,`p=mv=${m}·${v}=${m*v} kg·m/s.`)),
    ...[[8,3],[15,2]].map(([f,t])=>N(`Gaya rata-rata ${f} N bekerja selama ${t} s. Berapa impulsnya (N·s)?`,f*t,`J=FΔt=${f}·${t}=${f*t} N·s.`)),
    N('Dua benda identik: satu bergerak 4 m/s, satu diam; keduanya melekat. Berapa kecepatan akhir (m/s)?',2,'Kekekalan momentum: m·4=(2m)v, maka v=2 m/s.'),
    N('Momentum berubah dari 5 menjadi 17 kg·m/s. Berapa impulsnya (N·s)?',12,'Impuls=Δp=17−5=12 N·s.'),
    C('Dalam tumbukan terisolasi, besaran yang selalu kekal adalah...',['Energi kinetik','Momentum total','Kecepatan tiap benda','Gaya tiap benda'],1,'Momentum total kekal jika impuls eksternal diabaikan.')
  ],
  'fluida-hidrostatis':()=>[
    ...[1,2,3,5].map(h=>N(`Pada air ρ=1000 kg/m³ dan g=10 m/s², berapa tekanan hidrostatis pada kedalaman ${h} m (kPa)?`,10*h,`p=ρgh=1000·10·${h} Pa=${10*h} kPa.`)),
    ...[[2000,.5],[3000,2]].map(([p,a])=>N(`Tekanan ${p} Pa bekerja pada luas ${a} m². Berapa gaya normalnya (N)?`,p*a,`F=pA=${p}·${a}=${p*a} N.`)),
    N('Tekanan hidrostatis pada 4 m air dengan ρ=1000 kg/m³ dan g=10 m/s² adalah berapa kPa?',40,'p=ρgh=1000·10·4=40.000 Pa=40 kPa.'),
    C('Pada fluida diam seragam, tekanan hidrostatis bertambah jika...',['Kedalaman bertambah','Luas permukaan berkurang','Wadah lebih lebar','Massa benda di atas air nol'],0,'p=ρgh, sehingga bertambah seiring kedalaman.'),
    C('Satuan SI tekanan adalah...',['N','Pa atau N/m²','J','kg/m³'],1,'Pascal sama dengan newton per meter persegi.')
  ],
  'rangkaian-dc':()=>[
    ...[[2,5],[3,4],[.5,12]].map(([i,r])=>N(`Arus ${i} A melalui resistor ohmik ${r} Ω. Berapa tegangannya (V)?`,i*r,`V=IR=${i}·${r}=${i*r} V.`)),
    ...[[12,4],[24,6]].map(([v,r])=>N(`Tegangan ${v} V pada resistor ${r} Ω. Berapa arusnya (A)?`,v/r,`I=V/R=${v}/${r}=${v/r} A.`)),
    N('Resistor 3 Ω dan 5 Ω disusun seri. Berapa hambatan ekuivalennya (Ω)?',8,'Rseri=3+5=8 Ω.'),
    N('Dua resistor 6 Ω identik disusun paralel. Berapa hambatan ekuivalennya (Ω)?',3,'Dua resistor identik paralel menghasilkan R/2=3 Ω.'),
    N('Resistor 4 Ω dialiri 2 A. Berapa dayanya (W)?',16,'P=I²R=2²·4=16 W.'),
    C('Dalam rangkaian seri ideal, besaran yang sama pada semua komponen adalah...',['Tegangan','Arus','Hambatan','Daya'],1,'Arus sama pada komponen seri.')
  ],
  'mol-stoikiometri':()=>[
    ...[[24,12],[45,15],[60,20],[72,18]].map(([m,M])=>N(`Sampel bermassa ${m} g memiliki massa molar ${M} g/mol. Berapa jumlah molnya?`,m/M,`n=m/M=${m}/${M}=${m/M} mol.`)),
    ...[[2,18],[3,20],[.5,40]].map(([n,M])=>N(`Jika n=${n} mol dan M=${M} g/mol, berapa massa sampel (g)?`,n*M,`m=nM=${n}·${M}=${n*M} g.`)),
    N('Berapa massa molar CO₂ jika C≈12 dan O≈16 g/mol?',44,'M(CO₂)=12+2(16)=44 g/mol.'),
    C('Satuan massa molar adalah...',['g','mol','g/mol','mol/L'],2,'Massa molar menyatakan gram per mol.'),
    C('Jumlah entitas dalam satu mol tepat sebesar...',['6,02214076×10²³','10²³','6,02214076×10²','1.000'],0,'Konstanta Avogadro adalah 6,02214076×10²³ entitas per mol.')
  ],
  'molaritas':()=>[
    ...[[1,2],[.75,1.5],[.2,.5],[3,1.5]].map(([n,v])=>N(`Sebanyak ${n} mol zat berada dalam ${v} L larutan. Berapa molaritasnya (mol/L)?`,n/v,`c=n/V=${n}/${v}=${n/v} mol/L.`)),
    ...[[.5,2],[2,.25],[.2,5]].map(([c,v])=>N(`Larutan ${c} mol/L memiliki volume ${v} L. Berapa mol zat terlarut?`,c*v,`n=cV=${c}·${v}=${c*v} mol.`)),
    N('Ubah 250 mL menjadi liter.',.25,'1 L=1000 mL, jadi 250 mL=0,25 L.'),
    C('Dalam rumus c=n/V, V adalah volume...',['Pelarut saja','Larutan akhir','Gelas ukur kosong','Zat padat awal'],1,'Molaritas memakai volume total larutan akhir.')
  ],
  'struktur-atom':()=>[
    ...[[6,12],[8,16],[11,23],[17,35]].map(([z,a])=>N(`Atom netral dengan nomor atom ${z} dan nomor massa ${a} memiliki berapa neutron?`,a-z,`Neutron=A−Z=${a}−${z}=${a-z}.`)),
    ...[3,6,9].map(z=>N(`Atom netral bernomor atom ${z} memiliki berapa elektron?`,z,`Atom netral: elektron=proton=Z=${z}.`)),
    N('Ion Na⁺ berasal dari Na bernomor atom 11. Berapa elektronnya?',10,'Na netral 11 elektron; muatan +1 berarti kehilangan satu, jadi 10.'),
    C('Nomor atom Z menyatakan banyaknya...',['Neutron','Proton','Kulit elektron','Isotop'],1,'Z adalah jumlah proton dalam inti.'),
    C('Konfigurasi kulit sederhana untuk atom dengan Z=8 adalah...',['2,6','2,8','8,0','2,4,2'],0,'Oksigen netral memiliki 8 elektron: 2 pada kulit pertama dan 6 pada kulit kedua.')
  ],
  'ikatan-periodik':()=>[
    C('Ikatan pada NaCl terutama bersifat...',['Kovalen nonpolar','Ionik','Logam','Hidrogen'],1,'Na menyerahkan elektron ke Cl; tarik-menarik ion membentuk ikatan ionik.'),
    C('Ikatan dalam molekul H₂ terutama bersifat...',['Ionik','Kovalen','Logam','Koordinasi'],1,'Dua atom H berbagi pasangan elektron.'),
    C('Unsur golongan 17 umumnya memiliki berapa elektron valensi?', ['1','2','7','8'],2,'Halogen golongan 17 memiliki 7 elektron valensi pada unsur utama.'),
    C('Atom mana yang lazim membentuk ion positif dengan melepas elektron?',['Logam','Gas mulia','Halogen','Oksigen'],0,'Logam cenderung melepas elektron menjadi kation.'),
    C('Ketika bergerak dari kiri ke kanan sepanjang satu periode, jumlah proton...',['Berkurang','Tetap','Bertambah','Selalu nol'],2,'Nomor atom bertambah satu tiap unsur berturutan.'),
    C('Pasangan unsur yang cenderung membentuk ikatan ionik adalah...',['Na dan Cl','C dan H','O dan O','N dan N'],0,'Logam Na dan nonlogam Cl membentuk pasangan kation-anion.'),
    C('Dalam ikatan kovalen, atom terutama...',['Berbagi elektron','Memindahkan semua proton','Melepas neutron','Menghilangkan inti'],0,'Ikatan kovalen melibatkan pasangan elektron yang dibagi.'),
    C('Gas mulia stabil terutama karena...',['Kulit valensi relatif penuh','Tidak punya proton','Selalu logam','Selalu bermuatan +1'],0,'Konfigurasi elektron valensi gas mulia relatif stabil.'),
    C('Elektron valensi berperan utama dalam...',['Menentukan nomor massa','Pembentukan ikatan','Menambah neutron','Mengubah inti'],1,'Interaksi elektron terluar menentukan banyak sifat ikatan.'),
    C('Mg umumnya membentuk ion...',['Mg⁻','Mg²⁺','Mg²⁻','Mg³⁺'],1,'Mg golongan 2 cenderung melepas dua elektron.')
  ],
  'reaksi-stoikiometri':()=>[
    ...[2,4,6,8].map(h=>N(`Pada 2H₂+O₂→2H₂O, jika ${h} mol H₂ bereaksi sempurna dengan O₂ berlebih, berapa mol H₂O terbentuk?`,h,`Rasio H₂:H₂O=2:2=1:1, maka ${h} mol H₂ menghasilkan ${h} mol H₂O.`)),
    ...[1,2,3].map(o=>N(`Pada 2H₂+O₂→2H₂O, jika ${o} mol O₂ bereaksi dengan H₂ berlebih, berapa mol H₂O terbentuk?`,2*o,`Rasio O₂:H₂O=1:2, hasilnya ${2*o} mol.`)),
    N('Koefisien O₂ pada reaksi setara 2H₂+O₂→2H₂O adalah...',1,'Satu molekul O₂ menyediakan dua atom O untuk dua H₂O.'),
    C('Apa yang harus sama pada kedua sisi persamaan reaksi setara?',['Jumlah atom tiap unsur','Jumlah molekul total','Massa molar tiap zat','Banyak koefisien'],0,'Hukum kekekalan massa menuntut jumlah atom tiap unsur sama.'),
    C('Dalam reaksi setara, koefisien menyatakan perbandingan...',['Massa jenis','Jumlah mol','Suhu','Nomor atom'],1,'Koefisien reaksi memberi rasio mol antar zat.')
  ],
  'asam-basa':()=>[
    ...[2,3,4,5].map(p=>N(`Jika [H⁺]=10^−${p} mol/L pada 25°C, berapa pH?`,p,`pH=−log₁₀[H⁺]=−log₁₀(10^−${p})=${p}.`)),
    ...[2,3,4].map(p=>N(`Jika pOH=${p} pada 25°C, berapa pH?`,14-p,`Pada 25°C, pH+pOH=14; pH=14−${p}=${14-p}.`)),
    N('Larutan netral pada 25°C memiliki pH berapa?',7,'Pada 25°C, [H⁺]=[OH⁻]=10⁻⁷ M, sehingga pH=7.'),
    C('Larutan dengan pH 3 pada 25°C bersifat...',['Asam','Netral','Basa','Tidak dapat diukur'],0,'pH<7 berarti asam pada 25°C.'),
    C('Jika [H⁺] naik sepuluh kali, pH...',['Naik 1','Turun 1','Tetap','Naik 10'],1,'pH adalah −log[H⁺]; kenaikan 10 kali menurunkan pH satu satuan.')
  ],
  'termokimia':()=>[
    ...[[100,4,2],[200,2,3],[50,4,5],[80,3,4]].map(([m,c,dt])=>N(`Sampel ${m} g berkalor jenis ${c} J/(g·°C) naik ${dt}°C. Berapa kalor yang diserap (J)?`,m*c*dt,`q=mcΔT=${m}·${c}·${dt}=${m*c*dt} J.`)),
    ...[[120,30],[200,50]].map(([hProd,hReak])=>N(`Jika ΣΔH produk=${hProd} kJ dan ΣΔH reaktan=${hReak} kJ, berapa ΔH reaksi (kJ)?`,hProd-hReak,`ΔH=ΣΔH produk−ΣΔH reaktan=${hProd}−${hReak}=${hProd-hReak} kJ.`)),
    N('Jika reaksi melepaskan 75 kJ kalor pada tekanan tetap, berapa ΔH reaksi (kJ)?',-75,'Reaksi eksoterm melepas panas, sehingga ΔH negatif: −75 kJ.'),
    C('Reaksi eksoterm memiliki tanda ΔH...',['Positif','Negatif','Selalu nol','Tak terdefinisi'],1,'Pelepasan kalor oleh sistem membuat ΔH<0 pada tekanan tetap.'),
    C('Satuan kalor jenis dapat ditulis...',['J/(g·°C)','J/g','J·g','mol/L'],0,'Kalor jenis adalah energi per massa per perubahan suhu.')
  ],
  'bilangan-biner':()=>[
    ...[5,9,13,15,21].map(value=>N(`Berapa nilai desimal ${value.toString(2)}₂?`,value,`${value.toString(2)}₂=${[...value.toString(2)].reduce((sum,bit,i)=>sum+Number(bit)*2**(value.toString(2).length-i-1),0)}₁₀.`)),
    C('Representasi biner dari 12₁₀ adalah...',['1010₂','1100₂','1110₂','1001₂'],1,'12=8+4, jadi 1100₂.'),
    C('Representasi biner dari 7₁₀ adalah...',['111₂','101₂','110₂','100₂'],0,'7=4+2+1, jadi 111₂.'),
    N('Berapa nilai tempat bit ketiga dari kanan dalam biner?',4,'Dari kanan: 2⁰=1, 2¹=2, 2²=4.'),
    C('Digit yang sah dalam sistem biner adalah...',['0 dan 1','0 sampai 9','1 sampai 8','A sampai F'],0,'Basis dua memakai digit 0 dan 1.')
  ],
  'gerbang-logika':()=>[
    ...[[0,0],[0,1],[1,0],[1,1]].map(([a,b])=>N(`Berapa keluaran AND untuk A=${a}, B=${b}?`,a&b,`AND bernilai 1 hanya bila kedua masukan 1; hasil ${a&b}.`)),
    ...[[0,0],[0,1],[1,1]].map(([a,b])=>N(`Berapa keluaran XOR untuk A=${a}, B=${b}?`,a^b,`XOR bernilai 1 hanya bila dua masukan berbeda; hasil ${a^b}.`)),
    N('Berapa keluaran NOT untuk masukan 0?',1,'NOT membalik 0 menjadi 1.'),
    C('Gerbang OR bernilai 0 jika...',['Kedua masukan 0','Kedua masukan 1','Salah satu 1','Ada satu 0'],0,'OR inklusif bernilai 0 hanya untuk 0 OR 0.'),
    C('Untuk A=B=1, keluaran NAND adalah...',['0','1','2','Tidak terdefinisi'],0,'AND=1, sehingga NAND=NOT 1=0.')
  ],
  'arsitektur-cpu':()=>[
    C('Tahap yang mengambil instruksi dari memori adalah...',['Fetch','Decode','Execute','Shutdown'],0,'Fetch mengambil instruksi yang ditunjuk program counter.'),
    C('Tahap yang menafsirkan opcode adalah...',['Fetch','Decode','Execute','Boot'],1,'Decode mengidentifikasi operasi dan operand.'),
    C('Unit CPU untuk aritmetika dan logika adalah...',['ALU','RAM','ROM','NIC'],0,'ALU menjalankan operasi hitung dan logika.'),
    C('Penyimpanan kecil yang sangat dekat dengan operasi CPU adalah...',['Register','Hard disk','Printer','Monitor'],0,'Register menampung operand, alamat, atau hasil sementara.'),
    C('Cache berguna terutama untuk...',['Mempercepat akses data yang sering dipakai','Menampilkan gambar','Mengganti listrik','Mencetak kode'],0,'Cache mengurangi waktu akses dibanding selalu mengambil dari memori utama.'),
    C('Program counter umumnya menunjuk...',['Alamat instruksi berikutnya','Suhu CPU','Jumlah monitor','Ukuran file'],0,'PC memegang alamat instruksi yang akan diambil.'),
    C('RAM utama pada komputer umum bersifat...',['Volatil','Permanen tanpa daya','Hanya untuk cetak','Tanpa alamat'],0,'Isi RAM umumnya hilang saat daya mati.'),
    C('Setelah decode, tahap dasar berikutnya adalah...',['Execute','Fetch lagi tanpa eksekusi','Shutdown','Format disk'],0,'Model sederhana memakai fetch → decode → execute.'),
    C('Unit kontrol terutama bertugas...',['Mengatur aliran instruksi dan sinyal kendali','Menambah massa CPU','Mencetak dokumen','Menyimpan gambar permanen'],0,'Unit kontrol mengoordinasikan operasi bagian CPU.'),
    C('ROM lazimnya menyimpan...',['Firmware yang perlu tersedia saat mulai','Data sementara aplikasi saja','Gambar layar hidup','Hasil ALU tiap siklus'],0,'ROM/nonvolatile memory menyimpan firmware awal pada banyak sistem.')
  ],
  'boolean-rangkaian':()=>[
    ...[[0,0],[0,1],[1,0],[1,1]].map(([a,b])=>N(`Untuk A=${a}, B=${b}, berapa nilai (A AND B) OR A?`,a,`Hukum absorpsi: (A∧B)∨A=A=${a}.`)),
    N('Jika A=1 dan B=0, berapa NOT(A AND B)?',1,'A AND B=0, lalu NOT 0=1.'),
    N('Jika A=1 dan B=0, berapa (NOT A) OR (NOT B)?',1,'NOT A=0 dan NOT B=1; OR=1.'),
    N('Jika A=0 dan B=1, berapa A OR B?',1,'0 OR 1=1.'),
    C('Hukum De Morgan untuk NOT(A AND B) adalah...',['NOT A OR NOT B','NOT A AND NOT B','A OR B','A AND B'],0,'Negasi AND menjadi OR dari setiap masukan yang dinegasi.'),
    C('Gerbang yang bernilai 1 hanya ketika masukan berbeda adalah...',['AND','OR','XOR','NOR'],2,'XOR menguji perbedaan dua bit.'),
    C('Ekspresi A OR (A AND B) disederhanakan menjadi...',['A','B','A AND B','NOT A'],0,'Hukum absorpsi: A∨(A∧B)=A.')
  ],
  'bahasa-c-dasar':()=>[
    C('Tipe C untuk bilangan bulat pada contoh dasar adalah...',['int','float','char*','void'],0,'int dipakai untuk bilangan bulat.'),
    C('Apa nilai x setelah `int x=2; x+=3;`?',['2','3','5','6'],2,'Operator += menambah 3 pada nilai awal 2.'),
    C('Apa keluaran `printf("%d", 4+3);`?',['43','7','4+3','Kesalahan'],1,'Ekspresi 4+3 dihitung dahulu, lalu %d mencetak integer 7.'),
    C('Berapa iterasi `for(int i=0;i<3;i++)`?',['2','3','4','Tak hingga'],1,'i mengambil nilai 0,1,2: tiga iterasi.'),
    C('Operator pembanding kesamaan pada C adalah...',['=','==','!=','<='],1,'== membandingkan; = melakukan penugasan.'),
    C('Apa nilai `5/2` jika kedua operand bertipe int?', ['2','2,5','3','0'],0,'Pembagian integer C membuang bagian pecahan menuju nol.'),
    C('Header standar untuk printf adalah...',['stdio.h','math.h','stdlib.h','string.h'],0,'Deklarasi printf tersedia di stdio.h.'),
    C('Indeks elemen pertama array C adalah...',['0','1','−1','Bergantung panjang'],0,'Array C memakai indeks mulai 0.'),
    C('Jika `int x=0; if(x) ...`, kondisi x dipandang...',['Benar','Salah','Error sintaks','Tak terdefinisi'],1,'Dalam kondisi C, nol bernilai salah.'),
    C('Fungsi `main` pada program C dasar adalah...',['Titik masuk program','Nama variabel','Header','Perintah cetak'],0,'Eksekusi program C yang di-host dimulai dari main.')
  ],
  'sistem-operasi':()=>[
    C('Tugas utama sistem operasi adalah...',['Mengelola sumber daya dan layanan program','Mengganti perangkat keras','Menaikkan tegangan listrik','Membuat monitor'],0,'OS mengelola proses, memori, perangkat, dan berkas.'),
    C('Kernel adalah...',['Inti sistem operasi','Kabel jaringan','Tipe layar','File gambar'],0,'Kernel menyediakan layanan inti dan kendali sumber daya.'),
    C('Proses adalah...',['Program yang sedang berjalan','File yang pasti diam','Nama CPU','Ukuran RAM'],0,'Proses merupakan instans program saat dieksekusi.'),
    C('Saat boot, firmware biasanya berjalan...',['Sebelum sistem operasi dimuat','Setelah semua aplikasi','Hanya saat internet aktif','Tidak pernah'],0,'Firmware memulai pemeriksaan dan memuat tahap boot berikutnya.'),
    C('RAM digunakan OS terutama untuk...',['Menyimpan data dan instruksi aktif','Mencetak kertas','Menyalurkan arus AC','Mengukur suhu'],0,'Memori utama menampung proses dan data aktif.'),
    C('Penjadwal CPU menentukan...',['Proses mana yang mendapat waktu CPU','Warna layar','Alamat situs','Nomor seri disk'],0,'Scheduler membagi waktu komputasi antar proses.'),
    C('Sistem berkas mengatur...',['Penyimpanan dan penamaan berkas','Rasio gear','Arus resistor','Suhu prosesor'],0,'File system mengatur berkas dan direktori.'),
    C('Driver perangkat berfungsi sebagai...',['Penghubung OS dengan perangkat','Program menggambar saja','Jenis RAM','Protokol kimia'],0,'Driver menyediakan antarmuka untuk mengendalikan perangkat.'),
    C('Memori virtual membantu OS...',['Memberi ruang alamat logis per proses','Mengganti baterai','Mempercepat cahaya','Menghapus instruksi CPU'],0,'Memori virtual memetakan alamat logis ke memori fisik dan penyimpanan sesuai sistem.'),
    C('Pada komputer umum, setelah daya mati isi RAM...',['Umumnya hilang','Selalu tetap','Menjadi ROM','Tercetak otomatis'],0,'RAM biasa bersifat volatil.')
  ],
  'jaringan-dasar':()=>[
    C('Perangkat untuk menghubungkan jaringan berbeda dan meneruskan paket adalah...',['Router','Monitor','Keyboard','ALU'],0,'Router memilih jalur paket antar jaringan.'),
    C('Alamat IP dipakai terutama untuk...',['Mengidentifikasi antarmuka pada jaringan IP','Mengukur tegangan','Menyimpan gambar','Mengatur clock CPU'],0,'Alamat IP dipakai untuk pengalamatan dan perutean paket.'),
    C('Protokol yang memberi pengiriman berurutan dan andal adalah...',['TCP','UDP','HTML','USB'],0,'TCP menyediakan aliran byte andal dan berurutan.'),
    C('DNS umumnya memetakan...',['Nama domain ke alamat IP','Volt ke ampere','Bit ke atom','RAM ke ROM'],0,'DNS menerjemahkan nama domain menjadi informasi alamat.'),
    C('LAN adalah jaringan yang umumnya mencakup...',['Area lokal seperti gedung/kampus','Seluruh tata surya','Satu instruksi CPU','Satu transistor'],0,'LAN mencakup area geografis relatif terbatas.'),
    C('Mikrokontroler menggabungkan...',['CPU, memori, dan periferal pada satu chip','Hanya monitor','Hanya baterai','Hanya kabel'],0,'Mikrokontroler mengintegrasikan komponen komputasi untuk kendali tertanam.'),
    C('GPIO pada mikrokontroler adalah...',['Pin masukan/keluaran serbaguna','Jenis penyimpanan awan','Nama router','Protokol web'],0,'GPIO bisa dikonfigurasi untuk membaca atau mengeluarkan sinyal digital.'),
    C('HTTP adalah protokol pada lapisan...',['Aplikasi','Fisik saja','Daya listrik','Silikon'],0,'HTTP mengatur pertukaran permintaan dan respons aplikasi web.'),
    C('Switch Ethernet terutama meneruskan frame berdasarkan...',['Alamat MAC','Nomor atom','Massa paket','Tegangan listrik'],0,'Switch lapisan tautan memakai alamat MAC untuk meneruskan frame.'),
    C('Satuan umum laju data jaringan adalah...',['bit per detik','joule','mol/L','newton'],0,'Bandwidth/laju data biasanya dinyatakan dalam bit per detik.')
  ]
}

export function practiceForLesson(lesson){
  const previous=Array.isArray(lesson.practice)?lesson.practice:[lesson.practice]
  const generated=bank[lesson.id]?.()||[]
  return [...previous,...generated].slice(0,10)
}

export function isPracticeCorrect(practice,input){
  const value=String(input??'').trim()
  if(!value)return false
  const parsed=Number(value.replace(',','.'))
  if(!Number.isFinite(parsed))return false
  return practice.type==='choice'?Number.isInteger(parsed)&&parsed===practice.answer:Math.abs(parsed-practice.answer)<=(practice.tolerance??1e-6)
}
