import { spawn } from 'node:child_process'
const processes=[]
for(const [cmd,args] of [[process.execPath,['server.mjs']],[process.execPath,['node_modules/vite/bin/vite.js','--host','0.0.0.0']]]){
 const child=spawn(cmd,args,{stdio:'inherit',env:process.env});processes.push(child);child.on('exit',code=>{if(code&&code!==0){processes.forEach(p=>p.kill());process.exitCode=code}})
}
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{processes.forEach(p=>p.kill(signal))})
