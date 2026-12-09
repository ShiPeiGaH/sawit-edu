import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Lightbulb, Search, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { newChess, playChess } from './profileGameRules.js'
import { GAMBIT_BOOK, reviewChessMove, squareIndex } from './chessLearning.js'
import { OPENING_CATALOG, catalogSteps } from './openingCatalog.js'

const glyph={wK:'♔',wQ:'♕',wR:'♖',wB:'♗',wN:'♘',wP:'♙',bK:'♚',bQ:'♛',bR:'♜',bB:'♝',bN:'♞',bP:'♟'}
const labelColors={Book:'book',Brilliant:'brilliant','Great Move':'great',Best:'best',Excellent:'excellent',Good:'good',Inaccuracy:'inaccuracy',Mistake:'mistake',Blunder:'blunder',Miss:'miss'}
function StudyBoard({game}){return <div className="chess-study-board" role="img" aria-label="Posisi papan catur dari langkah yang dipilih">{game.board.map((piece,index)=><span key={index} className={`${(Math.floor(index/8)+index%8)%2?'dark':'light'} ${game.lastMove?.includes(index)?'last':''}`}>{piece&&<b className={piece[0]==='w'?'white-piece':'black-piece'}>{glyph[piece]}</b>}</span>)}</div>}

const categoryTitle={gambit:'Gambit',defense:'Pertahanan',other:'Pembukaan & variasi'}
const pageSize=24
function catalogLesson(item){
  const summary=item.category==='gambit'?'Jalur ini memuat tawaran materi atau inisiatif. Pelajari urutan sebelum menilai apakah pengorbanan menguntungkan.':item.category==='defense'?'Jalur ini menunjukkan cara hitam merespons rencana putih. Perhatikan pusat, perkembangan bidak, dan keamanan raja.':'Jalur ini adalah salah satu nama pembukaan atau variasi yang tercatat dalam katalog ECO.'
  const idea=item.category==='gambit'?'Cari kompensasi berupa tempo, ruang, atau serangan setelah materi ditawarkan.':item.category==='defense'?'Bandingkan struktur pion dan petak yang dikuasai kedua pihak.':'Perhatikan kapan bidak ringan berkembang dan kapan raja melakukan rokade.'
  return {...item,side:categoryTitle[item.category],summary,idea,risk:'Urutan ini satu contoh jalur; lawan dapat memilih cabang lain. Periksa posisi, bukan hanya menghafal nama.',steps:catalogSteps(item)}
}
export function GambitBook(){
  const [chosen,setChosen]=useState({kind:'guide',id:GAMBIT_BOOK[0].id})
  const [step,setStep]=useState(0)
  const [query,setQuery]=useState('')
  const [category,setCategory]=useState('all')
  const [volume,setVolume]=useState('all')
  const [page,setPage]=useState(0)
  const book=useMemo(()=>chosen.kind==='guide'?GAMBIT_BOOK.find(item=>item.id===chosen.id)||GAMBIT_BOOK[0]:catalogLesson(OPENING_CATALOG[Number(chosen.id)]||OPENING_CATALOG[0]),[chosen])
  const filtered=useMemo(()=>{
    const q=query.trim().toLowerCase()
    return OPENING_CATALOG.filter(item=>(category==='all'||item.category===category)&&(volume==='all'||item.eco[0]===volume)&&(!q||`${item.name} ${item.eco} ${item.pgn}`.toLowerCase().includes(q)))
  },[query,category,volume])
  const visible=filtered.slice(page*pageSize,(page+1)*pageSize)
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize))
  const selectGuide=id=>{setChosen({kind:'guide',id});setStep(0)}
  const selectCatalog=item=>{setChosen({kind:'catalog',id:item.id.slice(8)});setStep(0)}
  const preview=useMemo(()=>{let game=newChess();for(let i=0;i<=step;i++){const item=book.steps[i];game=playChess(game,squareIndex(item.from),squareIndex(item.to))}return game},[book,step])
  const current=book.steps[step]
  return <section className="chess-study" aria-label="Buku pembukaan catur"><div className="chess-study-heading"><div><span className="eyebrow"><BookOpen size={13}/> BUKU PEMBUKAAN</span><h3>Jelajahi {OPENING_CATALOG.length.toLocaleString('id-ID')} jalur catur</h3><p>Cari nama gambit, pertahanan, pembukaan, variasi, atau kode ECO. Setiap jalur dapat diputar langkah demi langkah di papan.</p></div></div>
    <div className="opening-featured"><span>PANDUAN MENDALAM</span><div>{GAMBIT_BOOK.map(item=><button key={item.id} className={chosen.kind==='guide'&&chosen.id===item.id?'active':''} onClick={()=>selectGuide(item.id)}>{item.name}</button>)}</div></div>
    <div className="opening-filters"><label className="opening-search"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}} placeholder="Cari nama, ECO, atau langkah..." aria-label="Cari pembukaan catur"/></label><select value={category} onChange={e=>{setCategory(e.target.value);setPage(0)}} aria-label="Filter jenis pembukaan"><option value="all">Semua jenis</option><option value="gambit">Gambit</option><option value="defense">Pertahanan</option><option value="other">Nama lain</option></select><select value={volume} onChange={e=>{setVolume(e.target.value);setPage(0)}} aria-label="Filter volume ECO"><option value="all">Semua ECO</option>{'ABCDE'.split('').map(letter=><option key={letter} value={letter}>ECO {letter}</option>)}</select></div>
    <div className="opening-catalog-layout"><div className="opening-results"><div className="opening-result-head"><strong>{filtered.length.toLocaleString('id-ID')} jalur</strong><span>Halaman {page+1}/{pages}</span></div><div className="opening-result-list">{visible.map(item=><button key={item.id} className={chosen.kind==='catalog'&&chosen.id===item.id.slice(8)?'active':''} onClick={()=>selectCatalog(item)}><span>{item.eco} · {categoryTitle[item.category]}</span><strong>{item.name}</strong><small>{item.pgn}</small></button>)}{!visible.length&&<p>Tidak ada pembukaan yang cocok. Coba nama atau kode ECO lain.</p>}</div><div className="opening-pages"><button onClick={()=>setPage(p=>Math.max(0,p-1))} disabled={page===0}>Sebelumnya</button><button onClick={()=>setPage(p=>Math.min(pages-1,p+1))} disabled={page>=pages-1}>Berikutnya</button></div></div>
      <div className="gambit-lesson"><div className="gambit-board"><StudyBoard game={preview}/><div className="gambit-controls"><button onClick={()=>setStep(i=>Math.max(0,i-1))} disabled={step===0} aria-label="Langkah sebelumnya"><ArrowLeft size={17}/></button><span>Langkah {step+1} / {book.steps.length}</span><button onClick={()=>setStep(i=>Math.min(book.steps.length-1,i+1))} disabled={step===book.steps.length-1} aria-label="Langkah berikutnya"><ArrowRight size={17}/></button></div></div><div className="gambit-copy"><span className="gambit-side">{chosen.kind==='guide'?'PANDUAN GAMBIT':`${book.eco} · ${book.side.toUpperCase()}`}</span><h4>{book.name}</h4><p>{book.summary}</p><div className="gambit-step"><span>{current.san}</span><strong>{current.note}</strong></div><div className="gambit-line">{book.steps.map((item,index)=><button key={index} className={step===index?'active':''} onClick={()=>setStep(index)} aria-label={`Tampilkan ${item.san}`}>{item.san}</button>)}</div><div className="gambit-insight"><Lightbulb size={17}/><p><strong>Ide:</strong> {book.idea}<br/><strong>Waspada:</strong> {book.risk}</p></div><a href={book.source} target="_blank" rel="noreferrer">Lihat sumber urutan langkah <ExternalLink size={14}/></a></div></div>
    </div><p className="opening-source-note">Katalog nama dan urutan berasal dari proyek Lichess Chess Openings (CC0). Delapan panduan mendalam ditulis khusus untuk SAWIT.EDU; catatan langkah pada katalog besar disusun dari gerak bidak, bukan analisis mesin.</p>
  </section>
}

