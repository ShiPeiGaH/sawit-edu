import { useEffect, useReducer, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react'

const width=12, height=10
const initial=()=>({snake:[{x:4,y:5},{x:3,y:5},{x:2,y:5}],apple:{x:9,y:5},direction:{x:1,y:0},next:{x:1,y:0},score:0,round:0,over:false,eaten:false})
const directions=[{x:1,y:0},{x:0,y:1},{x:-1,y:0},{x:0,y:-1}]
const keyFor=({x,y})=>`${x},${y}`
const inside=({x,y})=>x>=0&&x<width&&y>=0&&y<height
const appleFor=(snake,round)=>{
  const occupied=new Set(snake.map(keyFor))
  const free=[]
  for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(!occupied.has(`${x},${y}`))free.push({x,y})
  return free.length?free[(round*37+17)%free.length]:null
}
function autoDirection(state){
  const head=state.snake[0], target=state.apple
  if(!target)return state.direction
  const blocked=new Set(state.snake.slice(0,-1).map(keyFor))
  const queue=[{point:head,first:null}], seen=new Set([keyFor(head)])
  for(let i=0;i<queue.length;i++){
    const {point,first}=queue[i]
    if(point.x===target.x&&point.y===target.y)return first||state.direction
    for(const dir of directions){
      const next={x:point.x+dir.x,y:point.y+dir.y}, key=keyFor(next)
      if(!inside(next)||blocked.has(key)||seen.has(key))continue
      seen.add(key);queue.push({point:next,first:first||dir})
    }
  }
  return directions.find(dir=>{
    const next={x:head.x+dir.x,y:head.y+dir.y}
    return inside(next)&&!blocked.has(keyFor(next))
  })||state.direction
}
function reducer(state,action){
  if(action.type==='reset')return initial()
  if(action.type==='turn'){
    const dir=action.direction
    if(dir.x===-state.direction.x&&dir.y===-state.direction.y)return state
    return {...state,next:dir}
  }
  if(action.type!=='tick'||state.over||!state.apple)return state
  const dir=action.auto?autoDirection(state):state.next
  const head={x:state.snake[0].x+dir.x,y:state.snake[0].y+dir.y}
  const eaten=head.x===state.apple.x&&head.y===state.apple.y
  const occupied=new Set(state.snake.slice(0,eaten?undefined:-1).map(keyFor))
  if(!inside(head)||occupied.has(keyFor(head)))return {...state,over:true,eaten:false}
  const snake=[head,...state.snake.slice(0,eaten?undefined:-1)]
  return {...state,snake,direction:dir,next:dir,apple:eaten?appleFor(snake,state.round+1):state.apple,round:state.round+(eaten?1:0),score:state.score+(eaten?1:0),eaten}
}

export default function ProfileSnake(){
  const [state,dispatch]=useReducer(reducer,undefined,initial)
  const [mode,setMode]=useState('demo')
  const reduceMotion=useReducedMotion()
  useEffect(()=>{
    if(state.over||mode==='demo'&&reduceMotion)return
    const timer=window.setInterval(()=>dispatch({type:'tick',auto:mode==='demo'}),mode==='demo'?180:210)
    return()=>window.clearInterval(timer)
  },[mode,state.over,reduceMotion])
  useEffect(()=>{
    if(mode==='demo'&&state.over){const timer=window.setTimeout(()=>dispatch({type:'reset'}),800);return()=>window.clearTimeout(timer)}
  },[mode,state.over])
  const turn=direction=>{if(mode==='demo'){dispatch({type:'reset'});setMode('main')}dispatch({type:'turn',direction})}
  const onKeyDown=e=>{
    const dir={ArrowRight:directions[0],ArrowDown:directions[1],ArrowLeft:directions[2],ArrowUp:directions[3]}[e.key]
    if(dir){e.preventDefault();turn(dir)}
  }
  const body=new Map(state.snake.map((part,index)=>[keyFor(part),index]))
  return <section className="profile-snake panel" aria-label="Permainan ular makan apel" tabIndex={0} onKeyDown={onKeyDown}>
    <div className="profile-snake-head"><div><span className="eyebrow">MINI GAME PROFIL</span><h2>Ular &amp; apel<span className="gold-dot">.</span></h2></div><span className="profile-snake-score">{state.score} apel</span></div>
    <p>{mode==='demo'?'Ular bergerak sendiri mencari apel. Ambil kendali kapan saja.':'Gunakan tombol arah atau panah keyboard untuk mengambil apel.'}</p>
    <div className="snake-stage"><div className="snake-grid" role="img" aria-label={`Ular di papan. ${state.score} apel dimakan${state.over?', permainan berakhir':''}.`}>
      {Array.from({length:width*height},(_,index)=>{const x=index%width,y=Math.floor(index/width),segment=body.get(`${x},${y}`),apple=state.apple?.x===x&&state.apple?.y===y;return <span key={index} className={`snake-cell ${segment===0?'head':segment!==undefined?'body':''} ${apple?'apple':''} ${apple&&state.eaten?'apple-pop':''}`} aria-hidden="true">{apple?'●':segment===0?'••':''}</span>})}
    </div>{state.over&&mode==='main'&&<div className="snake-game-over"><strong>Ular menabrak!</strong><span>{state.score} apel berhasil dimakan</span><button onClick={()=>dispatch({type:'reset'})}><RotateCcw size={15}/> Coba lagi</button></div>}</div>
    <div className="snake-actions"><button className="snake-mode" onClick={()=>{dispatch({type:'reset'});setMode(mode==='demo'?'main':'demo')}}>{mode==='demo'?'Mainkan sendiri':'Lihat animasi otomatis'}</button><div className="snake-controls" aria-label="Kontrol arah ular"><button onClick={()=>turn(directions[2])} aria-label="Ke kiri"><ArrowLeft size={17}/></button><button onClick={()=>turn(directions[3])} aria-label="Ke atas"><ArrowUp size={17}/></button><button onClick={()=>turn(directions[1])} aria-label="Ke bawah"><ArrowDown size={17}/></button><button onClick={()=>turn(directions[0])} aria-label="Ke kanan"><ArrowRight size={17}/></button></div></div>
  </section>
}
