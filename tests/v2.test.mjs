import test from 'node:test'
import assert from 'node:assert/strict'
import { parseExpression, numericalDerivative, trapezoid, simpson, parsePoints, linearRegression } from '../src/mathExpression.js'
import { pathways, pathwayFormulas } from '../src/pathways.js'
import { courses, lessons, questions, lessonQuestions, flashcards } from '../src/content.js'
import { practiceForLesson, isPracticeCorrect } from '../src/lessonPracticeBank.js'
import { addBurst, drawRunnerScene, entityPoint } from '../src/runnerVisual.js'
import { createRunnerDeck, nextRunnerGate } from '../src/runnerQuestions.js'
import { createRunnerAudio } from '../src/runnerAudio.js'
import { RUNNER_MAPS, QUIZ_SECONDS, mapForElapsed, speedForElapsed, spawnIntervalForElapsed, remainingQuizSeconds } from '../src/runnerRules.js'
import { localTutorReply } from '../src/tutorAgent.js'
import { newMines, revealMine, flagMine, newTicTacToe, playTicTacToe, newSudoku, enterSudoku, sudokuConflicts, newChess, allChessMoves, legalChessMoves, playChess } from '../src/profileGameRules.js'
import { CHESS_BOT_LEVELS, chooseChessBotMove, chooseTicTacToeBotMove } from '../src/profileGameBots.js'
import { GAMBIT_BOOK, identifyGambit, isBookMove, reviewChessMove, squareIndex } from '../src/chessLearning.js'
import { OPENING_CATALOG, catalogSteps, identifyOpening } from '../src/openingCatalog.js'
import { lessonVideos, chapterVideos } from '../src/learningVideos.js'

test('setiap pelajaran dan bab Academy memiliki video Indonesia dan ID pemutar',()=>{
 for(const lesson of lessons){
  const videos=lessonVideos[lesson.id]
  assert.ok(videos?.length,`Video untuk ${lesson.id} belum ada`)
  for(const video of videos){
   assert.match(video.url,/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/)
   assert.ok(video.title&&video.provider&&video.language)
   assert.equal(video.language,'Indonesia')
   assert.match(video.youtubeId,/^[\w-]{11}$/,`Pemutar video untuk ${lesson.id} belum siap`)
   assert.equal(new URL(video.url).searchParams.get('v'),video.youtubeId)
  }
 }
 for(const pathway of pathways)for(const chapter of pathway.chapters){
  const videos=chapterVideos[chapter.id]
  assert.ok(videos?.length,`Video untuk bab ${chapter.id} belum ada`)
  for(const video of videos){assert.equal(video.language,'Indonesia');assert.match(video.youtubeId,/^[\w-]{11}$/,`Pemutar video untuk bab ${chapter.id} belum siap`)}
 }
})

test('katalog Lichess memuat 3.865 jalur dan sampel langkahnya legal',()=>{
 assert.equal(OPENING_CATALOG.length,3865)
 assert.deepEqual(OPENING_CATALOG.reduce((out,item)=>(out[item.category]=(out[item.category]||0)+1,out),{}),{other:699,gambit:1315,defense:1851})
 assert.equal(new Set(OPENING_CATALOG.map(item=>item.id)).size,3865)
 for(let index=0;index<OPENING_CATALOG.length;index+=97){
  const opening=OPENING_CATALOG[index],steps=catalogSteps(opening)
  let game=newChess()
  assert.match(opening.eco,/^[A-E]\d{2}$/)
  assert.equal(steps.length,opening.uci.split(' ').length)
  for(const step of steps){const next=playChess(game,squareIndex(step.from),squareIndex(step.to));assert.notEqual(next,game,opening.name);game=next}
 }
 let game=newChess(),records=[]
 for(const [fromName,toName] of [['e2','e4'],['e7','e5'],['f2','f4']]){const from=squareIndex(fromName),to=squareIndex(toName),next=playChess(game,from,to);records.push({before:game,after:next,from,to});game=next}
 assert.equal(identifyOpening(records)?.name,"King's Gambit")
})