export function ChessReview({records,mode,result}){
  const [review,setReview]=useState({items:[],progress:0,done:false})
  const [selected,setSelected]=useState(0)
  const reduceMotion=useReducedMotion()
  useEffect(()=>{
    let canceled=false
    setReview({items:[],progress:0,done:false});setSelected(0)
    async function run(){
      const items=[]
      for(let index=0;index<records.length;index++){
        await new Promise(resolve=>window.setTimeout(resolve,0))
        if(canceled)return
        if(mode==='multi'||records[index].color==='w'){
          const item=reviewChessMove(records[index],records,index)
          if(item)items.push({...item,index,after:records[index].after})
        }
        setReview({items:[...items],progress:index+1,done:index===records.length-1})
      }
    }
    run()
    return()=>{canceled=true}
  },[records,mode,result])
  const current=review.items[selected]||review.items[0]
  const counts=review.items.reduce((out,item)=>(out[item.label]=(out[item.label]||0)+1,out),{})
  return <section className="chess-review" aria-label="Evaluasi partai catur"><div className="chess-study-heading"><div><span className="eyebrow"><Sparkles size={13}/> ULASAN PARTAI</span><h3>Evaluasi setiap gerakan</h3><p>{mode==='bot'?'Langkah Anda sebagai putih':'Langkah kedua pemain'} dinilai dari pencarian lokal singkat. Label ini adalah perkiraan edukatif, bukan analisis mesin profesional.</p></div></div>{!review.done&&<div className="chess-review-loading"><span>Menganalisis {review.progress} / {records.length} langkah...</span><div><i style={{width:`${records.length?review.progress/records.length*100:0}%`}}/></div></div>}{review.done&&<><div className="chess-review-summary">{Object.entries(counts).map(([label,count])=><span key={label} className={`chess-label ${labelColors[label]}`}>{label} <b>{count}</b></span>)}</div><p className="chess-review-legend"><strong>Arti label:</strong> Book = teori pembukaan; Best/Excellent/Good = pilihan kuat; Great Move = pilihan yang menonjol; Brilliant = pengorbanan bidak yang tetap layak menurut analisis lokal; Inaccuracy/Mistake/Blunder = penurunan posisi; Miss = peluang mat terlewat.</p><div className="chess-review-layout"><div className="chess-review-list" role="list" aria-label="Daftar penilaian langkah">{review.items.map((item,index)=><button role="listitem" key={index} className={selected===index?'active':''} onClick={()=>setSelected(index)}><span>{Math.floor(item.index/2)+1}{item.color==='w'?'.':'...'}</span><strong>{item.move}</strong><em className={`chess-label ${labelColors[item.label]}`}>{item.label}</em></button>)}</div>{current&&<motion.div key={current.index} initial={reduceMotion?false:{opacity:0,y:7}} animate={{opacity:1,y:0}} className="chess-review-detail"><StudyBoard game={current.after}/><div><span className={`chess-label ${labelColors[current.label]}`}>{current.label}</span><h4>Langkah {Math.floor(current.index/2)+1}{current.color==='w'?'.':'...'} {current.move}</h4><p>{current.explanation}</p>{!['Book','Best','Brilliant','Great Move'].includes(current.label)&&<small>Alternatif lokal: {current.suggestion}</small>}</div></motion.div>}</div><p className="chess-review-disclaimer">Perkiraan dibuat dari nilai materi, posisi, satu balasan lawan, dan lanjutan terbatas untuk pengorbanan bidak. Istilah Brilliant, Great Move, dan Blunder di sini tidak mengikuti algoritme resmi Chess.com.</p></>}</section>
}
