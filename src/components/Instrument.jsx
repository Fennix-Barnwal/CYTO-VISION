import {useEffect,useRef,useState} from 'react';import Hud from './Hud.jsx';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const hasGL=()=>{try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch{return false}}
const CH=[['Assembled','The whole instrument as designed: base, column and arm, specimen stage, optics and electronics in one frame.',0,''],
['Exploded','Every part separates along its own axis, using the original CAD’s explosion offsets.',1,''],
['Optical assembly','Everything else dims so the optical components stand out. Component IDs are unchanged.',.7,'Optical Assembly'],
['Reassembled','The parts return home. Select any part to read its ID, function and connections.',0,'']]
export default function Instrument(){
 const sec=useRef(),box=useRef(),fr=useRef(),[act,setAct]=useState(false),[load,setLoad]=useState(false),[ready,setReady]=useState(false),[auto,setAuto]=useState(true),[gl]=useState(hasGL),[ch,setCh]=useState(0),[info,setInfo]=useState(null)
 const [reduce]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[pin]=useState(()=>!reduce&&innerWidth>=800),live=useRef(true);live.current=auto&&!act
 const api=()=>{try{return fr.current.contentWindow.__cv}catch{return null}}
 const exr=useRef(),setEx=v=>{if(exr.current)exr.current.textContent=Math.round(v*100)+'%';try{const e=fr.current.contentDocument.getElementById('ex');if(e){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}}catch{}}
 const apply=k=>{const [,,ex,a]=CH[k];setEx(ex);api()?.setA(a)}
 useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setLoad(true);io.disconnect()}},{rootMargin:'700px'});io.observe(sec.current);return()=>io.disconnect()},[])
 useEffect(()=>{if(ready){const a=api();if(a)setInfo({n:a.count,a:a.assemblies})}},[ready])
 const last=useRef(-1)
 useEffect(()=>{if(!pin)return;const sync=s=>{if(!live.current)return;const p=s.progress,k=Math.min(3,Math.floor(p*4));setCh(k)
   if(k!==last.current){last.current=k;apply(k)}
   /* smooth explode between chapter anchors */const loc=p*4-k,tgt=CH[k][2],prev=CH[Math.max(0,k-1)][2],e=loc<.35?prev+(tgt-prev)*(loc/.35):tgt;if(k!==2||loc<.35)setEx(Math.max(0,Math.min(1,e)))}
  const st=ScrollTrigger.create({trigger:sec.current,start:'top top',end:'bottom bottom',onUpdate:sync});if(ready){last.current=-1;sync(st)};return()=>st.kill()},[pin,ready])
 useEffect(()=>{const k=e=>{if(e.key==='Escape'&&act&&!document.fullscreenElement){setAct(false)}};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[act])
 useEffect(()=>{const f=()=>{if(document.fullscreenElement)setAct(true)};document.addEventListener('fullscreenchange',f);return()=>document.removeEventListener('fullscreenchange',f)},[])
 const take=()=>{setAct(true);setAuto(false)}
 const release=()=>{document.fullscreenElement&&document.exitFullscreen?.();setAct(false)}
 const full=()=>{take();box.current.requestFullscreen?.().catch(()=>{})}
 const go=k=>{setCh(k);if(pin&&auto&&!act){const top=sec.current.offsetTop+(k+.5)/4*(sec.current.offsetHeight-innerHeight);scrollTo({top,behavior:reduce?'auto':'smooth'})}else apply(k)}
 return(<section id="engineering" ref={sec} className="sec inst" style={{height:pin?'420vh':'auto'}}><div className={pin?'istick':'iflow'}>
 <div className="iside"><p className="kick">The instrument · original CAD model</p><h2 className="grad">Engineered <span className="o">to see.</span></h2>
  <ol className="chs" aria-label="Chapters">{CH.map((c,k)=><li key={c[0]} className={ch===k?'on':''}><button onClick={()=>go(k)} aria-current={ch===k?'step':undefined}><span className="mono">{String(k+1).padStart(2,'0')}</span><b>{c[0]}</b></button><p>{c[1]}</p></li>)}</ol>
  <dl className="spec"><div><dt className="mono">Components in model</dt><dd>{info?info.n:'—'}</dd></div><div><dt className="mono">Assemblies</dt><dd>{info?info.a.length:'—'}</dd></div></dl>
  <p className="note">Designed in CAD, not a tested instrument. The physical microscope is under development. Dimensions and materials marked provisional, estimated or TBD in the model remain unconfirmed.</p></div>
 <div className="idev"><div className="ihud"><Hud items={[['Model','Original CAD'],['Components',info?info.n:'—'],['Chapter',`${String(ch+1).padStart(2,'0')}/04`,1],['Explode',<span ref={exr} key="e">0%</span>],['Others',CH[ch][3]?'Dimmed':'Normal']]}/></div><div className="vbox fr" ref={box}>
  <div className="vframe">{gl?<>{load&&<iframe ref={fr} title="Interactive CYTO-VISION microscope CAD model" src="/cad/index.html" onLoad={()=>setReady(true)} style={{pointerEvents:act?'auto':'none'}}/>}
   {!ready&&<div className="vmsg"><div className="ring"/>Loading CAD model…</div>}
   {ready&&!act&&<button className="gate" onClick={take}>Click to interact · drag rotate · wheel zoom · right-drag pan</button>}</>
   :<div className="vmsg">WebGL is unavailable in this browser, so the interactive model cannot run. The CAD design groups its components into four assemblies (structural, optical, mechanical, electronics).</div>}</div></div>
  <div className="vtools">{gl&&<span className="mono vst">{!ready?'Loading':act?'Manual control':auto?'Scroll-driven':'Paused'}</span>}
   {gl&&ready&&!act&&<button className="btn" onClick={take}>Take control</button>}{act&&<button className="btn" onClick={release}>Release to scrolling</button>}{!reduce&&!auto&&!act&&<button className="btn" onClick={()=>setAuto(true)}>Resume story</button>}{gl&&<button className="btn" onClick={full}>Fullscreen</button>}</div></div>
 </div></section>)}
