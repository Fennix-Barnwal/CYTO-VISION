import {useState,useEffect,useRef} from 'react';import Hud from './Hud.jsx';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {scrollToTarget,reduced} from '../lib/motion.js'
const OBJ=[{m:4,na:.10},{m:10,na:.25},{m:40,na:.65}],EYE=[5,10,15]
function Mag(){const [o,so]=useState(10),[e,se]=useState(10),t=o*e
 return(<div className="calc"><h3>Magnification calculator</h3>
 <div className="row"><span className="mono">Objective</span>{OBJ.map(x=><button className="chip" key={x.m} aria-pressed={o===x.m} onClick={()=>so(x.m)}>{x.m}×</button>)}</div>
 <div className="row"><span className="mono">Eyepiece</span>{EYE.map(x=><button className="chip" key={x} aria-pressed={e===x} onClick={()=>se(x)}>{x}×</button>)}</div>
 <p className="rd grad" aria-live="polite" aria-label={`${o} times ${e} times equals ${t} times`}>{t}×</p><p className="rdm mono">{o}× objective × {e}× eyepiece</p>
 <div className="fov" role="img" aria-label={`Illustrative field of view at ${t} times`}><div className="fovin" style={{transform:`scale(${t/100})`}}/></div>
 <p className="note">Illustrative field of view, not a microscope image.</p>
 <p className="expl">Total magnification = objective × eyepiece. Magnification only makes the image larger. <b>Resolution</b>, the ability to separate two close points, is set by the optics (previous stage). Enlarging a blurry image just gives a bigger blurry image.</p></div>)}
function Res(){const [l,sl]=useState(550),[na,sn]=useState(.65),[sep,ss]=useState(300),d=.61*l/na,sg=.84*d/2.355,ok=sep>=d
 const g=(x,c)=>Math.exp(-((x-c)**2)/(2*sg*sg)),xs=[];for(let x=-700;x<=700;x+=10)xs.push(x)
 const P=f=>xs.map((x,i)=>`${i?'L':'M'}${(x+700)/2},${150-f(x)*55}`).join('')
 return(<div className="calc"><h3>Resolution calculator · d = 0.61 λ / NA</h3>
 <label>Wavelength λ <b className="mono">{l} nm</b><input type="range" min="400" max="700" value={l} onChange={e=>sl(+e.target.value)}/></label>
 <label>Numerical aperture NA <b className="mono">{na.toFixed(2)}</b><input type="range" min=".1" max="1.4" step=".05" value={na} onChange={e=>sn(+e.target.value)}/></label>
 <label>Distance between two points <b className="mono">{sep} nm</b><input type="range" min="100" max="700" step="10" value={sep} onChange={e=>ss(+e.target.value)}/></label>
 <p className="rd grad" aria-live="polite">d ≈ {d.toFixed(0)}<small>nm</small></p><p className="rdm mono">{ok?'Points resolved':'Points blur together'}</p>
 <svg viewBox="0 0 700 160" className="plot" role="img" aria-label="Two overlapping intensity profiles"><path d={P(x=>g(x,-sep/2))} className="dash"/><path d={P(x=>g(x,sep/2))} className="dash"/><path d={P(x=>g(x,-sep/2)+g(x,sep/2))} className={ok?'sum ok':'sum'}/></svg>
 <p className="note">Explanatory simulation, not experimental data.</p>
 <p className="expl">d is the smallest separation at which two point sources are distinguishable under the Rayleigh criterion. Shorter wavelength (blue light) or higher NA gives a smaller d, so finer detail. Assumes incoherent point sources; real specimens, stains and sensors add limits. Typical NA values are about 0.10 for 4×, 0.25 for 10× and 0.65 for 40× objectives; the CYTO-VISION objectives’ NA is still to be determined.</p></div>)}
