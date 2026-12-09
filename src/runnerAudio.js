// Bunyi dan musik orisinal yang disintesis di browser. AudioContext dibuat setelah klik pengguna.
export function createRunnerAudio(){
 let context=null,enabled=true,musicBus=null,musicTimer=null,nextStep=0,step=0,hatBuffer=null
 const ensure=()=>{if(!enabled)return null;const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return null;if(!context)context=new Audio();if(context.state==='suspended')context.resume().catch(()=>{});return context}
 const freq=midi=>440*2**((midi-69)/12)
 function voice(hz,duration,volume,type='sine',delay=0,bus=null,endHz=hz){
  const audio=ensure();if(!audio)return
  const start=audio.currentTime+delay,osc=audio.createOscillator(),gain=audio.createGain()
  osc.type=type;osc.frequency.setValueAtTime(Math.max(1,hz),start);osc.frequency.exponentialRampToValueAtTime(Math.max(1,endHz),start+duration)
  gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),start+.009);gain.gain.exponentialRampToValueAtTime(.0001,start+duration)
  osc.connect(gain).connect(bus||audio.destination);osc.start(start);osc.stop(start+duration+.015)
 }
 function noise(duration=.14,volume=.16,highpass=320,delay=0,bus=null){
  const audio=ensure();if(!audio)return
  const buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate),data=buffer.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)
  const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain(),now=audio.currentTime+delay
  source.buffer=buffer;filter.type='highpass';filter.frequency.value=highpass;gain.gain.setValueAtTime(volume,now);gain.gain.exponentialRampToValueAtTime(.0001,now+duration)
  source.connect(filter).connect(gain).connect(bus||audio.destination);source.start(now);source.stop(now+duration)
 }
 function percussion(bufferTime,kind,bus){const audio=ensure();if(!audio)return;const delay=Math.max(0,bufferTime-audio.currentTime);if(kind==='kick')voice(122,.16,.22,'sine',delay,bus,48);else if(kind==='snare')noise(.105,.12,1200,delay,bus);else noise(.045,.055,5000,delay,bus)}
 const chords=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,64]]
 const melody=[0,null,2,null,1,null,2,null,3,null,2,1,0,null,1,null,2,null,3,null,2,null,1,null,0,null,1,2,3,null,2,null,0,null,1,null,2,null,1,null,3,null,2,1,0,null,1,null,1,null,2,null,3,null,2,null,1,null,0,1,2,null,1,null]
 function scheduleStep(when){const audio=ensure();if(!audio||!musicBus)return;const part=Math.floor(step/16)%4,beat=step%16,chord=chords[part],delay=Math.max(0,when-audio.currentTime)
  if(beat%8===0)percussion(when,'kick',musicBus)
  if(beat===4||beat===12)percussion(when,'snare',musicBus)
  if(beat%2===0)percussion(when,'hat',musicBus)
  if(beat%4===0)voice(freq(chord[0]-24),.23,.11,'triangle',delay,musicBus)
  if(beat===2||beat===6||beat===10||beat===14)voice(freq(chord[(beat/4|0)%4]),.22,.065,'triangle',delay,musicBus)
  const note=melody[step%melody.length];if(note!==null)voice(freq(chord[note]+12),.125,.07,'sine',delay,musicBus)
  step++
 }
 function startMusic(){const audio=ensure();if(!audio||musicTimer)return;musicBus=audio.createGain();musicBus.gain.setValueAtTime(enabled?.5:0,audio.currentTime);musicBus.connect(audio.destination);nextStep=audio.currentTime+.06;const stepDuration=60/128/4
  const schedule=()=>{if(!context||!musicBus)return;while(nextStep<audio.currentTime+.22){scheduleStep(nextStep);nextStep+=stepDuration}}
  schedule();musicTimer=window.setInterval(schedule,75)
 }
 function stopMusic(){if(musicTimer!==null){window.clearInterval(musicTimer);musicTimer=null}if(musicBus&&context){const old=musicBus;old.gain.cancelScheduledValues(context.currentTime);old.gain.setTargetAtTime(.0001,context.currentTime,.035);window.setTimeout(()=>{try{old.disconnect()}catch{}},550)}musicBus=null}
 const play={
  start(){voice(420,.12,.09,'triangle',0,null,620);voice(620,.18,.09,'sine',.1,null,930)},
  lane(){voice(210,.08,.045,'triangle',0,null,330)},
  jump(){voice(310,.19,.095,'triangle',0,null,660)},
  coin(){voice(660,.12,.15,'sine',0,null,990);voice(990,.2,.1,'sine',.09,null,1480)},
  hit(){noise(.23,.23,140);voice(145,.29,.2,'sawtooth',0,null,53)},
  quiz(){voice(480,.16,.11,'triangle',0,null,720);voice(720,.2,.1,'sine',.15,null,960)},
  correct(){voice(560,.13,.1,'sine',0,null,760);voice(760,.2,.12,'sine',.1,null,1140)},
  wrong(){voice(270,.17,.11,'triangle',0,null,180);voice(180,.28,.11,'triangle',.14,null,95)},
  endCrash(){voice(210,.36,.13,'triangle',0,null,90);noise(.24,.1,180)},
  endQuiz(){voice(360,.22,.1,'sine',0,null,240);voice(240,.3,.08,'sine',.19,null,140)},
  endRecord(){voice(440,.16,.11,'sine',0,null,660);voice(660,.16,.11,'sine',.14,null,880);voice(880,.34,.12,'sine',.28,null,1320)}
 }
 return {play,startMusic,stopMusic,setEnabled(value){enabled=value;if(musicBus&&context){musicBus.gain.cancelScheduledValues(context.currentTime);musicBus.gain.setTargetAtTime(value?.5:.0001,context.currentTime,.025)}},unlock:ensure,close(){stopMusic();context?.close().catch(()=>{});context=null}}
}
