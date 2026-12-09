// Asisten lokal berbasis aturan. Semua jawaban berasal dari contoh yang ditinjau,
// bukan keluaran model bahasa atau eksekusi kode bebas.
const topics = [
  {
    id:'limit', test:/\blimit\b|kontinuitas/i, course:'kalkulus',
    title:'Limit dan kontinuitas',
    explain:'Limit menyatakan nilai yang didekati f(x) ketika x mendekati a. Nilai f(a) tidak harus sama dengan limitnya, bahkan f(a) boleh tidak terdefinisi. Untuk fungsi kontinu di a, limit kiri dan kanan ada, sama, dan bernilai f(a).',
    example:'Contoh: f(x)=(x²−4)/(x−2) untuk x≠2. Faktorkan pembilang menjadi (x−2)(x+2). Saat x mendekati 2, f(x) mendekati 4, meski f(2) tidak terdefinisi.',
    check:'Periksa limit kiri dan kanan sebelum menyimpulkan limit dua sisi ada.',
    prompts:['Apa beda limit kiri dan kanan?','Berikan contoh limit yang perlu difaktorkan.']
  },
  {
    id:'chain',test:/aturan rantai|fungsi komposisi/i,course:'kalkulus',title:'Aturan rantai',
    explain:'Aturan rantai dipakai saat fungsi tersusun: y=f(g(x)). Turunannya y′=f′(g(x))g′(x). Turunkan bagian luar sambil mempertahankan bagian dalam, lalu kalikan dengan turunan bagian dalam.',
    example:'Contoh: y=(x²+1)³. Fungsi luar u³ memiliki turunan 3u², dengan u=x²+1 dan u′=2x. Jadi y′=3(x²+1)²(2x)=6x(x²+1)².',
    check:'Kesalahan umum: lupa mengalikan turunan fungsi dalam.',
    prompts:['Kapan aturan rantai digunakan?','Bagaimana turunan (2x+1)^4?']
  },
  {
    id:'derivative',test:/\bturunan\b|derivatif|garis singgung/i,course:'kalkulus',title:'Turunan',
    explain:'Turunan f′(a) adalah laju perubahan sesaat f di x=a, jika limitnya ada. Secara geometri, ini kemiringan garis singgung. Untuk pangkat tetap n, d(xⁿ)/dx=nxⁿ⁻¹.',
    example:'Contoh: f(x)=3x²+2x. Turunkan per suku: f′(x)=6x+2, sehingga f′(2)=14. Satuan turunan adalah satuan f dibagi satuan x.',
    check:'Turunan konstanta adalah 0. Aturan pangkat berlaku untuk x pada domain tempat fungsi dapat diturunkan.',
    prompts:['Kapan aturan rantai digunakan?','Apa hubungan turunan dengan kecepatan?']
  },
  {
    id:'integral',test:/\bintegral\b|riemann|luas di bawah/i,course:'kalkulus',title:'Integral tentu',
    explain:'Integral tentu ∫ₐᵇ f(x)dx mengukur akumulasi bertanda pada [a,b]. Jika F′=f dan f kontinu, Teorema Dasar Kalkulus memberi ∫ₐᵇ f(x)dx=F(b)−F(a).',
    example:'Contoh: ∫₀² x dx. Antiturunannya F(x)=x²/2. Maka F(2)−F(0)=2.',
    check:'Bagian grafik di bawah sumbu x memberi nilai integral negatif; luas geometri perlu nilai mutlak pada bagian itu.',
    prompts:['Apa beda integral tentu dan tak tentu?','Berikan contoh jumlah Riemann.']
  },
  {
    id:'newton',test:/newton|\bgaya\b|percepatan/i,course:'fisika',title:'Hukum II Newton',
    explain:'Dalam kerangka inersial, untuk massa tetap berlaku ΣF=ma. ΣF adalah jumlah vektor semua gaya, bukan hanya satu gaya. Percepatan searah dengan gaya resultan.',
    example:'Contoh: troli 4 kg didorong 20 N ke kanan dan mengalami gesekan 4 N ke kiri. ΣF=16 N ke kanan; a=16/4=4 m/s² ke kanan.',
    check:'Gunakan kg, N, dan m/s²; tetapkan arah positif sebelum menjumlahkan gaya.',
    prompts:['Hitung percepatan jika gaya 12 N dan massa 3 kg.','Bagaimana pengaruh gesekan pada gaya resultan?']
  },
  {
    id:'ohm',test:/\bohm\b|tegangan|hambatan|arus listrik/i,course:'fisika',title:'Hukum Ohm',
    explain:'Untuk elemen ohmik pada kondisi yang sesuai, V=IR. V adalah beda potensial (volt), I arus (ampere), dan R hambatan (ohm).',
    example:'Contoh: arus 2 A melalui hambatan 5 Ω memerlukan tegangan V=(2 A)(5 Ω)=10 V.',
    check:'Hubungan V=IR tidak selalu menggambarkan komponen non-ohmik; periksa asumsi komponen.',
    prompts:['Bagaimana menghitung arus dari tegangan dan hambatan?','Apa satuan hambatan listrik?']
  },
  {
    id:'mole',test:/\bmol\b|massa molar|stoikiometri/i,course:'kimia',title:'Mol dan massa molar',
    explain:'Jumlah zat n dalam mol diperoleh dari n=m/M, dengan massa sampel m dalam gram dan massa molar M dalam g/mol. Satu mol mengandung tepat 6,02214076×10²³ entitas.',
    example:'Contoh: 40 g zat dengan M=20 g/mol memiliki n=40/20=2 mol.',
    check:'Pastikan massa molar dihitung dari seluruh atom dalam rumus senyawa dan satuan massa konsisten.',
    prompts:['Bagaimana menghitung mol dari massa?','Apa beda massa dan massa molar?']
  },
  {
    id:'molarity',test:/molaritas|konsentrasi larutan/i,course:'kimia',title:'Molaritas',
    explain:'Molaritas c=n/V, dengan n jumlah mol zat terlarut dan V volume akhir larutan dalam liter. Satuannya mol/L.',
    example:'Contoh: 0,5 mol zat dalam 2 L larutan menghasilkan c=0,5/2=0,25 mol/L.',
    check:'Volume yang dipakai adalah volume akhir larutan, bukan hanya volume pelarut.',
    prompts:['Bagaimana mengubah mL menjadi L?','Bagaimana menghitung mol dari massa?']
  },
  {
    id:'binary',test:/\bbiner\b|konversi bilangan|basis dua/i,course:'komputer',title:'Bilangan biner',
    explain:'Bilangan biner memakai digit 0 dan 1. Setiap posisi dari kanan bernilai 2⁰, 2¹, 2², dan seterusnya. Nilai desimal diperoleh dengan menjumlahkan digit dikali nilai posisinya.',
    example:'Contoh: 1011₂=1×8+0×4+1×2+1×1=11₁₀.',
    check:'Jangan baca 10₂ sebagai sepuluh desimal; nilainya 2₁₀.',
    prompts:['Konversi biner 1011 ke desimal.','Bagaimana konversi desimal ke biner?']
  },
  {
    id:'cpu',test:/\bcpu\b|\balu\b|fetch|decode|execute|arsitektur komputer|\bregister\b|\bram\b/i,course:'komputer',title:'Siklus instruksi CPU',
    explain:'CPU mengambil instruksi dari memori (fetch), menafsirkan opcode dan operand (decode), lalu menjalankan operasi (execute). Hasilnya dapat disimpan kembali sesuai instruksi dan arsitektur.',
    example:'Contoh ilustratif: instruksi penjumlahan diambil, unit kontrol mengenali operasi tambah, ALU menghitung, lalu hasil ditulis ke register tujuan.',
    check:'Urutan ini adalah model pengantar; prosesor nyata dapat memakai pipeline dan eksekusi yang lebih rumit.',
    prompts:['Apa tugas ALU?','Apa beda register dan RAM?']
  }
]

