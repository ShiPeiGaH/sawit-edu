import { motion } from 'motion/react'

const fronds = [
  {rotate:-165, length:244}, {rotate:-145, length:286}, {rotate:-125, length:300}, {rotate:-105, length:278},
  {rotate:-75, length:284}, {rotate:-55, length:300}, {rotate:-35, length:292}, {rotate:-15, length:260},
  {rotate:15, length:260}, {rotate:35, length:292}, {rotate:55, length:300}, {rotate:75, length:284},
  {rotate:105, length:278}, {rotate:125, length:300}, {rotate:145, length:286}, {rotate:165, length:244},
]
export default function PalmIllustration({ compact=false }) {
  return <motion.svg className={compact?'palm-svg compact':'palm-svg'} viewBox="0 0 640 670" role="img" aria-label="Ilustrasi botani pohon palem tropis" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1}}>
    <defs>
      <linearGradient id="trunk" x1="0" x2="1"><stop stopColor="#6d6040"/><stop offset=".5" stopColor="#a48a58"/><stop offset="1" stopColor="#5c573a"/></linearGradient>
      <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9aaa69"/><stop offset=".52" stopColor="#496c42"/><stop offset="1" stopColor="#284d39"/></linearGradient>
    </defs>
    <ellipse cx="315" cy="631" rx="176" ry="16" fill="#0b302a" opacity=".18"/>
    <path d="M292 625 C304 540 305 443 302 354 C301 320 309 287 318 259 L349 260 C338 310 342 340 344 374 C347 481 343 558 357 625Z" fill="url(#trunk)"/>
    {Array.from({length:11},(_,i)=><path key={i} d={`M${299+i*.3} ${331+i*27} Q325 ${349+i*27} ${344+i*.9} ${339+i*27}`} stroke="#514d34" strokeWidth="5" opacity=".52" fill="none"/>)}
    <g transform="translate(324 272)">
      {fronds.map(({rotate,length},i)=><g key={rotate} transform={`rotate(${rotate})`}>
        <path d={`M0 0 Q${length*.48} -27 ${length} 8`} fill="none" stroke="#536d3e" strokeWidth="5" strokeLinecap="round"/>
        {Array.from({length:13},(_,j)=>{const x=24+j*(length-47)/13;const w=39+(j<7?j:13-j)*3;return <g key={j}>
          <path d={`M${x} ${-6-j*.07} Q${x+w*.44} ${-w*.85} ${x+w*.78} ${-w*.87} Q${x+w*.55} ${-w*.32} ${x+8} 0Z`} fill="url(#leaf)" opacity={i%2?.92:1}/>
          <path d={`M${x+3} 1 Q${x+w*.48} ${w*.65} ${x+w*.75} ${w*.67} Q${x+w*.49} ${w*.18} ${x+4} 0Z`} fill="url(#leaf)" opacity=".9"/>
        </g>})}
      </g>)}
    </g>
  </motion.svg>
}
