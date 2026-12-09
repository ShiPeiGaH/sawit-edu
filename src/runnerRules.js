export const RUNNER_MAPS=[
 {id:'sawit',name:'Hutan Sawit',short:'Sawit',description:'Jalur hijau tropis sebagai awal petualangan.',icon:'🌴'},
 {id:'api',name:'Hutan Membara',short:'Kebakaran',description:'Lari melewati hutan yang diselimuti asap dan bara.',icon:'🔥'},
 {id:'laut',name:'Dasar Laut',short:'Bawah laut',description:'Lintasan biru di antara karang dan gelembung.',icon:'🌊'},
 {id:'angkasa',name:'Luar Angkasa',short:'Angkasa',description:'Jalur bintang dengan planet dan cahaya neon.',icon:'🪐'},
]
export const QUIZ_SECONDS=12
export const MAP_DURATION=20
export function mapForElapsed(startMap='sawit',elapsed=0){const index=Math.max(0,RUNNER_MAPS.findIndex(m=>m.id===startMap));return RUNNER_MAPS[(index+Math.floor(Math.max(0,elapsed)/MAP_DURATION))%RUNNER_MAPS.length].id}
export function speedForElapsed(seconds){return Math.min(1.28,.34+Math.max(0,seconds)*.013)}
export function spawnIntervalForElapsed(seconds){return Math.max(.5,1.08-Math.max(0,seconds)*.007)}
export function remainingQuizSeconds(deadline,now){return Math.max(0,Math.ceil((deadline-now)/1000))}
