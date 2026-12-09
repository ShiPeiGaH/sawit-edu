// Aturan permainan lokal untuk empat mini game di halaman profil.
export const MINE_SIZE=9, MINE_COUNT=10
const neighbors=(index,size=MINE_SIZE)=>{const row=Math.floor(index/size),col=index%size,out=[];for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const r=row+dr,c=col+dc;if(r>=0&&r<size&&c>=0&&c<size)out.push(r*size+c)}return out}
export const newMines=()=>({cells:Array.from({length:81},()=>({mine:false,count:0,open:false,flag:false})),started:false,status:'playing',flags:0})
export function placeMines(state,first,random=Math.random){
  const cells=state.cells.map(cell=>({...cell})),safe=new Set([first,...neighbors(first)])
  const available=cells.map((_,i)=>i).filter(i=>!safe.has(i))
  for(let i=available.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[available[i],available[j]]=[available[j],available[i]]}
  available.slice(0,MINE_COUNT).forEach(i=>{cells[i].mine=true})
  cells.forEach((cell,i)=>{cell.count=neighbors(i).filter(n=>cells[n].mine).length})
  return {...state,cells,started:true}
}
export function revealMine(state,index,random=Math.random){
  if(state.status!=='playing'||state.cells[index]?.flag||state.cells[index]?.open)return state
  const current=state.started?state:placeMines(state,index,random),cells=current.cells.map(c=>({...c}))
  if(cells[index].mine){cells.forEach(c=>{if(c.mine)c.open=true});return {...current,cells,status:'lost'}}
  const queue=[index],seen=new Set()
  while(queue.length){const at=queue.pop();if(seen.has(at)||cells[at].flag||cells[at].mine)continue;seen.add(at);cells[at].open=true;if(cells[at].count===0)queue.push(...neighbors(at))}
  const won=cells.every(c=>c.mine||c.open)
  return {...current,cells,status:won?'won':'playing'}
}
export function flagMine(state,index){
  if(state.status!=='playing'||state.cells[index]?.open)return state
  const cells=state.cells.map(c=>({...c}));cells[index].flag=!cells[index].flag
  return {...state,cells,flags:state.flags+(cells[index].flag?1:-1)}
}

export const newTicTacToe=()=>({cells:Array(9).fill(null),turn:'X',winner:null,draw:false})
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
export function playTicTacToe(state,index){
  if(state.winner||state.draw||state.cells[index])return state
  const cells=[...state.cells];cells[index]=state.turn
  const winner=lines.some(line=>line.every(i=>cells[i]===state.turn))?state.turn:null
  return {cells,turn:state.turn==='X'?'O':'X',winner,draw:!winner&&cells.every(Boolean)}
}

const sudokuBase=(row,col)=>(row*3+Math.floor(row/3)+col)%9+1
const shuffle=(array,random=Math.random)=>{const result=[...array];for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result}
export function sudokuConflicts(board,index,value){
  if(!value)return false
  const row=Math.floor(index/9),col=index%9
  return board.some((item,i)=>i!==index&&item===value&&(Math.floor(i/9)===row||i%9===col||(Math.floor(i/27)===Math.floor(row/3)&&Math.floor(i%9/3)===Math.floor(col/3))))
}
function countSolutions(board,limit=2){
  let best=-1,possible=null
  for(let i=0;i<81;i++)if(!board[i]){
    const options=[];for(let n=1;n<=9;n++)if(!sudokuConflicts(board,i,n))options.push(n)
    if(!options.length)return 0
    if(!possible||options.length<possible.length){best=i;possible=options;if(options.length===1)break}
  }
  if(best<0)return 1
  let count=0;for(const n of possible){board[best]=n;count+=countSolutions(board,limit-count);if(count>=limit)break}board[best]=0;return count
}
export function newSudoku(random=Math.random){
  const bands=shuffle([0,1,2],random),stacks=shuffle([0,1,2],random)
  const rows=bands.flatMap(b=>shuffle([0,1,2],random).map(r=>b*3+r))
  const cols=stacks.flatMap(s=>shuffle([0,1,2],random).map(c=>s*3+c))
  const digits=shuffle([1,2,3,4,5,6,7,8,9],random)
  const solution=rows.flatMap(r=>cols.map(c=>digits[sudokuBase(r,c)-1]))
  const puzzle=[...solution],positions=shuffle(Array.from({length:81},(_,i)=>i),random)
  let removed=0;for(const index of positions){if(removed>=45)break;const old=puzzle[index];puzzle[index]=0;if(countSolutions(puzzle)>1)puzzle[index]=old;else removed++}
  return {puzzle,board:[...puzzle],solution,selected:null,notes:false,marks:Array.from({length:81},()=>[]),mistakes:0,won:false}
}
export function enterSudoku(state,index,value){
  if(state.puzzle[index]||state.won||index==null)return state
  if(state.notes&&value){const marks=state.marks.map(m=>[...m]);marks[index]=marks[index].includes(value)?marks[index].filter(n=>n!==value):[...marks[index],value].sort();return {...state,marks}}
  const board=[...state.board];board[index]=value
  const mistakes=state.mistakes+(value&&value!==state.solution[index]?1:0)
  return {...state,board,mistakes,won:board.every((n,i)=>n===state.solution[i])}
}

