import {useEffect,useState} from 'react';import {MotionConfig} from 'framer-motion';import Lenis from 'lenis';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Nav from './components/Nav.jsx';import Hero from './components/Hero.jsx';import Microbial from './components/Microbial.jsx';import Microscopy from './components/Microscopy.jsx';import Vision from './components/Vision.jsx';import Software from './components/Software.jsx';import Instrument from './components/Instrument.jsx';import Status from './components/Status.jsx';import References from './components/References.jsx';import {SECTIONS} from './sections.js'
gsap.registerPlugin(ScrollTrigger)
import {reduced} from './lib/motion.js'
export default function App(){
 const [gone,setGone]=useState(reduced())
 useEffect(()=>{if(reduced())return;let ok=true;const min=new Promise(r=>setTimeout(r,1300)),fonts=Promise.race([document.fonts?.ready,new Promise(r=>setTimeout(r,3000))]);Promise.all([min,fonts]).then(()=>ok&&setGone(true));return()=>{ok=false}},[])
 /* Restore position after a reload or back navigation. The browser restores before pinned sections have their final height, so do it ourselves once layout is stable. */
 useEffect(()=>{
  const K='cv-scroll',nav=performance.getEntriesByType?.('navigation')?.[0],back=nav&&(nav.type==='reload'||nav.type==='back_forward'),saved=back&&!location.hash?+sessionStorage.getItem(K)||0:0
  if('scrollRestoration' in history)history.scrollRestoration='manual'
  let tm;const save=()=>{clearTimeout(tm);tm=setTimeout(()=>{try{sessionStorage.setItem(K,String(Math.round(scrollY)))}catch{}},120)}
  addEventListener('scroll',save,{passive:true})
  const r=saved?setTimeout(()=>{ScrollTrigger.refresh();scrollTo(0,saved)},reduced()?200:900):0
  return()=>{removeEventListener('scroll',save);clearTimeout(tm);clearTimeout(r)}},[])
 useEffect(()=>{
  if(reduced())return
  ScrollTrigger.batch('.rv',{start:'top 90%',once:true,onEnter:e=>gsap.fromTo(e,{y:30,opacity:0,filter:'blur(8px)'},{y:0,opacity:1,filter:'blur(0px)',stagger:.09,duration:1.1,ease:'power3.out',overwrite:true,clearProps:'filter'})})
  /* section headings: masked rise */
  gsap.utils.toArray('.sh h2,.vh h2,.mhead h2,.bleft h2,.iside h2').forEach(h=>gsap.from(h,{y:28,opacity:0,filter:'blur(10px)',duration:1.2,ease:'power3.out',clearProps:'filter',scrollTrigger:{trigger:h,start:'top 88%',once:true}}))
  gsap.utils.toArray('.kick').forEach(k=>gsap.fromTo(k,{'--k':0},{'--k':1,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:k,start:'top 92%',once:true}}))
  gsap.utils.toArray('[data-par]').forEach(o=>gsap.to(o,{y:o.dataset.par*1,ease:'none',scrollTrigger:{trigger:o.parentElement,start:'top bottom',end:'bottom top',scrub:true}}))
  const l=new Lenis({lerp:.1,anchors:true});l.on('scroll',ScrollTrigger.update)
  const tick=t=>l.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0)
  return()=>{gsap.ticker.remove(tick);l.destroy()}},[])
 return(<MotionConfig reducedMotion="user"><div className={'pre'+(gone?' gone':'')} aria-hidden={gone} role="status"><div className="prein"><b>CYTO<i>-</i>VISION</b><span className="mono">Focusing optics</span><u/></div></div>
 <a className="skip" href="#main">Skip to content</a><Nav/><main id="main"><Hero/><Microbial/><Microscopy/><Vision/><Software/><Instrument/><Status/><References/></main>
 <footer className="foot"><i className="gorb" data-par="-60" style={{width:'26vmin',height:'26vmin',right:'4vw',top:'-4vmin'}}/><p className="big" aria-hidden="true">CYTO-<span className="o">VISION</span></p><div className="row"><div><b>See what the eye cannot.</b>An intelligent approach to microscopy and AI-assisted biological image analysis.</div>
 <div><b>Chapters</b>{SECTIONS.slice(1).map(s=><a key={s.id} href={'#'+s.id}>{s.label}</a>)}</div><div><b>Project</b>Arnav Khantwal<br/>Kartik Barnwal<br/>CBSE Science Exhibition 2026<br/>AI for Better Life<a href="#hero" style={{marginTop:10,color:'var(--cy)'}}>Back to top ↑</a></div></div>
 <small>CYTO-VISION is at the design and software-demonstration stage. The physical microscope and a trained, validated AI model are under development. Analysis shown on this site is simulated. Organism drawings and the hero scene are illustrations, not microscope images.</small></footer></MotionConfig>)}
