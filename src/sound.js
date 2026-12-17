let ctx,timer,step=0
const C=()=>{try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();return ctx}catch{return null}}
const tone=(f,d,type='sine',v=.08,at=0)=>{const c=C();if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d)}
const FX={tap:()=>tone(520,.07,'triangle'),ok:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.25,'triangle',.1,i*.1)),ko:()=>tone(200,.25,'sawtooth',.06),coin:()=>{tone(988,.08,'square',.05);tone(1319,.2,'square',.05,.08)}}
export const sfx=n=>FX[n]&&FX[n]()
const N=[262,294,330,392,440,392,330,294]
export const music=on=>{clearInterval(timer);timer=null;if(on&&C())timer=setInterval(()=>tone(N[step++%8],.5,'sine',.03),450)}
