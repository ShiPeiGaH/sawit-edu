import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { handleTutor, handleTutorStatus } from './lib/tutor.js'

const root=resolve(fileURLToPath(new URL('.',import.meta.url)),'dist')
const port=Number(process.env.PORT||process.env.SAWIT_API_PORT||4174)
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'}
const json=(res,code,data)=>{res.writeHead(code,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(data))}

async function staticFile(req,res){
 let pathname
 try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}
 catch{return json(res,400,{error:'Alamat tidak valid.'})}
 const candidate=resolve(root,'.'+(pathname==='/'?'/index.html':pathname))
 if(candidate!==root&&!candidate.startsWith(root+sep))return json(res,403,{error:'Akses ditolak.'})
 try{
  const info=await stat(candidate)
  if(!info.isFile())throw Error('not file')
  const body=await readFile(candidate)
  res.writeHead(200,{'content-type':types[extname(candidate)]||'application/octet-stream','cache-control':candidate.endsWith('index.html')?'no-cache':'public, max-age=3600'})
  res.end(body)
 }catch{
  try{
   const body=await readFile(resolve(root,'index.html'))
   res.writeHead(200,{'content-type':types['.html']})
   res.end(body)
  }catch{json(res,404,{error:'Build belum tersedia. Jalankan npm run build.'})}
 }
}

export const handler=async(req,res)=>{
 if(req.url?.startsWith('/api/tutor/status')){
  if(req.method!=='GET'){res.setHeader('Allow','GET');return json(res,405,{error:'Metode tidak didukung.'})}
  return handleTutorStatus(req,res)
 }
 if(req.url?.startsWith('/api/tutor')){
  if(req.method!=='POST'){res.setHeader('Allow','POST');return json(res,405,{error:'Metode tidak didukung.'})}
  return handleTutor(req,res)
 }
 if(req.url?.startsWith('/api/'))return json(res,404,{error:'Endpoint tidak ditemukan.'})
 if(req.method!=='GET'&&req.method!=='HEAD')return json(res,405,{error:'Metode tidak didukung.'})
 return staticFile(req,res)
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 createServer(handler).listen(port,'0.0.0.0',()=>console.log(`SAWIT API & situs berjalan pada port ${port}`))
}
