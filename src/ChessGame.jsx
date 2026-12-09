import { useEffect, useState } from 'react'
import { LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { BookOpen, RotateCcw, Trophy } from 'lucide-react'
import { newChess, legalChessMoves, kingInCheck, playChess } from './profileGameRules.js'
import { CHESS_BOT_LEVELS, chooseChessBotMove } from './profileGameBots.js'
import { identifyGambit } from './chessLearning.js'
import { identifyOpening } from './openingCatalog.js'
import { ChessReview, GambitBook } from './ChessStudy.jsx'

function GameBar({title,detail,onReset,children}){return <div className="mini-game-bar"><div><span className="eyebrow">{title}</span><strong>{detail}</strong></div><div className="mini-game-bar-actions">{children}<button onClick={onReset} className="mini-game-reset"><RotateCcw size={15}/> Ulang</button></div></div>}
function ModePicker({mode,onChange}){return <div className="profile-mode-picker" role="group" aria-label="Mode permainan"><button className={mode==='bot'?'active':''} aria-pressed={mode==='bot'} onClick={()=>onChange('bot')}>Lawan Bot</button><button className={mode==='multi'?'active':''} aria-pressed={mode==='multi'} onClick={()=>onChange('multi')}>Multiplayer Lokal</button></div>}

const glyph={wK:'♔',wQ:'♕',wR:'♖',wB:'♗',wN:'♘',wP:'♙',bK:'♚',bQ:'♛',bR:'♜',bB:'♝',bN:'♞',bP:'♟'}
const squareName=index=>`${'abcdefgh'[index%8]}${8-Math.floor(index/8)}`
export default function Chess({active}){
  const [game,setGame]=useState(newChess)
  const [selected,setSelected]=useState(null)
  const [promotion,setPromotion]=useState(null)
  const [snapshots,setSnapshots]=useState([])
  const [moveLog,setMoveLog]=useState([])
  const [mode,setMode]=useState('bot')
  const [elo,setElo]=useState(800)
  const [impact,setImpact]=useState(null)
  const reduceMotion=useReducedMotion()
  const legal=selected===null?[]:legalChessMoves(game,selected)
  const commit=(from,to,piece='Q')=>{
    const move=legalChessMoves(game,from).find(item=>item.to===to)
    if(!move)return
    const next=playChess(game,from,to,piece)
    if(next===game)return
    const capturedPiece=game.board[to]||(move.enPassant?game.board[to+(game.turn==='w'?8:-8)]:null)
    setImpact({index:to,capture:Boolean(capturedPiece),capturedPiece,key:Date.now()})
    setSnapshots(old=>[...old,game])
    setMoveLog(old=>[...old,{before:game,after:next,from,to,promotion:piece,color:game.turn,capturedPiece}])
    setGame(next)
    setSelected(null)
  }
  useEffect(()=>{
    if(!active||mode!=='bot'||game.turn!=='b'||game.result)return
    const timer=window.setTimeout(()=>{
      const move=chooseChessBotMove(game,elo)
      if(move)commit(move.from,move.to,move.promotion)
    },420)
    return()=>window.clearTimeout(timer)
  },[active,mode,game,elo])
  useEffect(()=>{
    if(!impact)return
    const timer=window.setTimeout(()=>setImpact(null),550)
    return()=>window.clearTimeout(timer)
  },[impact])
  const choose=index=>{
    if(promotion||game.result||mode==='bot'&&game.turn==='b')return
    if(selected===index){setSelected(null);return}
    if(game.board[index]?.[0]===game.turn){setSelected(index);return}
    const move=legal.find(item=>item.to===index)
    if(!move)return
    if(move.promotion){setPromotion({from:selected,to:index});return}
    commit(selected,index)
  }
  const promote=piece=>{commit(promotion.from,promotion.to,piece);setPromotion(null)}
  const reset=()=>{setGame(newChess());setSelected(null);setPromotion(null);setSnapshots([]);setMoveLog([]);setImpact(null)}
  const undo=()=>{
    if(!snapshots.length)return
    const steps=mode==='bot'&&game.turn==='w'&&snapshots.length>=2?2:1
    setGame(snapshots[snapshots.length-steps]);setSnapshots(old=>old.slice(0,-steps));setMoveLog(old=>old.slice(0,-steps));setSelected(null);setPromotion(null);setImpact(null)
  }
  const changeMode=next=>{if(next===mode)return;setMode(next);reset()}
  const changeElo=event=>{setElo(Number(event.target.value));reset()}
  const detail=game.result||`${mode==='bot'?(game.turn==='w'?'Giliran Anda (putih)':'Bot berpikir...'):`${game.turn==='w'?'Putih':'Hitam'} melangkah`}${kingInCheck(game,game.turn)?' · SKAK!':''}`
  const opening=identifyOpening(moveLog)||identifyGambit(moveLog)
  return <div className="mini-game-play chess-play">
    <ModePicker mode={mode} onChange={changeMode}/>
    {mode==='bot'&&<div className="chess-level-control"><label>Level bot <select value={elo} onChange={changeElo} aria-label="Pilih tingkat kesulitan bot catur">{CHESS_BOT_LEVELS.map(level=><option key={level.elo} value={level.elo}>Elo {level.elo} · {level.label}</option>)}</select></label><small>Angka Elo adalah perkiraan tingkat kesulitan, bukan rating resmi.</small></div>}
    <GameBar title="CATUR" detail={detail} onReset={reset}><button className="mini-flag" onClick={undo} disabled={!snapshots.length}>Urungkan</button><button className="mini-flag" onClick={()=>setGame(current=>({...current,result:'Partai dihentikan untuk evaluasi'}))} disabled={!moveLog.length||Boolean(game.result)}>Akhiri &amp; evaluasi</button></GameBar>
    <p className="mini-help">{mode==='bot'?'Anda bermain sebagai putih. Bot lokal memainkan bidak hitam.':'Dua pemain bergiliran pada perangkat yang sama.'} Pilih bidak lalu petak tujuan yang disorot. Skak, skakmat, rokade, en passant, promosi, dan remis berlaku.</p>
    <div className={opening?'chess-opening-banner detected':'chess-opening-banner'}><BookOpen size={17}/><span>{opening?<><strong>{opening.name}</strong>{opening.eco?` · ECO ${opening.eco}`:''} terdeteksi dari urutan langkah pembuka.</>:'Nama pembukaan akan muncul jika langkah awal mengikuti salah satu jalur di buku.'}</span></div>
    <div className="chess-wrap"><LayoutGroup id="profile-chess"><div className="chess-board" role="grid" aria-label="Papan catur, putih di bawah">{game.board.map((piece,index)=>{
      const target=legal.some(move=>move.to===index),last=game.lastMove?.includes(index),hit=impact?.index===index
      return <button key={index} role="gridcell" className={`chess-cell ${(Math.floor(index/8)+index%8)%2?'dark':'light'} ${selected===index?'selected':''} ${target?'target':''} ${last?'last':''} ${piece?.endsWith('K')&&kingInCheck(game,piece[0])?'checked':''}`} onClick={()=>choose(index)} aria-label={`${squareName(index)}${piece?`: ${piece[0]==='w'?'putih':'hitam'} ${{K:'raja',Q:'ratu',R:'benteng',B:'gajah',N:'kuda',P:'pion'}[piece[1]]}`:' kosong'}${target?', langkah sah':''}`}>
        {piece&&<motion.span layoutId={reduceMotion?undefined:`chess-${game.pieceIds?.[index]||index}`} initial={false} transition={{layout:{type:'spring',stiffness:470,damping:36}}} className={piece[0]==='w'?'white-piece':'black-piece'}>{glyph[piece]}</motion.span>}
        {hit&&impact.capturedPiece&&<motion.span key={`captured-${impact.key}`} className={`chess-captured-ghost ${impact.capturedPiece[0]==='w'?'white-piece':'black-piece'}`} initial={reduceMotion?false:{opacity:.9,scale:1,rotate:0}} animate={{opacity:0,scale:.35,rotate:impact.capturedPiece[0]==='w'?-20:20}} transition={{duration:reduceMotion?0:.38}} aria-hidden="true">{glyph[impact.capturedPiece]}</motion.span>}
        {target&&!piece&&<i/>}
        {hit&&<motion.i key={impact.key} className={impact.capture?'chess-impact capture':'chess-impact'} initial={reduceMotion?false:{opacity:.85,scale:.3}} animate={{opacity:0,scale:1.55}} transition={{duration:reduceMotion?0:.46}}/>}
        {index>=56&&<small>{'abcdefgh'[index%8]}</small>}{index%8===0&&<em>{8-Math.floor(index/8)}</em>}
      </button>
    })}</div></LayoutGroup>
      {promotion&&<div className="chess-promotion"><strong>Pilih promosi pion</strong><div>{['Q','R','B','N'].map(piece=><button key={piece} onClick={()=>promote(piece)} aria-label={`Promosi menjadi ${{Q:'ratu',R:'benteng',B:'gajah',N:'kuda'}[piece]}`}>{glyph[`${game.turn}${piece}`]}</button>)}</div></div>}
    </div>
    <div className="chess-footer"><span>Langkah {game.fullmove}</span><span>{mode==='bot'?'Anda ♔ · Bot ♚':'Putih ♔ · Hitam ♚'}</span></div>
    {game.result&&<motion.div initial={reduceMotion?false:{opacity:0,y:9,scale:.97}} animate={{opacity:1,y:0,scale:1}} className="mini-celebrate"><Trophy size={18}/>{game.result}</motion.div>}
    {game.result&&moveLog.length>0&&<ChessReview records={moveLog} mode={mode} result={game.result}/>}
    <GambitBook/>
  </div>
}