const number = value => Number(value.replace(',','.'))
const format = value => new Intl.NumberFormat('id-ID',{maximumFractionDigits:5}).format(value)
function calculate(question){
  const q=question.toLowerCase()
  const f=q.match(/(?:gaya\s+(?:sebesar\s+)?)?(\d+(?:[.,]\d+)?)\s*n(?:ewton)?\b.*?(?:massa\s+(?:sebesar\s+)?)?(\d+(?:[.,]\d+)?)\s*kg/i)
  if(f){const force=number(f[1]),mass=number(f[2]);if(mass>0)return {title:'Percepatan dari gaya',text:`Diketahui ΣF=${format(force)} N dan m=${format(mass)} kg.\nRumus: a=ΣF/m.\nSubstitusi: a=${format(force)}/${format(mass)}=${format(force/mass)} m/s².\nAsumsi: nilai gaya yang diberikan adalah gaya resultan dan massa tetap.`,prompts:['Bagaimana pengaruh gesekan pada gaya resultan?']}}
  const m=q.match(/(\d+(?:[.,]\d+)?)\s*g\b.*?(?:massa molar|\bm\s*=)\s*(\d+(?:[.,]\d+)?)\s*g\s*\/\s*mol/i)
  if(m){const mass=number(m[1]),molar=number(m[2]);if(molar>0)return {title:'Mol dari massa',text:`Diketahui m=${format(mass)} g dan M=${format(molar)} g/mol.\nRumus: n=m/M.\nSubstitusi: n=${format(mass)}/${format(molar)}=${format(mass/molar)} mol.`,prompts:['Apa beda massa dan massa molar?']}}
  const b=q.match(/(?:biner\s+|\b)([01]{2,16})\s*(?:₂|basis\s*2|ke desimal)/i)
  if(b){const value=parseInt(b[1],2);return {title:'Konversi bilangan biner',text:`${b[1]}₂ = ${[...b[1]].map((digit,i)=>`${digit}×2^${b[1].length-i-1}`).join(' + ')} = ${value}₁₀.`,prompts:['Bagaimana konversi desimal ke biner?']}}
  return null
}

