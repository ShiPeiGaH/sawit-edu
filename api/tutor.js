import { handleTutor } from '../lib/tutor.js'

export default async function handler(req,res){
  if(req.method!=='POST'){
    res.setHeader('Allow','POST')
    res.statusCode=405
    res.end('Method Not Allowed')
    return
  }
  return handleTutor(req,res)
}