const at=(row,col)=>row*8+col, rowOf=i=>Math.floor(i/8), colOf=i=>i%8
const side=piece=>piece?.[0], kind=piece=>piece?.[1], other=color=>color==='w'?'b':'w'
export function newChess(){
  const board=Array(64).fill(null),order=['R','N','B','Q','K','B','N','R']
  for(let col=0;col<8;col++){board[at(0,col)]=`b${order[col]}`;board[at(1,col)]='bP';board[at(6,col)]='wP';board[at(7,col)]=`w${order[col]}`}
  const pieceIds=board.map((piece,index)=>piece?`${piece}-${index}`:null)
  const state={board,pieceIds,turn:'w',castling:{wK:true,wQ:true,bK:true,bQ:true},enPassant:null,halfmove:0,fullmove:1,history:[],result:null,lastMove:null}
  state.history=[chessPositionKey(state)]
  return state
}
const valid=(r,c)=>r>=0&&r<8&&c>=0&&c<8
function attacked(board,square,by){
  const r=rowOf(square),c=colOf(square),pawnRow=r+(by==='w'?1:-1)
  for(const dc of [-1,1])if(valid(pawnRow,c+dc)&&board[at(pawnRow,c+dc)]===`${by}P`)return true
  for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]])if(valid(r+dr,c+dc)&&board[at(r+dr,c+dc)]===`${by}N`)return true
  for(const [dr,dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]])if(valid(r+dr,c+dc)&&board[at(r+dr,c+dc)]===`${by}K`)return true
  for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]]){
    let rr=r+dr,cc=c+dc
    while(valid(rr,cc)){const piece=board[at(rr,cc)];if(piece){if(side(piece)===by&&(kind(piece)==='Q'||(dr===0||dc===0?kind(piece)==='R':kind(piece)==='B')))return true;break}rr+=dr;cc+=dc}
  }
  return false
}
export const kingInCheck=(state,color)=>{const king=state.board.indexOf(`${color}K`);return king>=0&&attacked(state.board,king,other(color))}
function rawMoves(state,from){
  const {board,turn}=state,piece=board[from];if(!piece||side(piece)!==turn)return []
  const r=rowOf(from),c=colOf(from),type=kind(piece),moves=[]
  const add=(rr,cc,extra={})=>{if(!valid(rr,cc))return false;const to=at(rr,cc),target=board[to];if(!target){moves.push({from,to,...extra});return true}if(side(target)!==turn&&kind(target)!=='K')moves.push({from,to,...extra});return false}
  if(type==='P'){
    const step=turn==='w'?-1:1,start=turn==='w'?6:1,promote=turn==='w'?0:7
    const pushPawn=(to,extra={})=>moves.push({from,to,...(rowOf(to)===promote?{promotion:true}:{}),...extra})
    if(valid(r+step,c)&&!board[at(r+step,c)]){pushPawn(at(r+step,c));if(r===start&&!board[at(r+2*step,c)])pushPawn(at(r+2*step,c),{double:true})}
    for(const dc of [-1,1])if(valid(r+step,c+dc)){const to=at(r+step,c+dc),target=board[to];if(target&&side(target)!==turn&&kind(target)!=='K')pushPawn(to);else if(state.enPassant===to)pushPawn(to,{enPassant:true})}
  }else if(type==='N')for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]])add(r+dr,c+dc)
  else if(type==='K'){
    for(const [dr,dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]])add(r+dr,c+dc)
    const home=turn==='w'?7:0,enemy=other(turn)
    if(r===home&&c===4&&!kingInCheck(state,turn)){
      if(state.castling[`${turn}K`]&&board[at(home,7)]===`${turn}R`&&!board[at(home,5)]&&!board[at(home,6)]&&!attacked(board,at(home,5),enemy)&&!attacked(board,at(home,6),enemy))moves.push({from,to:at(home,6),castle:'K'})
      if(state.castling[`${turn}Q`]&&board[at(home,0)]===`${turn}R`&&!board[at(home,1)]&&!board[at(home,2)]&&!board[at(home,3)]&&!attacked(board,at(home,3),enemy)&&!attacked(board,at(home,2),enemy))moves.push({from,to:at(home,2),castle:'Q'})
    }
  }else{
    const axes=type==='B'?[[-1,-1],[-1,1],[1,-1],[1,1]]:type==='R'?[[-1,0],[1,0],[0,-1],[0,1]]:[[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]
    for(const [dr,dc] of axes){let rr=r+dr,cc=c+dc;while(valid(rr,cc)){if(!add(rr,cc))break;rr+=dr;cc+=dc}}
  }
  return moves
}
function applyChessMove(state,move,promotion='Q'){
  const board=[...state.board],piece=board[move.from],captured=board[move.to],color=side(piece),enemy=other(color),castling={...state.castling}
  const pieceIds=state.pieceIds?[...state.pieceIds]:null
  board[move.to]=move.promotion?`${color}${promotion}`:piece;board[move.from]=null
  if(pieceIds){pieceIds[move.to]=pieceIds[move.from];pieceIds[move.from]=null}
  if(move.enPassant){board[move.to+(color==='w'?8:-8)]=null;if(pieceIds)pieceIds[move.to+(color==='w'?8:-8)]=null}
  if(move.castle){const row=color==='w'?7:0,rookFrom=at(row,move.castle==='K'?7:0),rookTo=at(row,move.castle==='K'?5:3);board[rookTo]=board[rookFrom];board[rookFrom]=null;if(pieceIds){pieceIds[rookTo]=pieceIds[rookFrom];pieceIds[rookFrom]=null}}
  if(kind(piece)==='K'){castling[`${color}K`]=false;castling[`${color}Q`]=false}
  if(kind(piece)==='R'){if(move.from===at(color==='w'?7:0,0))castling[`${color}Q`]=false;if(move.from===at(color==='w'?7:0,7))castling[`${color}K`]=false}
  if(captured==='wR'){if(move.to===56)castling.wQ=false;if(move.to===63)castling.wK=false}
  if(captured==='bR'){if(move.to===0)castling.bQ=false;if(move.to===7)castling.bK=false}
  return {...state,board,pieceIds,turn:enemy,castling,enPassant:move.double?(move.from+move.to)/2:null,halfmove:kind(piece)==='P'||captured||move.enPassant?0:state.halfmove+1,fullmove:state.fullmove+(color==='b'?1:0),lastMove:[move.from,move.to]}
}
export function legalChessMoves(state,from){
  if(state.result)return []
  return rawMoves(state,from).filter(move=>!kingInCheck(applyChessMove(state,move),state.turn))
}
export function allChessMoves(state){const moves=[];state.board.forEach((piece,i)=>{if(side(piece)===state.turn)moves.push(...legalChessMoves(state,i))});return moves}
export const simulateChessMove=(state,move,promotion='Q')=>applyChessMove(state,move,promotion)
const chessPositionKey=state=>`${state.board.map(p=>p||'--').join('')}/${state.turn}/${Object.entries(state.castling).filter(([,on])=>on).map(([key])=>key).join('')}/${state.enPassant??'-'}`
function insufficientMaterial(board){
  const pieces=board.map((piece,index)=>({piece,index})).filter(({piece})=>piece&&kind(piece)!=='K')
  if(!pieces.length)return true
  if(pieces.length===1)return ['B','N'].includes(kind(pieces[0].piece))
  if(pieces.length===2&&pieces.every(({piece})=>kind(piece)==='B'))return pieces.every(({index})=>(rowOf(index)+colOf(index))%2===(rowOf(pieces[0].index)+colOf(pieces[0].index))%2)
  return false
}
export function playChess(state,from,to,promotion='Q'){
  const move=legalChessMoves(state,from).find(m=>m.to===to)
  if(!move||!['Q','R','B','N'].includes(promotion))return state
  const next=applyChessMove(state,move,promotion),history=[...state.history,chessPositionKey(next)],candidate={...next,history}
  const moves=allChessMoves(candidate),check=kingInCheck(candidate,candidate.turn)
  const repeats=history.filter(key=>key===history.at(-1)).length
  let result=null
  if(!moves.length)result=check?`${state.turn==='w'?'Putih':'Hitam'} menang skakmat`:'Remis: pat'
  else if(next.halfmove>=100)result='Remis: aturan 50 langkah'
  else if(repeats>=3)result='Remis: pengulangan posisi'
  else if(insufficientMaterial(next.board))result='Remis: materi tidak cukup'
  return {...candidate,result}
}