const C=[
{n:'LED light source',y:445,f:'Provides illumination from below.',x:'In the CAD design a white LED is planned, with brightness set electronically. Light that passes through a thin specimen carries the image.'},
{n:'Condenser',y:350,f:'Focuses light onto the specimen.',x:'A lens group gathers the light into a cone. Its aperture changes contrast and how fully the objective is used.'},
{n:'Specimen',y:255,f:'The thin, usually stained sample.',x:'Stains absorb or scatter light differently in different structures, giving the contrast we see.'},
{n:'Objective lens',y:160,f:'Forms the first magnified image.',x:'Its numerical aperture sets resolution. The design plans 4×, 10× and 40× objectives on a turret.'},
{n:'Eyepiece / camera',y:65,f:'Shows or records the image.',x:'The eyepiece magnifies the image for the eye; a camera sensor records the digital frames sent to CYTO-VISION’s analysis pipeline.'}]
const Y=C.map(c=>c.y)
export default function Microscopy(){
 const sec=useRef(),ph=useRef(),stRef=useRef(),[i,si]=useState(0),[pin,setPin]=useState(()=>innerWidth>=1000&&!reduced()),c=C[i]
 useEffect(()=>{const f=()=>{const p=innerWidth>=1000&&!reduced();setPin(prev=>{if(prev!==p)setTimeout(()=>ScrollTrigger.refresh(),50);return p})};addEventListener('resize',f);return()=>removeEventListener('resize',f)},[])
 useEffect(()=>{if(!pin){stRef.current=null;return}const st=ScrollTrigger.create({trigger:sec.current,start:'top top',end:'bottom bottom',onUpdate:s=>{const p=s.progress,k=Math.min(4,Math.floor(p*5));si(k);
   if(ph.current){const f=Math.min(1,p),y=Y[0]+(Y[4]-Y[0])*f;ph.current.setAttribute('cy',y)}}});stRef.current=st;return()=>{stRef.current=null;st.kill()}},[pin])
 const jump=k=>{if(!pin||!stRef.current){si(k);return}const st=stRef.current;scrollToTarget(st.start+(k+.5)/5*(st.end-st.start),{duration:.75})}
 const py=Y[i]
 return(<section id="microscopy" ref={sec} className="sec bench" style={pin?{height:'380vh'}:undefined}><div className={pin?'bstick':'bflow'}>
  <div className="bleft"><div className="kickrow"><p className="kick">The optical bench</p></div><h2 className="grad">From light to <span className="o">discovery.</span></h2><p className="lead">Before an algorithm can inspect a cell, optics must form a sharp, well-lit image. A condenser shapes LED light, a stage positions the slide, and objectives feed the camera port. {pin?'Scroll to follow one beam of light through the instrument.':'Select a stage to follow the light through the instrument.'}</p>
  <div className="obw fr"><span className="lab" style={{left:8,top:6}}>Light path · schematic</span><svg viewBox="0 0 300 500" role="group" aria-label="Optical path diagram" className="obs"><defs><linearGradient id="bg2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#43D9E9" stopOpacity=".05"/><stop offset=".5" stopColor="#9B6DFF" stopOpacity=".3"/><stop offset="1" stopColor="#D85CFF" stopOpacity=".1"/></linearGradient></defs>
   <path d="M135 440L105 350L142 255L120 160L140 65L160 65L180 160L158 255L195 350L165 440Z" fill="url(#bg2)"/><path d="M150 440V70" className="beam"/>
   <circle cx="150" cy={py} r="40" className="ring2" style={{cy:py}}/><circle ref={ph} cx="150" cy={pin?Y[0]:py} r="6" className="ph"/>
   {C.map((k,j)=><g key={k.n} role="button" tabIndex="0" aria-label={k.n} className={'cp'+(j===i?' on':'')} onClick={()=>jump(j)} onKeyDown={e=>(e.key==='Enter'||e.key===' ')&&(e.preventDefault(),jump(j))}><rect x="85" y={k.y-16} width="130" height="32" rx="2"/><text x="150" y={k.y+4} textAnchor="middle">{k.n}</text></g>)}</svg></div>
  <p className="note">Simplified schematic. Ray shape and photon position are illustrative.</p></div>
  <div className="bright" aria-live="polite"><div className="bidx"><b className="o">{String(i+1).padStart(2,'0')}</b><span className="mono">/ 05 · from the light source</span><Hud items={[['Stage',`${String(i+1).padStart(2,'0')}/05`,1],['Beam at',c.n]]}/></div>
   <h3 key={i} className="fp">{c.n}</h3><p className="bf fp" key={'f'+i}>{c.f}</p><p className="bx">{c.x}</p>
   {i===3&&<Res/>}{i===4&&<Mag/>}
   {!pin&&<div className="bnav"><button className="chip" disabled={i===0} onClick={()=>si(i-1)}>← Previous stage</button><button className="chip" disabled={i===4} onClick={()=>si(i+1)}>Next stage →</button></div>}</div>
 </div></section>)}
