import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Music2, RotateCcw, Trophy, VolumeX } from 'lucide-react'

const COLORS=[{id:'red',name:'Merah',color:'#e45b53',start:0},{id:'green',name:'Hijau',color:'#4caa70',start:13},{id:'yellow',name:'Kuning',color:'#e9b94e',start:26},{id:'blue',name:'Biru',color:'#5a8fdf',start:39}]
const SAFE=[0,8,13,21,26,34,39,47]
const xy=i=>{const a=(i/52)*Math.PI*2-Math.PI/2;return [150+Math.cos(a)*93,150+Math.sin(a)*93]}
const initial=()=>({players:COLORS.map(p=>({tokens:[-1,-1,-1,-1],done:0})),turn:0,dice:null,rolled:false,winner:null,log:'Giliran Merah. Lempar dadu untuk memulai.'})
function positionFor(player,pos){const route=(player.start+pos)%52;return xy(route)}
function tokenPosition(player,pos,index){
 if(pos<0){const slot=[[33,39],[66,39],[33,66],[66,66]][index],offsets=[[0,0],[200,0],[200,200],[0,200]][player];return [slot[0]+offsets[0],slot[1]+offsets[1]]}
 if(pos>=52)return [150+(player===0?-1:player===1?1:0)*(56-pos)*6,150+(player===2?1:player===3?-1:0)*(56-pos)*6]
 return positionFor(COLORS[player],pos)
}
function rollDie(){return Math.floor(Math.random()*6)+1}
function audioContext(){const Context=window.AudioContext||window.webkitAudioContext;return Context?new Context():null}
function playDiceSound(context){
 if(!context)return
 const now=context.currentTime,buffer=context.createBuffer(1,context.sampleRate*.34,context.sampleRate),data=buffer.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)
 const noise=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain()
 noise.buffer=buffer;filter.type='bandpass';filter.frequency.setValueAtTime(1250,now);filter.Q.value=.7;gain.gain.setValueAtTime(.001,now);gain.gain.exponentialRampToValueAtTime(.34,now+.018);gain.gain.exponentialRampToValueAtTime(.001,now+.32);noise.connect(filter).connect(gain).connect(context.destination);noise.start(now);noise.stop(now+.34)
}
function playTokenSound(context,{launch=false,steps=1}){
 if(!context)return
 const now=context.currentTime
 if(launch){const tone=context.createOscillator(),gain=context.createGain();tone.type='sine';tone.frequency.setValueAtTime(360,now);tone.frequency.exponentialRampToValueAtTime(720,now+.12);gain.gain.setValueAtTime(.24,now);gain.gain.exponentialRampToValueAtTime(.001,now+.2);tone.connect(gain).connect(context.destination);tone.start(now);tone.stop(now+.21)}
 const count=Math.max(1,Math.min(6,steps))
 for(let i=0;i<count;i++){const start=now+(launch?0.15:0)+i*.075,osc=context.createOscillator(),gain=context.createGain();osc.type='triangle';osc.frequency.setValueAtTime(i%2?510:620,start);osc.frequency.exponentialRampToValueAtTime(260,start+.045);gain.gain.setValueAtTime(.001,start);gain.gain.exponentialRampToValueAtTime(.14,start+.008);gain.gain.exponentialRampToValueAtTime(.001,start+.06);osc.connect(gain).connect(context.destination);osc.start(start);osc.stop(start+.065)}
}
export default function LudoGame(){
 const reduceMotion=useReducedMotion()
 const [mode,setMode]=useState('bot'),[game,setGame]=useState(initial),[rolling,setRolling]=useState(false),[diceFace,setDiceFace]=useState(null),[musicEnabled,setMusicEnabled]=useState(true),[musicPlaying,setMusicPlaying]=useState(false)
 const timers=useRef([]),musicTimer=useRef(null),musicGain=useRef(null)
 const soundContext=useRef(null),lastTokens=useRef(null)
 if(!lastTokens.current)lastTokens.current=game.players.flatMap(p=>p.tokens)
 const reset=()=>{timers.current.forEach(clearTimeout);timers.current=[];setRolling(false);setDiceFace(null);setGame(initial())}
 const stopMusic=()=>{if(musicTimer.current){clearInterval(musicTimer.current);musicTimer.current=null}if(musicGain.current){try{musicGain.current.gain.cancelScheduledValues(soundContext.current.currentTime);musicGain.current.gain.setTargetAtTime(0,soundContext.current.currentTime,.12)}catch{}musicGain.current=null}setMusicPlaying(false)}
 const startMusic=()=>{try{soundContext.current ||= audioContext();const context=soundContext.current;if(!context||musicTimer.current)return;context.resume();const bus=context.createGain();bus.gain.value=.28;bus.connect(context.destination);musicGain.current=bus;const melody=[261.63,329.63,392,329.63,293.66,349.23,440,349.23,220,261.63,329.63,261.63,196,246.94,293.66,246.94];let beat=0;const playNote=()=>{const now=context.currentTime,frequency=melody[beat%melody.length],osc=context.createOscillator(),gain=context.createGain();osc.type='sine';osc.frequency.value=frequency;gain.gain.setValueAtTime(.001,now);gain.gain.linearRampToValueAtTime(.22,now+.035);gain.gain.exponentialRampToValueAtTime(.001,now+.38);osc.connect(gain).connect(bus);osc.start(now);osc.stop(now+.4);if(beat%4===0){const bass=context.createOscillator(),bg=context.createGain();bass.type='triangle';bass.frequency.value=frequency/2;bg.gain.setValueAtTime(.001,now);bg.gain.linearRampToValueAtTime(.12,now+.06);bg.gain.exponentialRampToValueAtTime(.001,now+.48);bass.connect(bg).connect(bus);bass.start(now);bass.stop(now+.5)}beat++};playNote();musicTimer.current=setInterval(playNote,420);setMusicPlaying(true)}catch{setMusicPlaying(false)}}
 const toggleMusic=()=>{if(musicPlaying){setMusicEnabled(false);stopMusic()}else{setMusicEnabled(true);startMusic()}}
 const animateDice=onResult=>{if(rolling)return;try{soundContext.current ||= audioContext();playDiceSound(soundContext.current);if(musicEnabled)startMusic()}catch{}setRolling(true);const interval=setInterval(()=>setDiceFace(rollDie()),75);const timeout=setTimeout(()=>{clearInterval(interval);const result=rollDie();setDiceFace(result);setRolling(false);onResult(result)},850);timers.current=[timeout,interval]}
 useEffect(()=>()=>{timers.current.forEach(clearTimeout);if(musicTimer.current)clearInterval(musicTimer.current);if(musicGain.current&&soundContext.current)try{musicGain.current.gain.setTargetAtTime(0,soundContext.current.currentTime,.05)}catch{}},[])
 useEffect(()=>{const current=game.players.flatMap(p=>p.tokens),previous=lastTokens.current;for(let i=0;i<current.length;i++){if(current[i]>=0&&current[i]!==previous[i]){try{soundContext.current ||= audioContext();playTokenSound(soundContext.current,{launch:previous[i]<0,steps:previous[i]<0?1:current[i]-previous[i]})}catch{}break}}lastTokens.current=current},[game.players])
 const legal=(g,player=g.turn)=>g.players[player].tokens.map((p,i)=>({p,i})).filter(({p})=>g.dice===6?p<0||p<56:p>=0&&p<56&&p+g.dice<=56)
 const move=(index)=>setGame(g=>{
  if(g.winner||!g.rolled||!legal(g).some(x=>x.i===index))return g
  const player=g.turn,d=g.dice,players=g.players.map(p=>({...p,tokens:[...p.tokens]})),old=players[player].tokens[index],next=old<0?0:old+d
  players[player].tokens[index]=next
  let captured=false
  if(next<52){const landed=(COLORS[player].start+next)%52;if(!SAFE.includes(landed))players.forEach((p,pi)=>{if(pi!==player)p.tokens=p.tokens.map(v=>{if(v>=0&&v<52&&(COLORS[pi].start+v)%52===landed){captured=true;return -1}return v})})}
  players[player].done=players[player].tokens.filter(x=>x===56).length
  const winner=players[player].done===4?player:null,extra=d===6||captured
  return {...g,players,winner,rolled:false,dice:null,turn:winner!==null?player:extra?player:(player+1)%4,log:winner!==null?`${COLORS[player].name} menang! Semua pion tiba di rumah.`:`${captured?'Pion lawan tertangkap. ':''}${extra?'Giliran tambahan!':`Giliran ${COLORS[(player+1)%4].name}.`}`}
 })
 const roll=()=>{if(game.winner||game.rolled||rolling)return;animateDice(dice=>setGame(g=>{if(g.winner||g.rolled)return g;const base={...g,dice,rolled:true},moves=legal(base);if(!moves.length)return {...base,rolled:false,dice:null,turn:(g.turn+1)%4,log:`Dadu ${dice}. Tidak ada langkah; giliran berpindah.`};return {...base,log:`${COLORS[g.turn].name} mendapat ${dice}. Pilih pion yang akan digerakkan.`}}))}
 useEffect(()=>{if(mode!=='bot'||game.winner||game.turn===0||game.rolled)return;const t=setTimeout(()=>animateDice(dice=>setGame(g=>{if(g.turn===0||g.winner)return g;const base={...g,dice,rolled:true},moves=legal(base);if(!moves.length)return {...g,turn:(g.turn+1)%4,log:`Bot ${COLORS[g.turn].name} tidak dapat bergerak.`};const selected=moves.find(x=>x.p>=0&&x.p+dice>=56)||moves.find(x=>x.p>=0&&x.p+dice<52)||moves[0];const p=g.turn,players=g.players.map(x=>({...x,tokens:[...x.tokens]}));players[p].tokens[selected.i]=selected.p<0?0:selected.p+dice;let cap=false;if(players[p].tokens[selected.i]<52){const sq=(COLORS[p].start+players[p].tokens[selected.i])%52;if(!SAFE.includes(sq))players.forEach((pl,pi)=>{if(pi!==p)pl.tokens=pl.tokens.map(v=>{if(v>=0&&v<52&&(COLORS[pi].start+v)%52===sq){cap=true;return -1}return v})})}players[p].done=players[p].tokens.filter(x=>x===56).length;const win=players[p].done===4;return {...g,players,winner:win?p:null,turn:win?p:(dice===6||cap?p:(p+1)%4),log:win?`${COLORS[p].name} menang!`:dice===6||cap?`${COLORS[p].name} mendapat giliran tambahan.`:`Giliran ${COLORS[(p+1)%4].name}.`}})),650);return()=>clearTimeout(t)},[mode,game.turn,game.rolled,game.winner,game.players])
 const available=game.rolled?legal(game).map(x=>x.i):[]
 return <div className="mini-game-play ludo-play">
  <div className="profile-mode-picker" role="group" aria-label="Mode Ludo"><button className={mode==='bot'?'active':''} onClick={()=>{setMode('bot');reset()}}>Lawan Bot</button><button className={mode==='multi'?'active':''} onClick={()=>{setMode('multi');reset()}}>Multiplayer Lokal</button></div>
  <div className="mini-game-bar"><div><span className="eyebrow">LUDO • 4 PEMAIN</span><strong>{game.winner!==null?`${COLORS[game.winner].name} memenangkan permainan`:game.log}</strong></div><div className="mini-game-bar-actions"><button className={`ludo-music-toggle ${musicPlaying?'active':''}`} onClick={toggleMusic} aria-pressed={musicPlaying}>{musicPlaying?<Music2 size={15}/>:<VolumeX size={15}/>} Musik {musicPlaying?'Aktif':'Mati'}</button><button className="mini-game-reset" onClick={reset}><RotateCcw size={15}/> Ulang</button></div></div>
  <p className="mini-help">{mode==='bot'?'Anda bermain sebagai Merah melawan tiga bot.':'Empat pemain bergantian di perangkat yang sama. Serahkan perangkat saat giliran berganti.'} Keluarkan pion dengan angka 6, tangkap pion lawan, dan capai rumah dengan angka tepat. Kotak bintang adalah zona aman.</p>
  <div className="ludo-layout"><svg className="ludo-board" viewBox="0 0 300 300" role="img" aria-label="Papan Ludo empat pemain">
   <defs><linearGradient id="ludoBoardPaint" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffef6"/><stop offset=".55" stopColor="#edf0e4"/><stop offset="1" stopColor="#dfe6d8"/></linearGradient><radialGradient id="ludoCenterPaint"><stop stopColor="#fff9dc"/><stop offset="1" stopColor="#e3ead9"/></radialGradient><filter id="ludoTokenShadow" x="-80%" y="-80%" width="260%" height="260%"><feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#193526" floodOpacity=".4"/></filter></defs>
   <rect x="4" y="4" width="292" height="292" rx="24" fill="url(#ludoBoardPaint)" stroke="#c6d0c0" strokeWidth="3"/>
   <circle cx="150" cy="150" r="106" fill="none" stroke="#dce3d6" strokeWidth="25"/><circle cx="150" cy="150" r="106" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="2 4"/>
   {COLORS.map((p,i)=>{const a=[{x:13,y:13},{x:213,y:13},{x:213,y:213},{x:13,y:213}][i];return <g key={p.id}><rect x={a.x} y={a.y} width="74" height="74" rx="15" fill={p.color} opacity=".14" stroke={p.color} strokeWidth="2.5"/><rect x={a.x+9} y={a.y+22} width="56" height="43" rx="11" fill={p.color} opacity=".14"/><text x={a.x+37} y={a.y+16} textAnchor="middle" fontSize="8" fontWeight="900" letterSpacing="1" fill={p.color}>{p.name.toUpperCase()}</text></g>})}
   {Array.from({length:52},(_,i)=>{const [x,y]=xy(i),p=COLORS.find(c=>c.start===i),safe=SAFE.includes(i);return <g key={i}><circle cx={x} cy={y+1} r="9.1" fill="#273c2b" opacity=".1"/><circle cx={x} cy={y} r="8.5" fill={p?.color|| (safe?'#f2e2b2':'#fffef8')} stroke={p?.color||'#bcc9b7'} strokeWidth="1.4"/><text x={x} y={y+2.6} textAnchor="middle" fontSize="7" fill={safe?'#98742e':'#7c8a77'}>{safe?'★':''}</text></g>})}
   <path d="M150 116 L184 150 L150 184 L116 150Z" fill="url(#ludoCenterPaint)" stroke="#c4d0bf" strokeWidth="2"/><path d="M150 119 L159 150 L150 150Z" fill="#e45b53" opacity=".88"/><path d="M181 150 L150 159 L150 150Z" fill="#4caa70" opacity=".88"/><path d="M150 181 L141 150 L150 150Z" fill="#e9b94e" opacity=".92"/><path d="M119 150 L150 141 L150 150Z" fill="#5a8fdf" opacity=".9"/><circle cx="150" cy="150" r="15" fill="#fffef5" stroke="#c6d0c0"/><text x="150" y="153" textAnchor="middle" fontSize="6.5" fontWeight="900" letterSpacing=".5" fill="#49664c">FINISH</text>
   {game.players.map((pl,pi)=>pl.tokens.map((pos,ti)=>{const [x,y]=tokenPosition(pi,pos,ti),isReady=available.includes(ti)&&pi===game.turn;return <motion.g key={`${pi}-${ti}`} initial={false} animate={{x,y,scale:isReady&&!reduceMotion?[1,1.14,1]:1}} transition={{x:{type:'spring',stiffness:210,damping:17},y:{type:'spring',stiffness:210,damping:17},scale:{duration:.9,repeat:isReady&&!reduceMotion?Infinity:0}}} className={`ludo-piece ${isReady?'ready':''}`} onClick={()=>pi===game.turn&&move(ti)} style={{cursor:isReady?'pointer':'default'}}><circle cx="0" cy="0" r="8" fill={COLORS[pi].color} stroke="#fff" strokeWidth="2.5" filter="url(#ludoTokenShadow)"/><circle cx="0" cy="0" r="3" fill="#fff" opacity=".8"/></motion.g>}))}
  </svg>
  <div className="ludo-controls"><div className="ludo-turns">{COLORS.map((p,i)=><div key={p.id} className={game.turn===i?'current':''}><i style={{background:p.color}}/><span>{p.name}{mode==='bot'&&i>0?' · bot':''}</span><b>{game.players[i].done}/4</b></div>)}</div><button className={`ludo-dice ${rolling?'is-rolling':''}`} onClick={roll} disabled={game.rolled||rolling||game.winner!==null||mode==='bot'&&game.turn!==0} aria-live="polite"><span className={`ludo-die ${rolling?'rolling':''}`}>{diceFace??'⚄'}</span><strong>{rolling?'Dadu menggelinding…':diceFace?`Hasil dadu ${diceFace}`:'Lempar dadu'}</strong></button>{game.rolled&&<span className="mini-help">Pilih pion yang menyala untuk bergerak.</span>}{game.winner!==null&&<div className="mini-celebrate"><Trophy size={17}/> {COLORS[game.winner].name} menang!</div>}</div></div>
 </div>
}
