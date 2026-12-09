import { useEffect, useMemo, useState } from 'react'
import { lessons, courses } from './content'
const KEY='sawit-engineering-v1'
export const localDay=(date=new Date())=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`
const initial={name:'Mahasiswa',completed:[],activity:[],quizHistory:[],bookmarks:[],flashKnown:[],lastLesson:null,completedChapters:[],savedGraphs:[],tutorHistory:[],runnerHistory:[],runnerSpent:0,runnerCharacter:'student-m',runnerUnlocked:[],runnerLooks:{},theme:'light'}
function load(){try{const raw=JSON.parse(localStorage.getItem(KEY));return raw&&typeof raw==='object'?{...initial,...raw}:initial}catch{return initial}}
export function useLearning(){const [state,setState]=useState(load)
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}},[state])
 const touch=()=>localDay()
 const update=fn=>setState(s=>{const next=fn(s);return {...next,activity:[...new Set([...s.activity,touch()])].sort()}})
 const complete=id=>update(s=>({...s,completed:[...new Set([...s.completed,id])],lastLesson:id}))
 const completeChapter=id=>update(s=>({...s,completedChapters:[...new Set([...s.completedChapters,id])]}))
 const saveGraph=graph=>update(s=>({...s,savedGraphs:[graph,...s.savedGraphs.filter(g=>g.id!==graph.id)].slice(0,30)}))
 const removeGraph=id=>update(s=>({...s,savedGraphs:s.savedGraphs.filter(g=>g.id!==id)}))
 const recordTutor=entry=>update(s=>({...s,tutorHistory:[...s.tutorHistory,{...entry,date:new Date().toISOString()}].slice(-50)}))
 const recordRun=entry=>update(s=>({...s,runnerHistory:[...s.runnerHistory,{...entry,date:new Date().toISOString()}].slice(-50)}))
 const saveRunnerLoadout=patch=>setState(s=>({...s,...patch}))
 const study=id=>update(s=>({...s,lastLesson:id}))
 const recordQuiz=entry=>update(s=>({...s,quizHistory:[...s.quizHistory,{...entry,date:new Date().toISOString()}]}))
 const toggleBookmark=id=>update(s=>({...s,bookmarks:s.bookmarks.includes(id)?s.bookmarks.filter(x=>x!==id):[...s.bookmarks,id]}))
 const markFlash=(id,known)=>update(s=>({...s,flashKnown:known?[...new Set([...s.flashKnown,id])]:s.flashKnown.filter(x=>x!==id)}))
 const setName=name=>setState(s=>({...s,name:name.trim().slice(0,40)||'Mahasiswa'}))
 const setTheme=theme=>setState(s=>({...s,theme}))
 const stats=useMemo(()=>{const day=new Date();let streak=0;const dates=new Set(state.activity);for(let i=0;i<366;i++){const d=new Date(day);d.setDate(day.getDate()-i);if(i===0&&!dates.has(localDay(d)))continue;if(dates.has(localDay(d)))streak++;else break}const avg=state.quizHistory.length?Math.round(state.quizHistory.reduce((a,h)=>a+h.percent,0)/state.quizHistory.length):0;const mastery=Object.fromEntries(courses.map(c=>[c.id,Math.round(100*c.lessonIds.filter(id=>state.completed.includes(id)).length/c.lessonIds.length)]));return {streak,avg,mastery,xp:state.completed.length*50+state.completedChapters.length*80+state.quizHistory.filter(h=>h.percent>=60).length*20+state.runnerHistory.reduce((sum,r)=>sum+(r.xp||0),0),lessons:state.completed.length,courseCount:courses.filter(c=>c.lessonIds.some(id=>state.completed.includes(id))).length}},[state])
 return {state,stats,complete,completeChapter,study,recordQuiz,toggleBookmark,markFlash,saveGraph,removeGraph,recordTutor,recordRun,saveRunnerLoadout,setName,setTheme}
}
export function useRoute(){const get=()=>decodeURIComponent(location.hash.replace(/^#\/?/,'')||'beranda');const [route,setRoute]=useState(get);useEffect(()=>{const sync=()=>{setRoute(get());window.scrollTo({top:0,behavior:'instant'})};window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[]);return route}
export const go=path=>{location.hash=`/${path}`}
export const courseFor=id=>courses.find(c=>c.id===id)
export const lessonFor=id=>lessons.find(l=>l.id===id)
