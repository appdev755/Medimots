let ctx,timer,step=0
const C=()=>{try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();return ctx}catch{return null}}
const tone=(f,d,type='sine',v=.08,at=0)=>{const c=C();if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d)}
const FX={tap:()=>tone(520,.07,'triangle'),ok:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.25,'triangle',.1,i*.1)),ko:()=>tone(200,.25,'sawtooth',.06),coin:()=>{tone(988,.08,'square',.05);tone(1319,.2,'square',.05,.08)}}
export const sfx=n=>FX[n]&&FX[n]()
// Ambiance douce : accords longs et discrets (Do maj7, La m7, Fa maj7, Sol), petite note de cloche
const CH=[[131,165,196,247],[110,131,165,196],[87,110,131,165],[98,123,147,196]]
const pad=(f,d,v)=>{const c=C();if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+d*.4);g.gain.linearRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d)}
export const music=on=>{clearInterval(timer);timer=null;if(on&&C()){const go=()=>{const c=CH[step++%4];c.forEach(f=>pad(f*2,3.6,.018));tone(c[step%4]*4,1.2,'sine',.012,.8)};go();timer=setInterval(go,3000)}}
