import {useEffect,useRef,useState,useCallback} from 'react';import {SECTIONS} from '../sections.js';import {reduced,stopLenis,startLenis,scrollToTarget} from '../lib/motion.js'
export default function Nav(){
 const [a,setA]=useState('hero'),[o,setO]=useState(false),[cl,scl]=useState(false),btn=useRef(),prog=useRef(),tm=useRef()
 const closeIdx=useCallback((restore=true)=>{clearTimeout(tm.current);const done=()=>{setO(false);scl(false);if(restore)setTimeout(()=>btn.current?.focus({preventScroll:true}),20)};if(reduced()){done();return}scl(true);tm.current=setTimeout(done,380)},[])
 useEffect(()=>()=>clearTimeout(tm.current),[])
 useEffect(()=>{const f=()=>{const p=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);if(prog.current)prog.current.style.transform=`scaleY(${p})`;let c='hero';SECTIONS.forEach(s=>{const e=document.getElementById(s.id);if(e&&e.getBoundingClientRect().top<innerHeight*.45)c=s.id});setA(c)}
  f();addEventListener('scroll',f,{passive:true});addEventListener('resize',f);return()=>{removeEventListener('scroll',f);removeEventListener('resize',f)}},[])
 useEffect(()=>{if(!o)return;stopLenis();const bg=[document.getElementById('main'),document.querySelector('.rail'),document.querySelector('.foot')].filter(Boolean);bg.forEach(e=>e.inert=true)
  const k=e=>{if(e.key==='Escape')closeIdx(true)
   if(e.key==='Tab'){const l=[btn.current,...document.querySelectorAll('#index a')].filter(Boolean),f=l[0],z=l[l.length-1];if(e.shiftKey&&document.activeElement===f){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();f.focus()}}}
  addEventListener('keydown',k);document.documentElement.classList.add('lock');const t=setTimeout(()=>document.querySelector('#index a.on, #index a')?.focus({preventScroll:true}),reduced()?0:320)
  return()=>{clearTimeout(t);bg.forEach(e=>e.inert=false);removeEventListener('keydown',k);document.documentElement.classList.remove('lock');startLenis()}},[o,closeIdx])
 const go=id=>{closeIdx(false);setTimeout(()=>{const el=document.getElementById(id);if(el)scrollToTarget(el)},reduced()?0:280)}
 const toggle=()=>{if(o)closeIdx(true);else{clearTimeout(tm.current);scl(false);setO(true)}}
 const cur=SECTIONS.find(s=>s.id===a),ci=SECTIONS.indexOf(cur),pad=n=>String(n).padStart(2,'0')
 return(<><header className="top"><a href="#hero" className="logo">CYTO<i>-</i>VISION</a>
  <span className="chap mono" aria-hidden="true"><i className="dot"/>{pad(ci)} / {pad(SECTIONS.length-1)} · {cur.label}</span>
  <button ref={btn} className="idx" aria-expanded={o&&!cl} aria-controls="index" onClick={toggle}><span>{o&&!cl?'Close':'Index'}</span><i/><i/></button></header>
  <nav className="rail" aria-label="Chapters"><div className="rtrack"><div className="rfill" ref={prog}/></div>{SECTIONS.map((s,i)=><a key={s.id} href={'#'+s.id} className={a===s.id?'on':''} aria-label={s.label} aria-current={a===s.id?'true':undefined}><span className="rn mono">{pad(i)}</span><span className="rt"/><em>{s.label}</em></a>)}</nav>
  {o&&<div id="index" className={'indexv'+(cl?' closing':'')} data-lenis-prevent="true" role="dialog" aria-modal="true" aria-label="Site index">
   <i className="gorb" style={{width:'34vmin',height:'34vmin',right:'-11vmin',bottom:'-12vmin',opacity:.8}}/>
   <div className="ixhead mono"><span>Index · {SECTIONS.length} chapters</span><span>Scroll descends from the visible to the microscopic</span></div>
   <ol>{SECTIONS.map((s,i)=><li key={s.id}><a href={'#'+s.id} onClick={e=>{e.preventDefault();go(s.id)}} className={a===s.id?'on':''}><span className="mono">{pad(i)}</span><b className="ixt">{s.label}</b><small>{s.desc}</small>{s.tag&&<u className="mono">{s.tag}</u>}</a></li>)}</ol>
   <div className="ixfoot mono"><span>See what the eye cannot.</span><span>Labels on this site: developed · simulated · planned</span></div></div>}</>)}
