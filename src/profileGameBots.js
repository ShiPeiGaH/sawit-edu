import { allChessMoves, kingInCheck, playChess, playTicTacToe, simulateChessMove } from './profileGameRules.js'

// Bot lokal deterministik; tidak memerlukan jaringan atau layanan AI.
export function chooseTicTacToeBotMove(game){
  if(game.turn!=='O'||game.winner||game.draw)return null
  const order=[4,0,2,6,8,1,3,5,7]
  function value(state,depth){
    if(state.winner==='O')return 10-depth
    if(state.winner==='X')return depth-10
    if(state.draw)return 0
    const scores=order.filter(i=>!state.cells[i]).map(i=>value(playTicTacToe(state,i),depth+1))
    return state.turn==='O'?Math.max(...scores):Math.min(...scores)
  }
  let best=null,bestScore=-Infinity
  for(const index of order){
    if(game.cells[index])continue
    const score=value(playTicTacToe(game,index),1)
    if(score>bestScore){bestScore=score;best=index}
  }
  return best
}

const pieceValue={P:100,N:320,B:330,R:500,Q:900,K:0}
const valueOf=piece=>piece?pieceValue[piece[1]]:0
const material=board=>board.reduce((sum,piece)=>sum+(piece?.[0]==='b'?valueOf(piece):piece?.[0]==='w'?-valueOf(piece):0),0)
export const CHESS_BOT_LEVELS=[
  {elo:400,label:'Pemula',depth:1,beam:5,noise:240},
  {elo:800,label:'Santai',depth:1,beam:8,noise:70},
  {elo:1200,label:'Taktis',depth:2,beam:8,noise:18},
  {elo:1600,label:'Penantang',depth:3,beam:6,noise:0}
]
export const evaluateChessPosition=state=>{
  if(state.result?.includes('Hitam menang'))return 100000
  if(state.result?.includes('Putih menang'))return -100000
  if(state.result?.startsWith('Remis'))return 0
  let score=material(state.board)
  state.board.forEach((piece,index)=>{
    if(!piece)return
    const row=Math.floor(index/8),col=index%8,center=7-Math.abs(row-3.5)-Math.abs(col-3.5),sign=piece[0]==='b'?1:-1
    if(['N','B','Q'].includes(piece[1]))score+=sign*center*(piece[1]==='Q'?1.5:4)
    if(piece[1]==='P')score+=sign*(piece[0]==='b'?row:7-row)*3
  })
  if(kingInCheck(state,state.turn))score+=state.turn==='w'?22:-22
  return score
}
const rankMoves=(state,limit)=>{
  const ranked=allChessMoves(state).map(move=>{
    const next=simulateChessMove(state,move),capture=valueOf(state.board[move.to])+(move.enPassant?100:0)
    return {move,next,score:evaluateChessPosition(next)+(state.turn==='b'?capture*.15:-capture*.15)}
  }).sort((a,b)=>state.turn==='b'?b.score-a.score:a.score-b.score)
  return limit?ranked.slice(0,limit):ranked
}
function search(state,depth,alpha,beta,beam){
  if(state.result)return evaluateChessPosition(state)
  if(depth===0)return evaluateChessPosition(state)
  const candidates=rankMoves(state,beam)
  if(!candidates.length)return kingInCheck(state,state.turn)?state.turn==='b'?-100000:100000:0
  let best=state.turn==='b'?-Infinity:Infinity
  for(const {next} of candidates){
    const score=search(next,depth-1,alpha,beta,beam)
    best=state.turn==='b'?Math.max(best,score):Math.min(best,score)
    if(state.turn==='b')alpha=Math.max(alpha,best);else beta=Math.min(beta,best)
    if(beta<=alpha)break
  }
  return best
}
export function chooseChessBotMove(game,elo=800,random=Math.random){
  if(game.turn!=='b'||game.result)return null
  const level=CHESS_BOT_LEVELS.find(item=>item.elo===Number(elo))||CHESS_BOT_LEVELS[1]
  const moves=allChessMoves(game)
  let choice=null,best=-Infinity
  for(const move of moves){
    const next=playChess(game,move.from,move.to,'Q')
    const score=level.depth===1?evaluateChessPosition(next):search(next,level.depth-1,-Infinity,Infinity,level.beam)
    const adjusted=score+(random()*2-1)*level.noise
    if(adjusted>best){best=adjusted;choice={from:move.from,to:move.to,promotion:move.promotion?'Q':undefined}}
  }
  return choice
}