export function localTutorReply(question,course='kalkulus',previousQuestion=''){
  const ask=String(question||'').trim()
  if(!ask)return null
  const context=/^(contoh|beri contoh|jelaskan lagi|lanjut|mengapa|kenapa)\??$/i.test(ask)&&previousQuestion?`${previousQuestion} ${ask}`:ask
  if(/satuan gaya|newton.*satuan|satuan.*newton/i.test(context))return {text:'Dari Hukum II Newton, ΣF=ma. Dalam SI, massa memakai kg dan percepatan memakai m/s². Karena itu satuan gaya adalah kg·m/s², yang diberi nama newton (N).\n\nContoh: gaya 1 N menghasilkan percepatan 1 m/s² pada benda bermassa 1 kg, bila itu gaya resultannya.',prompts:['Hitung percepatan jika gaya 12 N dan massa 3 kg.','Bagaimana pengaruh gesekan pada gaya resultan?'],mode:'lokal',topic:'newton'}
  if(/beda.*integral tentu.*tak tentu|beda.*integral tak tentu.*tentu/i.test(context))return {text:'Integral tak tentu ∫f(x)dx adalah keluarga antiturunan F(x)+C, sehingga hasilnya berupa fungsi. Integral tentu ∫ₐᵇf(x)dx bernilai angka akumulasi bertanda pada interval [a,b]. Jika F′=f dan f kontinu, nilainya F(b)−F(a).\n\nContoh: ∫x dx=x²/2+C, sedangkan ∫₀²x dx=2.',prompts:['Berikan contoh jumlah Riemann.','Apa arti luas bertanda?'],mode:'lokal',topic:'integral'}
  if(/limit kiri|limit kanan/i.test(context)&&/beda|perbedaan|apa/i.test(context))return {text:'Limit kiri limₓ→ₐ₋ f(x) melihat nilai f(x) ketika x mendekati a dari nilai yang lebih kecil. Limit kanan limₓ→ₐ₊ f(x) mendekati dari nilai yang lebih besar. Limit dua sisi ada hanya jika keduanya ada dan sama.\n\nContoh: f(x)=−1 untuk x<0 dan f(x)=1 untuk x≥0. Di x=0, limit kiri −1 dan limit kanan 1, jadi limit dua sisi tidak ada.',prompts:['Berikan contoh limit yang perlu difaktorkan.','Apa syarat fungsi kontinu?'],mode:'lokal',topic:'limit'}
  if(/\balu\b/i.test(context))return {text:'ALU (Arithmetic Logic Unit) adalah bagian CPU yang melakukan operasi aritmetika dan logika, misalnya penjumlahan atau perbandingan bit. Unit kontrol mengarahkan kapan operasi dilakukan; register menyimpan operand atau hasil sementara.\n\nContoh ilustratif: untuk menjumlahkan dua nilai register, unit kontrol memerintahkan ALU menjumlahkannya dan hasil ditulis ke register tujuan.',prompts:['Apa beda register dan RAM?','Jelaskan siklus fetch decode execute.'],mode:'lokal',topic:'cpu'}
  if(/register.*ram|ram.*register/i.test(context))return {text:'Register adalah penyimpanan sangat kecil di dalam CPU untuk operand, alamat, atau hasil yang sedang dipakai. RAM adalah memori utama yang menyimpan data dan instruksi selama program berjalan. CPU biasanya mengakses register lebih langsung; keduanya bersifat volatil pada komputer umum.\n\nContoh ilustratif: nilai dari RAM dapat dimuat ke register sebelum ALU mengolahnya.',prompts:['Apa tugas ALU?','Jelaskan siklus fetch decode execute.'],mode:'lokal',topic:'cpu'}
  const solved=calculate(context)
  if(solved)return {text:`${solved.title}\n\n${solved.text}`,prompts:solved.prompts,mode:'lokal'}
  const matches=topics.filter(topic=>topic.test.test(context))
  const topic=matches.find(item=>item.course===course)||matches[0]
  if(!topic)return null
  const wantsExample=/contoh|latihan|soal/i.test(ask)
  const text=wantsExample?`${topic.title} · contoh langkah demi langkah\n\n${topic.example}\n\nMengapa ini berlaku? ${topic.explain}\n\nPeriksa: ${topic.check}`:`${topic.title}\n\nKonsep: ${topic.explain}\n\nContoh: ${topic.example}\n\nPeriksa: ${topic.check}`
  return {text,prompts:topic.prompts,mode:'lokal',topic:topic.id}
}
