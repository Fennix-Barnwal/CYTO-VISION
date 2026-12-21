import {useEffect,useMemo,useRef,useState} from 'react';import Hud from './Hud.jsx';import {run,W,hist} from '../lib/pipeline.js';import {draw,Hist} from './Vision.jsx'
const VIEWS=[['Raw',0],['Filtered',2],['Binary',3],['Labelled',4],['Annotated',5]]
export default function Software(){
 const [passes,setPasses]=useState(2),[man,setMan]=useState(false),[thr,setThr]=useState(120),[v,setV]=useState(4),cv=useRef()
 const P=useMemo(()=>run({passes,manual:man?thr:null}),[passes,man,thr])
 useEffect(()=>{draw(cv.current,VIEWS[v][1],P)},[v,P])
 const el=P.R.filter(r=>r.ar>1.8).length
 const onViewKey=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();setV(Math.min(VIEWS.length-1,v+1))}
  else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();setV(Math.max(0,v-1))}
  else if(e.key==='Home'){e.preventDefault();setV(0)}
  else if(e.key==='End'){e.preventDefault();setV(VIEWS.length-1)}
 }
 return(<section id="software" className="sec soft"><div className="pad"><div className="sh"><div className="kickrow rv"><p className="kick">Analysis console</p><Hud items={[['Mode','Simulated',1],['Image','Synthetic 200×200'],['Regions',P.R.length],['Threshold',P.t]]}/></div><h2 className="grad rv">From observation to <span className="o">digital analysis.</span></h2>
 <p className="lead rv">An interface built for this site to demonstrate how interactive image analysis works. It runs real classical image-processing code on a synthetic image; adjust the parameters to see how smoothing and thresholding affect region counts.</p></div>
 <div className="win fr rv" role="group" aria-label="Analysis console">
  <div className="wbar"><i/><i/><i/><span className="mono">cyto-vision · analysis console · synthetic image 200×200 px</span><span className="mono sim">SIMULATED · NOT AI</span></div>
  <div className="wbody"><aside className="wside"><h4 className="mono">Parameters</h4>
   <label>Smoothing passes (3×3 box blur)<b className="mono">{passes}</b><input type="range" min="0" max="4" step="1" value={passes} onChange={e=>setPasses(+e.target.value)}/></label>
   <div className="seg" role="group" aria-label="Threshold mode"><button aria-pressed={!man} onClick={()=>setMan(false)}>Otsu (automatic)</button><button aria-pressed={man} onClick={()=>{if(!man)setThr(P.ot);setMan(true)}}>Manual</button></div>
   <label className={man?'':'dis'}>Manual threshold<b className="mono">{man?thr:P.ot}</b><input type="range" min="1" max="254" value={man?thr:P.ot} disabled={!man} onChange={e=>setThr(+e.target.value)}/></label>
   <h4 className="mono" style={{marginTop:26}}>View</h4><div className="views" role="tablist" aria-label="Image view" onKeyDown={onViewKey}>{VIEWS.map(([n],i)=><button key={n} id={`swtab${i}`} role="tab" aria-controls="swpanel" aria-selected={v===i} tabIndex={v===i?0:-1} onClick={()=>setV(i)}>{n}</button>)}</div>
   <p className="note" style={{marginTop:22}}>Otsu’s method would choose {P.ot}. With few smoothing passes the noise breaks objects into many tiny regions; with a poor threshold objects merge or vanish.</p></aside>
  <div className="wmain" id="swpanel" role="tabpanel" aria-labelledby={`swtab${v}`}><div className="wview" style={{position:'relative'}}><i className="scanl" key={v} aria-hidden="true"/><canvas ref={cv} width={W} height={W} aria-label={`Synthetic image, ${VIEWS[v][0]} view`}/></div>
   <div className="wread"><div className="kpi"><span className="mono">Regions counted</span><b aria-live="polite">{P.R.length}</b></div><div className="kpi"><span className="mono">Elongated (aspect &gt; 1.8)</span><b>{el}</b></div><div className="kpi"><span className="mono">Threshold used</span><b>{P.t}</b></div>
    <Hist h={hist(P.bl)} mark={P.t} color="#43D9E9" label="Histogram of the smoothed image with threshold"/></div></div>
  <div className="wtab"><table className="tbl"><thead><tr><th>#</th><th>area (px)</th><th>aspect</th></tr></thead><tbody>{P.R.slice(0,12).map(r=><tr key={r.id}><td>{r.id}</td><td>{r.area}</td><td>{r.ar.toFixed(2)}</td></tr>)}</tbody></table>{P.R.length>12&&<p className="note">+ {P.R.length-12} more regions</p>}</div></div></div>
 <p className="note" style={{marginTop:22,maxWidth:'80ch'}}>This console is a demonstration interface created for this website. It is not the software prototype described in the project report, and its results are not experimental data. No trained or validated AI model exists yet.</p></div></section>)}
