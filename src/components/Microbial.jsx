import {useState,useEffect,useRef,useCallback} from 'react';import {createPortal} from 'react-dom';import Hud from './Hud.jsx';import {reduced,stopLenis,startLenis,scrollToTarget} from '../lib/motion.js';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger'
const S={fill:'none',stroke:'url(#cvg)',strokeWidth:2.2,strokeLinecap:'round'}
const ART={
bac:<g {...S}><circle cx="22" cy="22" r="8"/><circle cx="36" cy="26" r="8"/><rect x="62" y="12" width="40" height="16" rx="8"/><path d="M12 60q10-14 20 0t20 0t20 0t20 0"/></g>,
arc:<g {...S}><circle cx="40" cy="40" r="22"/><circle cx="40" cy="40" r="17" strokeOpacity=".4"/><path d="M62 40q14-8 24 0t20 0"/></g>,
fun:<g {...S}><circle cx="30" cy="44" r="14"/><circle cx="48" cy="26" r="8"/><path d="M70 60l16-14 18 6M86 46l4-20M104 52l6 14"/></g>,
pro:<g {...S}><ellipse cx="38" cy="40" rx="30" ry="15" transform="rotate(-20 38 40)"/><path d="M16 26l-4-4M26 20l-2-5M44 18l2-5M58 24l5-3M12 44l-5 2M60 58l4 4M34 60l-1 5M20 54l-5 4"/><path d="M88 44q8-14 20-6t-2 18t-18 0z"/></g>,
alg:<g {...S}><rect x="12" y="22" width="44" height="22" rx="11"/><path d="M22 22v22M32 22v22M42 22v22"/><circle cx="76" cy="60" r="7"/><circle cx="90" cy="60" r="7"/><circle cx="104" cy="60" r="7"/></g>,
vir:<g {...S}><path d="M40 16l20 12v24L40 64 20 52V28z"/><path d="M40 16V6M60 28l9-5M60 52l9 5M40 64v10M20 52l-9 5M20 28l-9-5"/><path d="M90 30v26M98 30v26M106 30v26" strokeOpacity=".5"/></g>}
const D=[
{id:'bac',n:'Bacteria',k:'Prokaryotes · cellular',c:'#0d4a5a',i:'Single-celled organisms with no membrane-bound nucleus, found in almost every habitat.',
 f:['Common shapes: cocci (spherical), bacilli (rod-shaped) and spirilla (spiral).','Most have a cell wall containing peptidoglycan.','Typical cells are a few micrometres long.'],
 t:['No nucleus: DNA lies in a region called the nucleoid','Ribosomes present; no membrane-bound organelles','Many divide by binary fission'],
 d:'Bacteria are prokaryotes: their cells lack a membrane-bound nucleus and organelles such as mitochondria. They are essential decomposers and nutrient recyclers, take part in the nitrogen cycle, and live in and on other organisms, including in the human gut. A minority cause disease. Examples: Escherichia coli (bacillus), Staphylococcus aureus (coccus), Lactobacillus (bacillus).'},
{id:'arc',n:'Archaea',k:'Prokaryotes · cellular',c:'#3b2f5a',i:'A separate domain of single-celled prokaryotes, distinct from bacteria in biochemistry and genetics.',
 f:['Cell membranes use ether-linked lipids, unlike bacteria and eukaryotes.','Cell walls lack peptidoglycan.','Many live in extreme habitats, but they also occur in soil, oceans and the gut.'],
 t:['No nucleus, like bacteria','Distinct membrane lipids and some distinct gene-expression machinery','No archaeon is a well-established human pathogen'],
 d:'Archaea were once grouped with bacteria because they look similar under a light microscope, but molecular evidence places them in their own domain. Examples include Halobacterium salinarum (very salty environments), Sulfolobus (hot acidic springs) and methane-producing archaea such as Methanobrevibacter smithii found in the human gut.'},
{id:'fun',n:'Microscopic fungi',k:'Eukaryotes · cellular',c:'#4a3a1c',i:'Eukaryotic organisms with chitin-containing cell walls, including single-celled yeasts and filamentous moulds.',
 f:['Yeasts are single cells that often reproduce by budding.','Moulds grow as thread-like hyphae that form a mycelium.','Fungi absorb nutrients from their surroundings.'],
 t:['True nucleus and membrane-bound organelles','Cell wall contains chitin','Heterotrophic: no photosynthesis'],
 d:'Fungi are major decomposers. Saccharomyces cerevisiae (baker’s yeast) is used in baking and brewing and is a standard model organism. Penicillium and Rhizopus are common moulds; Penicillium is also the source of the first antibiotic, penicillin. Some fungi cause disease in plants and animals.'},
{id:'pro',n:'Protozoa',k:'Eukaryotes · mostly unicellular',c:'#1d4a3a',i:'A traditional grouping of single-celled, animal-like eukaryotes that feed on other organisms or organic matter.',
 f:['Move with cilia, flagella or pseudopodia.','Found in water, soil and as parasites.','“Protozoa” is a convenient grouping, not a single evolutionary lineage.'],
 t:['Eukaryotic single cell','Mostly heterotrophic','Often have contractile vacuoles for water balance in fresh water'],
 d:'Paramecium swims using cilia; Amoeba proteus crawls by extending pseudopodia. Some protozoa are parasites: Plasmodium causes malaria and Giardia causes giardiasis. Free-living protozoa are part of aquatic food webs.'},
{id:'alg',n:'Microscopic algae',k:'Eukaryotes · photosynthetic',c:'#1c4a2a',i:'Photosynthetic eukaryotes, many microscopic, that form much of the base of aquatic food webs.',
 f:['Contain chloroplasts with chlorophyll.','Phytoplankton contribute a substantial share of global photosynthesis.','Cyanobacteria are photosynthetic but are bacteria, not algae.'],
 t:['Chloroplasts and a true nucleus','Unicellular, colonial or filamentous forms','Diatoms have silica cell walls'],
 d:'Examples: Chlorella and Chlamydomonas (single cells), Spirogyra (filaments, common in pond-water practicals) and diatoms. Algae release oxygen and form the base of many aquatic food chains.'},
{id:'vir',n:'Viruses',k:'Acellular · not cells',c:'#4a1c2e',i:'Infectious agents that are not cells and are not classified as cellular microorganisms.',
 f:['A nucleic acid genome (DNA or RNA) inside a protein coat called a capsid; some have an outer envelope.','No metabolism of their own; they replicate only inside host cells.','Far too small for a school light microscope; electron microscopy is used.'],
 t:['Acellular: no cytoplasm, ribosomes or membrane-bound organelles','Host-dependent replication','Infect animals, plants, bacteria (bacteriophages) and more'],
 d:'Viruses sit at the boundary of how “life” is defined and are not placed in the three domains of cellular life. Examples: bacteriophage T4, influenza virus, tobacco mosaic virus. Unlike bacteria, they are not treated with antibiotics.'}]
