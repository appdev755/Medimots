let ctx,timer,step=0
const C=()=>{try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();return ctx}catch{return null}}
const tone=(f,d,type='sine',v=.08,at=0)=>{const c=C();if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d)}
const FX={tap:()=>tone(520,.07,'triangle'),ok:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.25,'triangle',.1,i*.1)),ko:()=>tone(200,.25,'sawtooth',.06),coin:()=>{tone(988,.08,'square',.05);tone(1319,.2,'square',.05,.08)}}
export const sfx=n=>FX[n]&&FX[n]()
// Boucle « salle de soins » : battement de cœur (lub-dub), bip de moniteur et mélodie entraînante
const M=[523,0,659,0,784,659,0,523,587,0,698,0,880,784,0,587],B=[131,0,0,0,131,0,0,0,175,0,0,0,196,0,0,0]
export const music=on=>{clearInterval(timer);timer=null;if(on&&C())timer=setInterval(()=>{const k=step++%16,h=k%8
 if(h===0)tone(90,.2,'triangle',.22);if(h===2)tone(70,.2,'triangle',.18);if(h===5)tone(1100,.07,'square',.02)
 if(B[k])tone(B[k],.3,'triangle',.07);if(M[k])tone(M[k],.22,'triangle',.05)},125)}
