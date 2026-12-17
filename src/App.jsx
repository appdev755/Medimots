import {useState,useEffect} from 'react'
import {MODES} from './data.js'
const KEY='medimots_v1'
const T={fr:{slogan:'Une image, un mot, un savoir pour la vie.',pick:'Choisis un mode',check:'Valider',ok:'Bravo ! +5 pièces',ko:'Ce n’est pas ça, réessaie.',next:'Suivant',back:'Retour',menu:'Menu',letter:'Lettre (50)',all:'Réponse (100)',mix:'Mélanger',poor:'Pièces insuffisantes',done:'terminés',ph:'Ta réponse'},
en:{slogan:'One image, one word, knowledge for life.',pick:'Choose a mode',check:'Check',ok:'Well done! +5 coins',ko:'Not quite, try again.',next:'Next',back:'Back',menu:'Menu',letter:'Letter (50)',all:'Answer (100)',mix:'Shuffle',poor:'Not enough coins',done:'done',ph:'Your answer'}}
export const norm=s=>s.toLowerCase().replace(/œ/g,'oe').replace(/β/g,'b').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'')
const BADGES=[[1,'🥉'],[5,'🥈'],[10,'🥇'],[20,'🏆']]
const tot=s=>Object.entries(s.done).filter(([k])=>k!=='revision').reduce((n,[,v])=>n+v.length,0)
const shuf=a=>[...a].sort(()=>Math.random()-.5)
const load=()=>{try{return{lang:'fr',coins:0,score:0,done:{},...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return{lang:'fr',coins:0,score:0,done:{}}}}
export default function App(){
 const [s,setS]=useState(load),[mode,setMode]=useState(null),[lv,setLv]=useState(null)
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}},[s])
 const t=T[s.lang],L=s.lang
 return <div className="app"><header><h1>MEDI<b>MOTS</b></h1><div className="bar"><span>🪙 {s.coins}</span><span>⭐ {s.score}</span>
  <button onClick={()=>setS({...s,lang:L==='fr'?'en':'fr'})}>{L==='fr'?'EN':'FR'}</button></div></header>
  {!mode&&<main><p className="slogan">{t.slogan}</p><p className="badges" data-testid="badges">{BADGES.filter(([n])=>tot(s)>=n).map(([,b])=>b).join(' ')}</p><h2>{t.pick}</h2><div className="grid">{Object.entries(MODES).map(([k,m])=>
   <button key={k} className="card" onClick={()=>setMode(k)}><span>{m.icon}</span>{m[L]}<small>{(s.done[k]||[]).length}/{m.levels.length} {t.done}</small></button>)}</div></main>}
  {mode&&lv===null&&<main><button onClick={()=>setMode(null)}>← {t.menu}</button><h2>{MODES[mode][L]}</h2><div className="grid lv">{MODES[mode].levels.map((_,i)=>{const d=s.done[mode]||[];const open=i===0||d.includes(i-1)||d.includes(i)
   return <button key={i} disabled={!open} className={d.includes(i)?'card ok':'card'} onClick={()=>setLv(i)}>{open?i+1:'🔒'}{d.includes(i)&&' ✓'}</button>})}</div></main>}
  {mode&&lv!==null&&<Game key={mode+lv} mode={mode} i={lv} s={s} setS={setS} t={t} L={L} exit={()=>setLv(null)} next={()=>setLv(lv+1<MODES[mode].levels.length?lv+1:null)}/>}
 </div>}
function Game({mode,i,s,setS,t,L,exit,next}){
 const q=MODES[mode].levels[i],target=norm(q.a[0]),ok=q.a.map(norm)
 const [val,setVal]=useState(''),[res,setRes]=useState(null),[msg,setMsg]=useState('')
 const [tiles,setTiles]=useState(()=>shuf([...target,...shuf('aeilnorstu'.split('')).slice(0,4)]))
 const pay=c=>{if(s.coins<c){setMsg(t.poor);return false}setS(p=>({...p,coins:p.coins-c}));return true}
 const check=()=>{if(ok.includes(norm(val))){const first=!(s.done[mode]||[]).includes(i)
  setS(p=>({...p,coins:p.coins+(first?5:0),score:p.score+(first?10:0),done:{...p.done,[mode]:[...new Set([...(p.done[mode]||[]),i])]}}));setRes('ok')}else setMsg(t.ko)}
 const letter=()=>{let k=0;const n=norm(val);while(k<n.length&&n[k]===target[k])k++;if(k<target.length&&pay(50))setVal(target.slice(0,k+1))}
 const all=()=>{if(pay(100)){setVal(target);setMsg('')}}
 return <main><button onClick={exit}>← {t.back}</button><h2>#{i+1}</h2><p className="hint">💡 {q.h[L]}</p>
 {res?<div className="expl"><b>{t.ok}</b><p>{q.e[L]}</p><button className="primary" onClick={next}>{t.next}</button></div>:<>
  <input value={val} placeholder={t.ph} onChange={e=>{setVal(e.target.value);setMsg('')}} onKeyDown={e=>e.key==='Enter'&&check()}/>
  <div className="tiles">{tiles.map((c,k)=><button key={k} className="tile" onClick={()=>setVal(val+c)}>{c.toUpperCase()}</button>)}</div>
  <div className="row"><button onClick={()=>setTiles(shuf(tiles))}>🔀 {t.mix}</button><button onClick={()=>setVal(val.slice(0,-1))}>⌫</button><button onClick={letter}>{t.letter}</button><button onClick={all}>{t.all}</button></div>
  <button className="primary" onClick={check}>{t.check}</button><p className="msg">{msg}</p></>}</main>}