test('buku delapan gambit berisi urutan sah, ide, risiko, dan rujukan',()=>{
 assert.equal(GAMBIT_BOOK.length,8)
 for(const book of GAMBIT_BOOK){
  let game=newChess(),records=[]
  assert.ok(book.idea&&book.risk&&book.source.startsWith('https://'),book.id)
  for(const step of book.steps){
   const from=squareIndex(step.from),to=squareIndex(step.to),next=playChess(game,from,to)
   assert.notEqual(next,game,`${book.id}: ${step.san}`)
   assert.ok(step.note,`${book.id}: ${step.san}`)
   records.push({before:game,after:next,from,to,color:game.turn})
   game=next
  }
  assert.equal(identifyGambit(records)?.id,book.id)
  assert.equal(isBookMove(records,book.trigger-1),true)
  assert.equal(reviewChessMove(records[book.trigger-1],records,book.trigger-1).label,'Book')
 }
})

test('ulasan langkah menandai kesalahan yang membuka skakmat dan memberi alternatif',()=>{
 let game=newChess(),records=[]
 for(const [fromName,toName] of [['f2','f3'],['e7','e5'],['g2','g4'],['d8','h4']]){
  const from=squareIndex(fromName),to=squareIndex(toName),next=playChess(game,from,to)
  records.push({before:game,after:next,from,to,color:game.turn});game=next
 }
 assert.match(game.result,/skakmat/)
 const review=reviewChessMove(records[2],records,2)
 assert.equal(review.label,'Blunder')
 assert.match(review.explanation,/skakmat segera/)
 assert.ok(review.suggestion&&review.suggestion!=='g2→g4')
})

test('bot Tic-Tac-Toe mengambil kemenangan dan memblokir ancaman',()=>{
 const game=newTicTacToe()
 assert.equal(chooseTicTacToeBotMove({...game,turn:'O',cells:['O','O',null,'X','X',null,null,null,null]}),2)
 assert.equal(chooseTicTacToeBotMove({...game,turn:'O',cells:['X','X',null,'O',null,null,null,null,null]}),2)
 assert.equal(chooseTicTacToeBotMove(game),null)
})

test('bot catur selalu memilih langkah sah saat bermain sebagai hitam',()=>{
 let game=playChess(newChess(),52,36)
 assert.deepEqual(CHESS_BOT_LEVELS.map(level=>level.elo),[400,800,1200,1600])
 assert.deepEqual(CHESS_BOT_LEVELS.map(level=>level.depth),[1,1,2,3])
 assert.ok(CHESS_BOT_LEVELS.every((level,index)=>index===0||level.noise<=CHESS_BOT_LEVELS[index-1].noise))
 for(const level of CHESS_BOT_LEVELS){
  const choice=chooseChessBotMove(game,level.elo,()=>.5)
  assert.ok(legalChessMoves(game,choice.from).some(m=>m.to===choice.to),`Elo ${level.elo}`)
 }
 for(let round=0;round<8&&!game.result;round++){
  const choice=chooseChessBotMove(game)
  assert.ok(choice,`giliran ${round+1}`)
  assert.ok(legalChessMoves(game,choice.from).some(m=>m.to===choice.to))
  game=playChess(game,choice.from,choice.to,choice.promotion)
  if(game.result)break
  const human=allChessMoves(game)[0]
  assert.ok(human)
  game=playChess(game,human.from,human.to)
 }
})

test('identitas bidak catur mengikuti gerak, rokade, dan promosi untuk animasi',()=>{
 const sq=name=>(8-Number(name[1]))*8+'abcdefgh'.indexOf(name[0])
 const move=(game,from,to,promotion)=>playChess(game,sq(from),sq(to),promotion)
 let game=newChess(),pawnId=game.pieceIds[sq('e2')]
 game=move(game,'e2','e4');assert.equal(game.pieceIds[sq('e4')],pawnId);assert.equal(game.pieceIds[sq('e2')],null)
 for(const [from,to] of [['e7','e5'],['g1','f3'],['b8','c6'],['f1','e2'],['g8','f6']])game=move(game,from,to)
 const rookId=game.pieceIds[sq('h1')]
 game=move(game,'e1','g1');assert.equal(game.pieceIds[sq('f1')],rookId)
 const board=Array(64).fill(null);board[sq('e1')]='wK';board[sq('e8')]='bK';board[sq('a7')]='wP'
 game={...newChess(),board,pieceIds:board.map((piece,index)=>piece?`piece-${index}`:null),castling:{wK:false,wQ:false,bK:false,bQ:false}}
 const promotedId=game.pieceIds[sq('a7')]
 game=move(game,'a7','a8','Q');assert.equal(game.pieceIds[sq('a8')],promotedId)
})

