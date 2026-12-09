import { allChessMoves, kingInCheck, simulateChessMove } from './profileGameRules.js'
import { evaluateChessPosition } from './profileGameBots.js'
import { identifyOpening, isCatalogBookMove } from './openingCatalog.js'

const entry=(id,name,side,trigger,summary,idea,risk,source,steps)=>({id,name,side,trigger,summary,idea,risk,source,steps:steps.map(([from,to,san,note])=>({from,to,san,note}))})
export const GAMBIT_BOOK=[
  entry('king','Gambit Raja','Putih',3,'Putih menawarkan pion f untuk merebut inisiatif dan membuka lajur f.','Bangun pusat dengan d4, kembangkan kuda, dan perhatikan tekanan pada f7.','Raja putih lebih terbuka; jangan menyerang tanpa perkembangan bidak.', 'https://www.chess.com/openings/Kings-Gambit',[
    ['e2','e4','1. e4','Menguasai petak d5 dan f5 serta membuka jalan gajah dan ratu.'],['e7','e5','1... e5','Hitam menandingi pusat dan membuka diagonal gajah.'],['f2','f4','2. f4','Inilah tawaran pion yang memberi nama Gambit Raja.'],['e5','f4','2... exf4','Hitam menerima pion; putih berharap mendapat waktu dan lajur f terbuka.'],['g1','f3','3. Nf3','Kuda berkembang sambil menghalangi ancaman ...Qh4+.']]),
  entry('queen','Gambit Menteri','Putih',3,'Putih menawarkan pion c untuk menekan pusat hitam.','Setelah ...dxc4, putih dapat merebut kembali pion sambil mengembangkan bidak.','Jangan berasumsi pion harus dikorbankan selamanya; respons hitam beragam.', 'https://www.chess.com/openings/Queens-Gambit',[
    ['d2','d4','1. d4','Putih menguasai pusat dan membuka jalan gajah c1.'],['d7','d5','1... d5','Hitam menantang pusat dengan pion d.'],['c2','c4','2. c4','Putih menawarkan pion c untuk mengalihkan pion d5 hitam.'],['e7','e6','2... e6','Salah satu penolakan: hitam menjaga d5, dikenal sebagai Gambit Menteri Ditolak.'],['b1','c3','3. Nc3','Putih menambah tekanan pada d5 dan menyiapkan perkembangan bidak.']]),
  entry('evans','Gambit Evans','Putih',7,'Putih menawarkan pion b agar gajah hitam bergeser dan putih mendapat tempo.','Setelah ...Bxb4, c3 dan d4 dapat membangun pusat kuat.','Pengorbanan pion perlu diikuti perkembangan cepat, bukan perebutan kembali yang tergesa.', 'https://www.chess.com/openings/Italian-Game',[
    ['e2','e4','1. e4','Membuka permainan dan menguasai pusat.'],['e7','e5','1... e5','Hitam menyeimbangkan pusat.'],['g1','f3','2. Nf3','Kuda menekan pion e5.'],['b8','c6','2... Nc6','Hitam melindungi e5.'],['f1','c4','3. Bc4','Gajah mengincar f7.'],['f8','c5','3... Bc5','Hitam mengembangkan gajah ke diagonal aktif.'],['b2','b4','4. b4','Tawaran pion b adalah inti Gambit Evans.'],['c5','b4','4... Bxb4','Gajah hitam mengambil pion dan meninggalkan pusat.'],['c2','c3','5. c3','Putih mengusir gajah dan menyiapkan d4.']]),
  entry('danish','Gambit Denmark','Putih',5,'Putih menawarkan pion c setelah pertukaran di d4 untuk perkembangan cepat.','Jika ...dxc3, putih bisa mengembangkan gajah ke c4 dan menekan f7.','Hitam dapat mempertahankan materi; putih harus memakai tempo dengan tepat.', 'https://www.chess.com/openings/Danish-Gambit',[
    ['e2','e4','1. e4','Putih membuka pusat.'],['e7','e5','1... e5','Hitam menandingi pusat.'],['d2','d4','2. d4','Putih menantang pion e5.'],['e5','d4','2... exd4','Hitam mengambil pion d4.'],['c2','c3','3. c3','Tawaran pion kedua membentuk Gambit Denmark.'],['d4','c3','3... dxc3','Hitam menerima tawaran pion.'],['f1','c4','4. Bc4','Gajah berkembang cepat dan menekan f7.']]),
  entry('scotch','Gambit Skotlandia','Putih',7,'Putih menunda perebutan pion d4 dan memilih perkembangan gajah yang aktif.','Tekan f7 dan siapkan rokade; aktivitas bidak adalah kompensasi pion.','Jika serangan berhenti, pion d4 hitam dapat menjadi keunggulan nyata.', 'https://www.chess.com/openings/Scotch-Game',[
    ['e2','e4','1. e4','Mengambil ruang pusat.'],['e7','e5','1... e5','Hitam menandingi pusat.'],['g1','f3','2. Nf3','Kuda menyerang e5.'],['b8','c6','2... Nc6','Hitam melindungi pion.'],['d2','d4','3. d4','Putih membuka pusat lebih cepat.'],['e5','d4','3... exd4','Hitam menangkap pion d4.'],['f1','c4','4. Bc4','Putih mengutamakan perkembangan gajah daripada langsung mengambil d4.']]),
  entry('budapest','Gambit Budapest','Hitam',4,'Hitam menawarkan pion e untuk mengganggu pusat putih.','Setelah dxe5, hitam sering memainkan ...Ng4 untuk menyerang kembali pion e5.','Hitam dapat tertinggal ruang bila tidak berhasil mendapatkan kompensasi.', 'https://www.chess.com/openings/Budapest-Gambit',[
    ['d2','d4','1. d4','Putih membangun pusat.'],['g8','f6','1... Nf6','Kuda hitam menekan pusat.'],['c2','c4','2. c4','Putih menambah ruang di sayap menteri.'],['e7','e5','2... e5','Tawaran pion ini memulai Gambit Budapest.'],['d4','e5','3. dxe5','Putih menerima pion.'],['f6','g4','3... Ng4','Kuda hitam menyerang pion e5.']]),
  entry('albin','Kontragambit Albin','Hitam',4,'Hitam membalas Gambit Menteri dengan tawaran pion e.','Sesudah dxe5, dorongan ...d4 memberi hitam pion maju dan ruang.','Posisi tajam; pion d4 yang maju juga dapat menjadi sasaran.', 'https://www.chess.com/article/view/openings-for-tactical-players-albin-countergambit',[
    ['d2','d4','1. d4','Putih menguasai pusat.'],['d7','d5','1... d5','Hitam menandingi pusat.'],['c2','c4','2. c4','Putih menawarkan pion c.'],['e7','e5','2... e5','Hitam membalas dengan Kontragambit Albin.'],['d4','e5','3. dxe5','Putih menerima pion e.'],['d5','d4','3... d4','Hitam mempertahankan pion pusat yang maju.']]),
  entry('morra','Gambit Smith–Morra','Putih',5,'Putih menawarkan pion c melawan Pertahanan Sisilia.','Jika ...dxc3, Nxc3 mengembangkan kuda sambil membuka lajur c dan d.','Tawaran pion hanya masuk akal bila putih memakai keunggulan perkembangan.', 'https://www.chess.com/openings/Sicilian-Defense-Smith-Morra-Gambit-2...cxd4-3.c3',[
    ['e2','e4','1. e4','Putih membuka pusat.'],['c7','c5','1... c5','Hitam memilih Pertahanan Sisilia.'],['d2','d4','2. d4','Putih membuka pusat sebelum struktur terbentuk.'],['c5','d4','2... cxd4','Pion c hitam menangkap di d4.'],['c2','c3','3. c3','Putih menawarkan pion untuk perkembangan cepat.'],['d4','c3','3... dxc3','Hitam menerima pion gambit.'],['b1','c3','4. Nxc3','Putih mengembangkan kuda sambil merebut kembali pion c3.']])
]
export const squareIndex=name=>(8-Number(name[1]))*8+'abcdefgh'.indexOf(name[0])
export const squareName=index=>`${'abcdefgh'[index%8]}${8-Math.floor(index/8)}`
const matches=(records,book,count)=>records.length>=count&&book.steps.slice(0,count).every((step,index)=>records[index].from===squareIndex(step.from)&&records[index].to===squareIndex(step.to))
export function identifyGambit(records){return GAMBIT_BOOK.filter(book=>matches(records,book,book.trigger)).sort((a,b)=>b.trigger-a.trigger)[0]||null}
export const isBookMove=(records,index)=>isCatalogBookMove(records,index)||GAMBIT_BOOK.some(book=>index<book.steps.length&&matches(records,book,index+1))

