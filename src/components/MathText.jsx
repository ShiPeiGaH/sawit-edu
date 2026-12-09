import { useEffect, useRef, useState } from 'react'
let loader
function loadMathJax(){
 if(typeof window==='undefined'||!navigator.onLine)return Promise.reject(new Error('offline'))
 if(window.MathJax?.typesetPromise)return Promise.resolve()
 if(!loader){
  window.MathJax={tex:{inlineMath:[['\\(','\\)']]},startup:{typeset:false}}
  loader=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';script.async=true;script.onload=resolve;script.onerror=reject;document.head.appendChild(script)})
 }
 return loader
}
export default function MathText({text,mathml,tex,className=''}){
 const ref=useRef(null),[ready,setReady]=useState(false)
 useEffect(()=>{if(!tex)return;let active=true;loadMathJax().then(()=>{if(active)setReady(true)}).catch(()=>{});return()=>{active=false}},[tex])
 useEffect(()=>{if(ready&&ref.current)window.MathJax?.typesetPromise?.([ref.current]).catch(()=>{})},[ready,tex])
 return <span ref={ref} className={`math-text ${className}`} aria-label={text}>{ready&&tex?<span>{`\\(${tex}\\)`}</span>:mathml?<span dangerouslySetInnerHTML={{__html:mathml}}/>:<span>{text}</span>}</span>
}