test('Minesweeper melindungi klik pertama, membuka petak, dan mengenali kemenangan',()=>{
 let game=revealMine(newMines(),40,()=>.42)
 assert.equal(game.cells[40].open,true)
 assert.equal(game.cells[40].mine,false)
 assert.equal(game.cells.filter(cell=>cell.mine).length,10)
 const mine=game.cells.findIndex(cell=>cell.mine)
 game=flagMine(game,mine);assert.equal(game.cells[mine].flag,true)
 game=flagMine(game,mine);assert.equal(game.cells[mine].flag,false)
 for(let i=0;i<81;i++)if(!game.cells[i].mine)game=revealMine(game,i)
 assert.equal(game.status,'won')
})

test('Tic-Tac-Toe mengenali garis menang dan mengunci papan',()=>{
 let game=newTicTacToe()
 for(const index of [0,3,1,4,2])game=playTicTacToe(game,index)
 assert.equal(game.winner,'X')
 assert.equal(playTicTacToe(game,5),game)
})

test('Sudoku menghasilkan solusi valid dan menerima isian hingga selesai',()=>{
 let game=newSudoku(()=>.42)
 assert.ok(game.puzzle.filter(Boolean).length>=30)
 for(let i=0;i<81;i++)assert.equal(sudokuConflicts(game.solution,i,game.solution[i]),false)
 const empty=game.board.findIndex(value=>!value)
 game=enterSudoku(game,empty,game.solution[empty]);assert.equal(game.board[empty],game.solution[empty])
 for(let i=0;i<81;i++)if(!game.puzzle[i])game=enterSudoku(game,i,game.solution[i])
 assert.equal(game.won,true)
})

test('Catur menjalankan langkah legal, skakmat, rokade, en passant, dan promosi',()=>{
 const sq=name=>(8-Number(name[1]))*8+'abcdefgh'.indexOf(name[0])
 const move=(game,from,to,promotion)=>playChess(game,sq(from),sq(to),promotion)
 let game=newChess();assert.equal(allChessMoves(game).length,20)
 assert.equal(move(game,'e2','e5'),game)
 for(const [from,to] of [['f2','f3'],['e7','e5'],['g2','g4'],['d8','h4']])game=move(game,from,to)
 assert.match(game.result,/skakmat/)
 assert.equal(allChessMoves(game).length,0)
 game=newChess()
 for(const [from,to] of [['e2','e4'],['e7','e5'],['g1','f3'],['b8','c6'],['f1','e2'],['g8','f6']])game=move(game,from,to)
 assert.ok(legalChessMoves(game,sq('e1')).some(m=>m.to===sq('g1')))
 game=move(game,'e1','g1');assert.equal(game.board[sq('g1')],'wK');assert.equal(game.board[sq('f1')],'wR')
 game=newChess()
 for(const [from,to] of [['e2','e4'],['a7','a6'],['e4','e5'],['d7','d5'],['e5','d6']])game=move(game,from,to)
 assert.equal(game.board[sq('d5')],null);assert.equal(game.board[sq('d6')],'wP')
 const board=Array(64).fill(null);board[sq('e1')]='wK';board[sq('e8')]='bK';board[sq('a7')]='wP'
 game={...newChess(),board,castling:{wK:false,wQ:false,bK:false,bQ:false}}
 game=move(game,'a7','a8','N');assert.equal(game.board[sq('a8')],'wN')
})

test('parser menghormati prioritas operator dan menolak kode arbitrer',()=>{
 assert.equal(parseExpression('-x^2+3*x')(2),2)
 assert.ok(Math.abs(parseExpression('sin(pi/2)')(0)-1)<1e-12)
 assert.equal(parseExpression('sqrt(9)+abs(-2)')(0),5)
 assert.throws(()=>parseExpression('alert(1)'))
 assert.throws(()=>parseExpression('x;process.exit()'))
})
test('turunan dan integral numerik dekat nilai analitik',()=>{
 const f=parseExpression('x^2')
 assert.ok(Math.abs(numericalDerivative(f,3)-6)<1e-6)
 assert.ok(Math.abs(trapezoid(f,0,1,100)-1/3)<2e-5)
 assert.ok(Math.abs(simpson(f,0,1,10)-1/3)<1e-12)
 assert.throws(()=>simpson(f,0,1,3))
})
test('data grafik dan regresi linear konsisten',()=>{
 const points=parsePoints('x,y\n0,1\n1,3\n2,5')
 const fit=linearRegression(points)
 assert.equal(fit.slope,2)
 assert.equal(fit.intercept,1)
 assert.equal(fit.r2,1)
 assert.throws(()=>parsePoints('x,y\n1,abc'))
})
test('setiap bab memiliki materi, formula, latihan, dan tautan lab',()=>{
 const ids=new Set(pathwayFormulas.map(f=>f.id))
 assert.equal(pathways.length,3)
 assert.equal(pathways.reduce((n,p)=>n+p.chapters.length,0),16)
 for(const path of pathways)for(const chapter of path.chapters){
  assert.ok(chapter.topics.length>=4,chapter.id)
  assert.ok(chapter.formulaIds.every(id=>ids.has(id)),chapter.id)
  assert.ok(chapter.worked.length>=3,chapter.id)
  assert.ok(chapter.check.solution&&Number.isFinite(chapter.check.answer),chapter.id)
  assert.ok(chapter.lab,chapter.id)
 }
 for(const formula of pathwayFormulas)assert.ok(formula.assumptions&&formula.example&&formula.application,formula.id)
})

