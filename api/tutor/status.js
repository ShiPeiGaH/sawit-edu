import { handleTutorStatus } from '../../lib/tutor.js'

export default async function handler(req,res){
  if(req.method!=='GET'){
    res.setHeader('Allow','GET')
    res.statusCode=405
    res.end('Method Not Allowed')
    return
  }
  return handleTutorStatus(req,res)
}
