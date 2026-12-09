import { courses, questions } from './content.js'
function shuffle(items,rng=Math.random){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result}
const displayNumber=value=>String(Number(value.toFixed(3))).replace('.',',')
export function makeRunnerGate(question,rng=Math.random){
 let options,answer
 if(question.kind==='choice'){const pairs=shuffle(question.options.map((text,index)=>({text,correct:index===question.answer})),rng);options=pairs.map(p=>p.text);answer=pairs.findIndex(p=>p.correct)}
 else{const n=question.answer,step=Number.isInteger(n)?Math.max(1,Math.round(Math.abs(n)*.2)):Math.max(.25,Math.round(Math.abs(n)*250)/1000),candidates=[n-step,n,n+step,n+2*step].map(displayNumber);const pairs=shuffle(candidates.map((text,index)=>({text,correct:index===1})),rng);options=pairs.map(p=>p.text);answer=pairs.findIndex(p=>p.correct)}
 return {id:question.id,course:question.course,courseName:courses.find(c=>c.id===question.course)?.short||'Teknik',topic:question.topic,level:question.level,q:question.prompt,choices:options,answer,explanation:question.solution}
}
export function createRunnerDeck(rng=Math.random,lastCourse=null){const groups=Object.fromEntries(courses.map(c=>[c.id,shuffle(questions.filter(q=>q.course===c.id&&!q.lessonId),rng)]));const order=shuffle(courses.map(c=>c.id),rng);if(order[0]===lastCourse&&order.length>1)[order[0],order[1]]=[order[1],order[0]];const result=[];while(order.some(id=>groups[id].length)){for(const id of order){const q=groups[id].pop();if(q)result.push(makeRunnerGate(q,rng))}}return result}
export function nextRunnerGate(game,rng=Math.random){if(!game.questionDeck?.length)game.questionDeck=createRunnerDeck(rng,game.lastCourse);const gate=game.questionDeck.shift();game.lastCourse=gate.course;return gate}