const HUE={bac:['#43D9E9','#713BFF'],arc:['#9B6DFF','#D85CFF'],fun:['#D85CFF','#F3B66B'],pro:['#43D9E9','#D85CFF'],alg:['#43D9E9','#9B6DFF'],vir:['#D85CFF','#713BFF']}
function Dossier({d,closing,close}){
 const ref=useRef()
 useEffect(()=>{
  stopLenis()
  const bg=[document.querySelector('.top'),document.getElementById('main'),document.querySelector('.rail'),document.querySelector('.foot')].filter(Boolean)
  bg.forEach(e=>e.inert=true)
  ref.current?.focus({preventScroll:true})
  const k=e=>{
   if(e.key==='Escape')close()
   if(e.key==='Tab'){const b=ref.current?.closest('.dossier');if(!b)return;const f=[...b.querySelectorAll('button,a,[tabindex]:not([tabindex="-1"])')];if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
  }
  addEventListener('keydown',k);document.documentElement.classList.add('lock')
  return()=>{bg.forEach(e=>e.inert=false);removeEventListener('keydown',k);document.documentElement.classList.remove('lock');startLenis()}
 },[close])
 return(<div className={'dossier'+(closing?' closing':'')} role="dialog" aria-modal="true" aria-label={d.n+' dossier'} data-lenis-prevent="true">
 <i className="gorb" style={{width:'46vmin',height:'46vmin',right:'-12vmin',top:'8vh'}}/>
 <button ref={ref} className="dclose mono" onClick={close}>Close ✕</button>
 <div className="dgrid"><div className="dleft"><p className="kick">{d.k}</p><h3 className="grad fp">{d.n}</h3><div className="dartw fr"><span className="lab" style={{left:10,top:8}}>Schematic · not a micrograph</span><svg viewBox="0 0 120 80" aria-hidden="true" className="dart">{ART[d.id]}</svg></div></div>
 <div className="dright fp" style={{animationDelay:'.15s'}}><p className="dlead">{d.d}</p><div className="cols"><div><h4 className="mono">Key facts</h4><ul>{d.f.map(x=><li key={x}>{x}</li>)}</ul></div><div><h4 className="mono">Biological characteristics</h4><ul>{d.t.map(x=><li key={x}>{x}</li>)}</ul></div></div>
 <p className="note">Schematic illustration, not a microscope image. Read further: NCERT Class IX/XI biology; OpenStax Microbiology (educational textbooks).</p></div></div></div>)}
export default function Microbial(){
 const cur=useRef(),[o,so]=useState(null),[cl,scl]=useState(false),sec=useRef(),trk=useRef(),pb=useRef(),sel=D.find(x=>x.id===o),op=useRef(),stRef=useRef(),tm=useRef()
 const close=useCallback(()=>{clearTimeout(tm.current);const finish=()=>{so(null);scl(false);setTimeout(()=>op.current?.focus({preventScroll:true}),20)};if(reduced()){finish();return}scl(true);tm.current=setTimeout(finish,360)},[])
 useEffect(()=>()=>clearTimeout(tm.current),[])
 useEffect(()=>{const mm=gsap.matchMedia();mm.add('(min-width:1000px) and (prefers-reduced-motion:no-preference)',()=>{
  const dist=()=>trk.current.scrollWidth-trk.current.parentElement.clientWidth
  const tw=gsap.to(trk.current,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:sec.current,pin:true,scrub:true,start:'top top',end:()=>'+='+dist(),invalidateOnRefresh:true,onUpdate:s=>{if(pb.current)pb.current.style.transform=`scaleX(${s.progress})`;if(cur.current)cur.current.textContent=String(Math.min(D.length,Math.floor(s.progress*D.length)+1)).padStart(2,'0')}}})
  stRef.current=tw.scrollTrigger
  gsap.utils.toArray('.lens svg.ring').forEach(el=>gsap.to(el,{rotate:90,ease:'none',scrollTrigger:{trigger:sec.current,start:'top top',end:()=>'+='+dist(),scrub:true}}))})
  return()=>{stRef.current=null;mm.revert()}},[])
 const onFoc=e=>{const s=e.target.closest?.('.slide'),m=trk.current?.parentElement;if(!s||!m)return;m.scrollLeft=0;const st=stRef.current;if(!st)return;const dist=trk.current.scrollWidth-m.clientWidth,left=s.getBoundingClientRect().left-trk.current.getBoundingClientRect().left;scrollToTarget(st.start+Math.min(1,Math.max(0,left/dist))*(st.end-st.start),{immediate:true})}
 return(<section id="microbial" ref={sec} className="sec mic"><svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><defs><linearGradient id="cvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D85CFF"/><stop offset=".55" stopColor="#9B6DFF"/><stop offset="1" stopColor="#43D9E9"/></linearGradient></defs></svg>
 <div className="mhead"><div className="kickrow"><p className="kick">The microbial universe</p><Hud items={[['Specimen',<span ref={cur} key="c">01</span>],['Groups','06'],['Drawings','Schematic']]}/></div><h2 className="grad">A world beyond <span className="o">the naked eye.</span></h2><p className="lead">Most microorganisms are too small to see unaided. Move through six groups of microscopic life; open a dossier for the full account. Drawings are schematic illustrations, not microscope images.</p></div>
 <div className="mclip"><div className="mtrack" ref={trk} onFocusCapture={onFoc}>{D.map((d,i)=><article key={d.id} className="slide" style={{'--a':HUE[d.id][0],'--b':HUE[d.id][1]}}>
  <div className="lens fr" aria-hidden="true"><span className="lab" style={{left:'-2%',top:'-9%'}}>Field · schematic</span><svg className="ring" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeOpacity=".35"/>{Array.from({length:72},(_,k)=><line key={k} x1="100" y1="4" x2="100" y2={k%6?8:13} stroke="currentColor" strokeOpacity={k%6?.35:.8} transform={`rotate(${k*5} 100 100)`}/>)}</svg>
   <div className="disc"><svg viewBox="0 0 120 80" className="spec">{ART[d.id]}</svg></div></div>
  <div className="stext"><p className="mono kick">Specimen {String(i+1).padStart(2,'0')} / 06 · {d.k}</p><h3>{d.n}</h3><p className="si">{d.i}</p>
   <dl><div><dt className="mono">Key fact</dt><dd>{d.f[0]}</dd></div><div><dt className="mono">Characteristic</dt><dd>{d.t[0]}</dd></div></dl>
   <button className="btn" onClick={e=>{clearTimeout(tm.current);scl(false);op.current=e.currentTarget;so(d.id)}} aria-haspopup="dialog">Open dossier</button></div></article>)}
  <div className="slide end"><p className="mono kick">End of the track</p><h3 className="grad">Now, how do we <span className="o">see them?</span></h3><a className="btn p" href="#microscopy">To the optical bench</a></div></div></div>
 <div className="mprog" aria-hidden="true"><i ref={pb}/></div>
 {typeof document!=='undefined'&&sel&&createPortal(<Dossier key={sel.id} d={sel} closing={cl} close={close}/>,document.body)}</section>)}