test('API tutor membedakan mode lokal tanpa kunci',async()=>{
 const {handler}=await import('../server.mjs')
 const previous=process.env.OPENAI_API_KEY;delete process.env.OPENAI_API_KEY
 function res(){return {status:0,body:'',writeHead(code){this.status=code},end(body){this.body=body||''}}}
 try{
  const status=res();await handler({url:'/api/tutor/status',method:'GET'},status)
  assert.equal(status.status,200);assert.equal(JSON.parse(status.body).available,false)
  const tutor=res();await handler({url:'/api/tutor',method:'POST'},tutor)
  assert.equal(tutor.status,503);assert.match(JSON.parse(tutor.body).error,/belum dikonfigurasi/)
 }finally{if(previous===undefined)delete process.env.OPENAI_API_KEY;else process.env.OPENAI_API_KEY=previous}
})

test('materi tambahan terhubung ke semua mata kuliah dan soal memiliki kunci valid',()=>{
 assert.equal(courses.length,5)
 assert.equal(lessons.length,35)
 assert.equal(questions.length,433)
 assert.equal(lessonQuestions.length,350)
 assert.equal(flashcards.length,30)
 assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length)
 assert.equal(new Set(questions.map(q=>q.id)).size,questions.length)
 for(const course of courses){
  assert.equal(course.lessonIds.length,7,course.id)
  assert.ok(questions.filter(q=>q.course===course.id).length>=12,course.id)
  assert.ok(course.lessonIds.every(id=>lessons.some(l=>l.id===id)),course.id)
 }
 for(const lesson of lessons){
  const checks=practiceForLesson(lesson)
  assert.equal(checks.length,10,lesson.id)
  assert.equal(new Set(checks.map(p=>p.question)).size,10,lesson.id)
  assert.ok(checks.every(p=>Number.isFinite(p.answer)&&p.explanation),lesson.id)
  assert.equal(lessonQuestions.filter(q=>q.lessonId===lesson.id).length,10,lesson.id)
  if(lesson.concepts)assert.ok(lesson.concepts.length>=3,lesson.id)
 }
 for(const question of questions){
  assert.ok(question.solution&&question.prompt,question.id)
  if(question.kind==='choice')assert.ok(question.answer>=0&&question.answer<question.options.length,question.id)
  else assert.ok(Number.isFinite(question.answer),question.id)
 }
})

test('penilaian latihan mendukung angka desimal dan pilihan ganda',()=>{
 const numeric={type:'number',answer:2.5,tolerance:.001}
 const choice={type:'choice',answer:2,options:['A','B','C']}
 assert.equal(isPracticeCorrect(numeric,'2,5'),true)
 assert.equal(isPracticeCorrect(numeric,'2,4'),false)
 assert.equal(isPracticeCorrect(choice,'2'),true)
 assert.equal(isPracticeCorrect(choice,'1'),false)
 assert.equal(isPracticeCorrect(choice,''),false)
})

test('dek SAWIT RUN mencampur topik, tidak mengulang bidang berurutan, dan menjaga kunci',()=>{
 const deck=createRunnerDeck(()=>.42)
 const runnerCount=questions.filter(q=>!q.lessonId).length
 assert.equal(deck.length,runnerCount)
 assert.equal(new Set(deck.map(q=>q.id)).size,runnerCount)
 assert.equal(new Set(deck.map(q=>q.course)).size,5)
 for(let i=0;i<deck.length;i++){
  assert.ok(deck[i].choices.length>=3,deck[i].id)
  assert.ok(deck[i].answer>=0&&deck[i].answer<deck[i].choices.length,deck[i].id)
  if(i>0)assert.notEqual(deck[i].course,deck[i-1].course)
 }
 const game={questionDeck:[],lastCourse:null}
 for(let i=0;i<runnerCount+1;i++)nextRunnerGate(game,()=>.42)
 assert.ok(game.lastCourse)
})

