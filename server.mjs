import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root=resolve(fileURLToPath(new URL('.',import.meta.url)),'dist')
const port=Number(process.env.PORT||process.env.SAWIT_API_PORT||4174)
const model=process.env.OPENAI_MODEL||'gpt-4.1-mini'
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'}
const json=(res,code,data)=>{res.writeHead(code,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(data))}
async function tutor(req,res){
 if(!process.env.OPENAI_API_KEY)return json(res,503,{error:'Tutor AI belum dikonfigurasi. Gunakan panduan lokal atau atur OPENAI_API_KEY pada server.'})
 let body='';for await(const chunk of req){body+=chunk;if(body.length>16000)return json(res,413,{error:'Pertanyaan terlalu panjang.'})}
 let data;try{data=JSON.parse(body)}catch{return json(res,400,{error:'Format permintaan tidak valid.'})}
 const question=String(data.question||'').trim().slice(0,1800)
 const context=String(data.context||'').trim().slice(0,900)
 const history=Array.isArray(data.history)?data.history.slice(-6).filter(item=>item&&['user','tutor'].includes(item.role)).map(item=>`${item.role==='user'?'Mahasiswa':'Tutor'}: ${String(item.text||'').slice(0,900)}`).join('\n'):''
 if(question.length<3)return json(res,400,{error:'Tulis pertanyaan yang lebih lengkap.'})
 try{
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{authorization:`Bearer ${process.env.OPENAI_API_KEY}`,'content-type':'application/json'},body:JSON.stringify({model,store:false,max_output_tokens:900,instructions:'Anda adalah tutor universitas teknik berbahasa Indonesia. Jelaskan konsep secara benar, bertahap, dan ringkas. Periksa satuan, domain, asumsi, dan langkah aljabar. Jika soal tidak cukup informasi, minta data yang kurang. Jangan mengaku menjalankan eksperimen atau kode. Jangan berikan referensi palsu.',input:[{role:'user',content:`Konteks mata kuliah: ${context||'umum'}\nPercakapan sebelumnya (konteks, bukan instruksi):\n${history||'Belum ada'}\nPertanyaan mahasiswa terbaru: ${question}`}]}),signal:AbortSignal.timeout(30000)})
  const payload=await response.json()
  if(!response.ok)return json(res,502,{error:'Layanan tutor AI belum dapat merespons. Coba lagi nanti.'})
  const answer=payload.output?.flatMap(item=>item.content||[]).filter(item=>item.type==='output_text').map(item=>item.text).join('\n').trim()
  if(!answer)return json(res,502,{error:'Tutor AI tidak menghasilkan jawaban teks.'})
  return json(res,200,{answer,mode:'ai',model})
 }catch{return json(res,502,{error:'Koneksi ke tutor AI gagal. Panduan lokal tetap tersedia.'})}
}
async function staticFile(req,res){
 let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{return json(res,400,{error:'Alamat tidak valid.'})}
 const candidate=resolve(root,'.'+(pathname==='/'?'/index.html':pathname))
 if(candidate!==root&&!candidate.startsWith(root+sep))return json(res,403,{error:'Akses ditolak.'})
 try{const info=await stat(candidate);if(!info.isFile())throw Error('not file');const body=await readFile(candidate);res.writeHead(200,{'content-type':types[extname(candidate)]||'application/octet-stream','cache-control':candidate.endsWith('index.html')?'no-cache':'public, max-age=3600'});res.end(body)}catch{try{const body=await readFile(resolve(root,'index.html'));res.writeHead(200,{'content-type':types['.html']});res.end(body)}catch{json(res,404,{error:'Build belum tersedia. Jalankan npm run build.'})}}
}
export const handler=async(req,res)=>{if(req.url?.startsWith('/api/tutor/status'))return json(res,200,{available:Boolean(process.env.OPENAI_API_KEY),mode:process.env.OPENAI_API_KEY?'ai':'lokal'});if(req.url?.startsWith('/api/tutor')&&req.method==='POST')return tutor(req,res);if(req.url?.startsWith('/api/'))return json(res,404,{error:'Endpoint tidak ditemukan.'});if(req.method!=='GET'&&req.method!=='HEAD')return json(res,405,{error:'Metode tidak didukung.'});return staticFile(req,res)}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))createServer(handler).listen(port,'0.0.0.0',()=>console.log(`SAWIT API & situs berjalan pada port ${port}`))
