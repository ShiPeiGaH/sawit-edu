import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Gamepad2, Music2, Puzzle, Sparkles } from 'lucide-react'
import ProfileGames from './ProfileGames'
import { go } from './useLearning'

const games=[
 {id:'ludo',title:'Ludo',category:'Papan',art:'🎲',tone:'ludo',players:'4 pemain',description:'Balapan pion, rebut petak aman, dan capai rumah sebelum lawan.',how:'Lempar dadu. Angka enam membuka pion dari markas. Pilih pion yang menyala untuk bergerak.'},
 {id:'chess',title:'Catur',category:'Strategi',art:'♞',tone:'chess',players:'Bot atau 2 pemain',description:'Uji strategi lewat permainan catur dan pelajari pembukaan.',how:'Pilih bidak lalu petak tujuan. Gunakan mode bot atau bergantian di satu perangkat.'},
 {id:'mines',title:'Minesweeper',category:'Logika',art:'💣',tone:'mines',players:'1 pemain',description:'Buka petak aman dan tandai ranjau dengan petunjuk angka.',how:'Angka menunjukkan jumlah ranjau di delapan petak sekitarnya. Buka semua petak aman.'},
 {id:'tic',title:'Tic-Tac-Toe',category:'Strategi',art:'✕○',tone:'tic',players:'Bot atau 2 pemain',description:'Susun tiga simbol dalam satu garis dan baca langkah lawan.',how:'Pilih petak kosong. Buat garis tiga simbol secara horizontal, vertikal, atau diagonal.'},
 {id:'sudoku',title:'Sudoku',category:'Logika',art:'▦',tone:'sudoku',players:'1 pemain',description:'Lengkapi kisi angka dengan deduksi dan konsentrasi.',how:'Isi angka 1 sampai 9 tanpa pengulangan pada setiap baris, kolom, dan kotak 3 × 3.'},
]
const filters=['Semua','Papan','Strategi','Logika']
export default function Arcade(){
 const [selected,setSelected]=useState(null),[filter,setFilter]=useState('Semua'),reduceMotion=useReducedMotion()
 const visible=games.filter(g=>filter==='Semua'||g.category===filter)
 return <div className="page-pad arcade-page">
  <div className="page-heading arcade-heading"><div><span className="eyebrow"><Sparkles size={13}/> SAWIT ARCADE · PLAY, RELAX & RECHARGE</span><h1>Waktunya isi ulang<span className="gold-dot">.</span></h1><p>Game singkat untuk jeda belajar. Semua permainan berjalan langsung di browser.</p></div><button className="ghost-btn arcade-return" onClick={()=>go('learn')}><ArrowLeft size={16}/> Kembali belajar</button></div>
  <section className="arcade-hero"><div><span className="arcade-kicker"><Gamepad2 size={15}/> MINI GAME CENTER</span><h2>Main santai,<br/><em>pikiran kembali segar.</em></h2><p>Pilih tantangan, atur suara di dalam game, lalu lanjutkan belajar kapan saja.</p><button className="primary-btn" onClick={()=>document.getElementById('arcade-library')?.scrollIntoView({behavior:reduceMotion?'instant':'smooth',block:'start'})}>Jelajahi game <ArrowUpRight size={17}/></button></div><div className="arcade-hero-art" aria-hidden="true"><span className="arcade-orbit orbit-one"/><span className="arcade-orbit orbit-two"/><span className="arcade-hero-die">🎲</span><span className="arcade-hero-spark">✦</span><span className="arcade-leaf">〰</span></div></section>
  <section id="arcade-library" className="arcade-library"><div className="arcade-library-head"><div><span className="eyebrow">PERPUSTAKAAN PERMAINAN</span><h2>Pilih arena</h2></div><div className="arcade-filters" role="group" aria-label="Filter kategori">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={filter===f?'active':''} aria-pressed={filter===f}>{f}</button>)}</div></div>
   <div className="arcade-card-grid">{visible.map((g,i)=><motion.button key={g.id} initial={reduceMotion?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.24,delay:i*.035}} whileHover={reduceMotion?undefined:{y:-5}} className={`arcade-card ${selected===g.id?'selected':''}`} onClick={()=>{setSelected(g.id);setTimeout(()=>document.getElementById('arcade-active-game')?.scrollIntoView({behavior:reduceMotion?'instant':'smooth',block:'start'}),60)}} aria-pressed={selected===g.id}><span className={`arcade-card-art ${g.tone}`}><span>{g.art}</span><small>{g.category}</small></span><span className="arcade-card-copy"><strong>{g.title}</strong><span>{g.description}</span><small>{g.players}</small></span><ArrowUpRight className="arcade-card-arrow" size={17}/></motion.button>)}</div>
  </section>
  {selected?<section id="arcade-active-game" className="arcade-active-game"><div className="arcade-active-head"><div><span className="eyebrow">SEDANG DIMAINKAN</span><h2>{games.find(g=>g.id===selected)?.title}</h2><p>{games.find(g=>g.id===selected)?.how}</p></div><button className="mini-game-reset" onClick={()=>setSelected(null)}>Tutup game</button></div><div className="arcade-sound-note"><Music2 size={15}/> Pengaturan musik dan efek suara tersedia di dalam game yang mendukung audio.</div><ProfileGames key={selected} initialGame={selected} arcade/></section>:<section className="arcade-instructions"><Puzzle size={20}/><div><strong>Petunjuk sebelum bermain</strong><p>Pilih kartu untuk membuka permainan dan membaca cara mainnya. Progres belajar Anda tetap tersimpan saat kembali ke materi.</p></div></section>}
 </div>
}