test('visual SAWIT RUN dapat menggambar entitas dan efek peristiwa',()=>{
 const gradient={addColorStop(){}}
 const context=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get(target,key){return key in target?target[key]:()=>{}}})
 const game={visualLane:0,lane:0,jump:0,runPhase:0,distance:10,invulnerable:0,shake:0,flash:0,entities:[{lane:0,z:.6,type:'obstacle'},{lane:1,z:.7,type:'token',phase:0},{lane:-1,z:.5,type:'quiz'}],particles:[],pickups:[],labels:[]}
 assert.ok(entityPoint(1,.8).x>entityPoint(0,.8).x)
 addBurst(game,480,300,'hit',true)
 addBurst(game,480,300,'coin',true)
 for(const map of RUNNER_MAPS){game.map=map.id;game.mapFlash=map.id==='api'?1:0;drawRunnerScene(context,game,1000,true)}
 assert.ok(game.particles.length>=10)
 assert.equal(game.pickups.length,1)
})

test('SAWIT RUN mempercepat objek, mengganti map, dan membatasi soal dua belas detik',()=>{
 assert.deepEqual(RUNNER_MAPS.map(m=>m.id),['sawit','api','laut','angkasa'])
 assert.equal(mapForElapsed('sawit',0),'sawit')
 assert.equal(mapForElapsed('sawit',20),'api')
 assert.equal(mapForElapsed('sawit',40),'laut')
 assert.equal(mapForElapsed('sawit',60),'angkasa')
 assert.equal(mapForElapsed('laut',20),'angkasa')
 assert.ok(speedForElapsed(60)>speedForElapsed(20)>speedForElapsed(0))
 assert.ok(spawnIntervalForElapsed(60)<spawnIntervalForElapsed(0))
 assert.equal(QUIZ_SECONDS,12)
 assert.equal(remainingQuizSeconds(12000,0),12)
 assert.equal(remainingQuizSeconds(12000,11500),1)
 assert.equal(remainingQuizSeconds(12000,12000),0)
})

test('asisten lokal menjelaskan konsep, menjaga konteks, dan menghitung satuan',()=>{
 assert.match(localTutorReply('Apa beda limit kiri dan kanan?','kalkulus').text,/limit dua sisi tidak ada/i)
 assert.match(localTutorReply('Hitung percepatan jika gaya 12 N dan massa 3 kg.','fisika').text,/4 m\/s²/)
 assert.match(localTutorReply('Berapa mol dalam 40 g jika massa molar 20 g\/mol?','kimia').text,/2 mol/)
 assert.match(localTutorReply('Konversi biner 1011 ke desimal.','komputer').text,/11₁₀/)
 assert.match(localTutorReply('beri contoh','kalkulus','Kapan aturan rantai digunakan?').text,/6x\(x²\+1\)²/)
 assert.equal(localTutorReply('','fisika'),null)
})

test('musik SAWIT RUN dapat mulai, berhenti, dan dimatikan tanpa kebocoran timer',()=>{
 const previous=globalThis.window
 let timers=0
 const param={setValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){},setTargetAtTime(){}}
 const node=()=>({gain:param,frequency:param,connect(){return this},disconnect(){},start(){},stop(){}})
 class MockAudioContext{currentTime=0;state='running';sampleRate=44100;destination=node();createOscillator(){return node()}createGain(){return node()}createBufferSource(){return node()}createBiquadFilter(){return {...node(),frequency:{value:0}}}createBuffer(){return {getChannelData:()=>new Float32Array(100)}}close(){return Promise.resolve()}resume(){return Promise.resolve()}}
 globalThis.window={AudioContext:MockAudioContext,setInterval(){timers++;return timers},clearInterval(){timers--},setTimeout(fn){fn()}}
 try{const audio=createRunnerAudio();audio.unlock();audio.startMusic();assert.equal(timers,1);audio.play.coin();audio.stopMusic();assert.equal(timers,0);audio.setEnabled(false);audio.startMusic();assert.equal(timers,0);audio.close()}finally{globalThis.window=previous}
})
