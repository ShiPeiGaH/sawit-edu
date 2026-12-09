import a from './openings/a.json' with { type: 'json' }
import b from './openings/b.json' with { type: 'json' }
import c from './openings/c.json' with { type: 'json' }
import d from './openings/d.json' with { type: 'json' }
import e from './openings/e.json' with { type: 'json' }

const SOURCE='https://github.com/lichess-org/chess-openings'
const classify=name=>/gambit/i.test(name)?'gambit':/defense|defence/i.test(name)?'defense':'other'
export const OPENING_CATALOG=[...a,...b,...c,...d,...e].map(([eco,name,pgn,uci],index)=>({
  id:`opening-${index}`,eco,name,pgn,uci,category:classify(name),family:name.split(':')[0],source:SOURCE
}))
const byLine=new Map()
const prefixes=new Set()
for(const opening of OPENING_CATALOG){
  byLine.set(opening.uci,opening)
  let prefix=''
  for(const move of opening.uci.split(' ')){prefix=prefix?`${prefix} ${move}`:move;prefixes.add(prefix)}
}
const square=index=>`${'abcdefgh'[index%8]}${8-Math.floor(index/8)}`
const recordMove=record=>{
  const promotion=record.before?.board?.[record.from]?.[1]==='P'&&[0,7].includes(Math.floor(record.to/8))?String(record.promotion||'Q').toLowerCase():''
  return `${square(record.from)}${square(record.to)}${promotion}`
}
export function identifyOpening(records){
  let line='',latest=null
  for(const record of records){line=line?`${line} ${recordMove(record)}`:recordMove(record);if(byLine.has(line))latest=byLine.get(line)}
  return latest
}
export function isCatalogBookMove(records,index){
  if(index<0||index>=records.length)return false
  return prefixes.has(records.slice(0,index+1).map(recordMove).join(' '))
}
const pieceName={K:'raja',Q:'menteri',R:'benteng',B:'gajah',N:'kuda'}
export function catalogSteps(opening){
  const sans=opening.pgn.replace(/\d+\.(?:\.\.)?/g,' ').trim().split(/\s+/)
  return opening.uci.split(' ').map((uci,index)=>{
    const from=uci.slice(0,2),to=uci.slice(2,4),san=sans[index]||uci
    const side=index%2?'Hitam':'Putih',unit=pieceName[san[0]]||'pion'
    let note
    if(san.startsWith('O-O'))note=`${side} melakukan rokade untuk membawa raja ke tempat lebih aman dan menghubungkan benteng.`
    else if(san.includes('x'))note=`${side} menangkap di ${to} dengan ${unit}. Periksa balasan lawan sebelum melanjutkan.`
    else if(['e4','d4','e5','d5'].includes(to)&&unit==='pion')note=`${side} memajukan pion ke ${to} untuk memperjuangkan pusat.`
    else if(['N','B'].includes(san[0]))note=`${side} mengembangkan ${unit} dari ${from} ke ${to}. Perhatikan petak yang kini dijaga.`
    else note=`${side} memindahkan ${unit} dari ${from} ke ${to}. Bandingkan pengaruhnya pada pusat dan keamanan raja.`
    if(san.includes('+'))note+=' Langkah ini memberi skak.'
    if(san.includes('#'))note+=' Langkah ini menghasilkan skakmat.'
    return {from,to,san:`${Math.floor(index/2)+1}${index%2?'...':'.'} ${san}`,note}
  })
}