const pieceValues={P:100,N:320,B:330,R:500,Q:900,K:0}
const value=piece=>piece?pieceValues[piece[1]]:0
const perspective=(state,color)=>evaluateChessPosition(state)*(color==='b'?1:-1)
function scoreMove(before,move,color){
  const after=simulateChessMove(before,move,move.promotionChoice||'Q')
  const replies=allChessMoves(after)
  if(!replies.length)return kingInCheck(after,after.turn)?100000:0
  let worst=Infinity
  for(const reply of replies){
    const replyState=simulateChessMove(after,reply)
    const mate=kingInCheck(replyState,replyState.turn)&&allChessMoves(replyState).length===0
    let replyScore=mate?-100000:perspective(replyState,color)
    if(!mate&&reply.to===move.to&&value(after.board[move.to])>=300){
      const continuations=allChessMoves(replyState)
      if(continuations.length)replyScore=Math.max(...continuations.map(next=>perspective(simulateChessMove(replyState,next),color)))
    }
    worst=Math.min(worst,replyScore)
  }
  return worst
}
export function reviewChessMove(record,records,index){
  const {before,from,to,promotion='Q'}=record,color=before.turn
  const legalMoves=allChessMoves(before)
  const candidates=legalMoves.map(move=>({move,score:scoreMove(before,move,color)})).sort((a,b)=>b.score-a.score)
  const actualMove=legalMoves.find(move=>move.from===from&&move.to===to)
  if(!actualMove)return null
  const actualScore=scoreMove(before,{...actualMove,promotionChoice:promotion},color)
  const best=candidates[0],second=candidates[1],loss=Math.max(0,best.score-actualScore)
  const opening=identifyOpening(records.slice(0,index+1))||identifyGambit(records.slice(0,index+1))
  let label
  if(loss>=10000&&best.score<90000)label='Blunder'
  else if(best.score>=90000&&actualScore<90000)label='Miss'
  else if(isBookMove(records,index))label='Book'
  else if(loss>300)label='Blunder'
  else if(loss>150)label='Mistake'
  else if(loss>75)label='Inaccuracy'
  else if(loss<=15){
    const after=simulateChessMove(before,actualMove)
    const offered=allChessMoves(after).some(move=>move.to===to&&value(after.board[to])>=300)
    const netOffer=value(before.board[from])-value(record.capturedPiece)
    if(offered&&netOffer>=300&&best.score>=perspective(before,color)-40&&second&&best.score-second.score>80)label='Brilliant'
    else if(second&&best.score-second.score>130)label='Great Move'
    else label='Best'
  }else if(loss<=35)label='Excellent'
  else label='Good'
  const suggestion=`${squareName(best.move.from)}→${squareName(best.move.to)}`
  const lossText=loss>=10000?'peluang mat':`${(loss/100).toFixed(1)} pion`
  const explanations={
    Book:`Mengikuti jalur pembukaan${opening?` ${opening.name}`:''}. Langkah buku ini dinilai dari urutan teori, bukan angka posisi singkat.`,
    Brilliant:'Pengorbanan bidak yang tetap menjaga posisi menurut analisis lokal. Periksa kelanjutannya secara mandiri.',
    'Great Move':'Langkah terbaik yang jauh lebih kuat daripada alternatif lain pada pencarian singkat ini.',
    Best:'Pilihan terbaik dalam pencarian lokal singkat.',
    Excellent:'Hampir setara dengan pilihan terbaik dalam pencarian lokal singkat.',
    Good:'Langkah layak, meski ada pilihan yang sedikit lebih baik.',
    Inaccuracy:`Posisi memburuk sekitar ${lossText}. Coba bandingkan dengan ${suggestion}.`,
    Mistake:`Posisi memburuk sekitar ${lossText}. Alternatif lokal: ${suggestion}.`,
    Blunder:loss>=10000?`Langkah ini memungkinkan skakmat segera. Pertahanan lokal yang lebih baik: ${suggestion}.`:`Posisi memburuk sekitar ${lossText}. Alternatif lokal: ${suggestion}.`,
    Miss:`Peluang mat terlewat. Coba lihat ${suggestion}.`
  }
  return {label,from,to,color,move:`${squareName(from)} → ${squareName(to)}`,suggestion,loss,explanation:explanations[label]}
}
