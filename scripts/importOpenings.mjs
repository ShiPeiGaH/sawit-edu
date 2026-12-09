import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { allChessMoves, newChess, simulateChessMove } from '../src/profileGameRules.js'

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
const square=name=>(8-Number(name[1]))*8+'abcdefgh'.indexOf(name[0])
const notation=pgn=>pgn.replace(/\d+\.(?:\.\.)?/g,' ').trim().split(/\s+/).filter(Boolean)
function fromSan(state,san){
  const clean=san.replace(/[+#?!]/g,'').replace(/0/g,'O')
  const legal=allChessMoves(state)
  if(clean==='O-O'||clean==='O-O-O')return legal.find(move=>move.castle===(clean==='O-O'?'K':'Q'))
  const match=/^([KQRBN])?([a-h])?([1-8])?(x)?([a-h][1-8])(?:=([QRBN]))?$/.exec(clean)
  if(!match)throw Error(`Notasi SAN tidak dikenali: ${san}`)
  const [,piece,file,rank,capture,dest,promotion]=match
  const candidates=legal.filter(move=>{
    const moved=state.board[move.from],target=state.board[move.to]
    return moved?.[1]===(piece||'P')&&move.to===square(dest)&&(!file||move.from%8==='abcdefgh'.indexOf(file))&&(!rank||8-Math.floor(move.from/8)===Number(rank))&&Boolean(capture)===Boolean(target||move.enPassant)&&Boolean(promotion)===Boolean(move.promotion)
  })
  if(candidates.length!==1)throw Error(`SAN ${san}: ${candidates.length} langkah legal cocok`)
  return {...candidates[0],promotionChoice:promotion||'Q'}
}
const rows=[],errors=[]
for(const volume of 'abcde'){
  const source=readFileSync(path.join(root,'data/chess-openings',`${volume}.tsv`),'utf8').trimEnd().split('\n').slice(1)
  for(const [index,line] of source.entries()){
    const [eco,name,pgn]=line.split('\t')
    if(!eco||!name||!pgn){errors.push(`${volume}:${index+2} kolom tidak lengkap`);continue}
    try{
      let state=newChess(),uci=[]
      for(const san of notation(pgn)){
        const move=fromSan(state,san)
        if(!move)throw Error(`SAN ${san}: tidak ada langkah legal`)
        uci.push(`${'abcdefgh'[move.from%8]}${8-Math.floor(move.from/8)}${'abcdefgh'[move.to%8]}${8-Math.floor(move.to/8)}${move.promotion?move.promotionChoice.toLowerCase():''}`)
        state=simulateChessMove(state,move,move.promotionChoice)
      }
      rows.push([eco,name,pgn,uci.join(' ')])
    }catch(error){errors.push(`${volume}:${index+2} ${name}: ${error.message}`)}
  }
}
const output=path.join(root,'src/openings')
mkdirSync(output,{recursive:true})
for(const volume of 'ABCDE')writeFileSync(path.join(output,`${volume.toLowerCase()}.json`),JSON.stringify(rows.filter(row=>row[0][0]===volume)))
console.log(`Pembukaan valid: ${rows.length}; gagal: ${errors.length}; keluaran: ${output}`)
if(errors.length)console.log(errors.slice(0,30).join('\n'))
if(errors.length)process.exitCode=1
