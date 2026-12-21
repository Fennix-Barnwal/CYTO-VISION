import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const hasGL=()=>{try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch{return false}}
const glowTex=()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
/* Environment made of coloured light panels so glossy surfaces pick up violet, magenta and cyan reflections */
const makeEnv=r=>{const s=new THREE.Scene();s.add(new THREE.Mesh(new THREE.SphereGeometry(30,24,16),new THREE.MeshBasicMaterial({color:0x0b0818,side:THREE.BackSide})))
 const panel=(c,k,w,h,x,y,z)=>{const m=new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}),o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.lookAt(0,0,0);s.add(o)}
 panel(0x9B6DFF,7,14,6,-14,9,8);panel(0xD85CFF,6,10,8,15,-2,6);panel(0x43D9E9,5,18,3,0,-10,-8);panel(0x713BFF,5,8,12,0,6,-16);panel(0xffffff,3,6,2,2,14,10)
 const p=new THREE.PMREMGenerator(r),t=p.fromScene(s,.03);p.dispose();s.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});return t}
const wob=(geo,amp,f)=>{const p=geo.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize(),d=1+amp*(Math.sin(n.x*f+1.3)*Math.sin(n.y*f*1.2+.4)+Math.sin(n.z*f*.9+2.1)*.6);p.setXYZ(i,n.x*d,n.y*d,n.z*d)}geo.computeVertexNormals();return geo}
export default function Hero(){
 const cv=useRef(),root=useRef(),zr=useRef(),sbr=useRef(),slr=useRef(),[ok,setOk]=useState(hasGL),[reduce]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 useEffect(()=>{
  const ctx=gsap.context(()=>{
   if(!reduce){
    gsap.from('.hl>span',{yPercent:115,duration:1.5,stagger:.16,ease:'power4.out',delay:.7})
    gsap.from('.hin',{y:24,opacity:0,duration:1.1,stagger:.12,ease:'power3.out',delay:1.15})
    gsap.to('.htype',{yPercent:-20,opacity:0,ease:'none',scrollTrigger:{trigger:root.current,start:'10% top',end:'48% top',scrub:true}})
    gsap.to('.hsub',{y:-72,opacity:0,ease:'none',scrollTrigger:{trigger:root.current,start:'5% top',end:'34% top',scrub:true}})}},root)
  if(!ok)return()=>ctx.revert()
  const small=innerWidth<800,disp=[]
  let r;try{r=new THREE.WebGLRenderer({canvas:cv.current,antialias:!small,alpha:true,powerPreference:'high-performance'})}catch{setOk(false);return()=>ctx.revert()}
  const cvEl=cv.current,lost=e=>{e.preventDefault();setOk(false)};cvEl.addEventListener('webglcontextlost',lost)
  r.setPixelRatio(Math.min(devicePixelRatio,small?1.5:2));r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.1
  const s=new THREE.Scene();s.fog=new THREE.FogExp2(0x080811,.03)
  const envRT=makeEnv(r);s.environment=envRT.texture;s.environmentIntensity=1;disp.push(envRT)
  const cam=new THREE.PerspectiveCamera(38,1,.1,120)
  const kl=new THREE.PointLight(0x9B6DFF,110,0,2);kl.position.set(-3,3,5);const ml=new THREE.PointLight(0xD85CFF,80,0,2);ml.position.set(6,-2,3);const cl=new THREE.PointLight(0x43D9E9,70,0,2);cl.position.set(1,4,-3);s.add(kl,ml,cl,new THREE.AmbientLight(0x3a2a75,.7))
  const trans=!small
  const glass=(color,att,ad=3)=>{const m=new THREE.MeshPhysicalMaterial({color,roughness:.04,ior:1.38,clearcoat:1,clearcoatRoughness:.04,iridescence:.6,iridescenceIOR:1.3,envMapIntensity:1.3})
   if(trans){m.transmission=.96;m.thickness=1.1;m.attenuationColor=new THREE.Color(att);m.attenuationDistance=ad}else{m.transparent=true;m.opacity=.5}disp.push(m);return m}
  const solid=(c,e,k)=>{const m=new THREE.MeshPhysicalMaterial({color:c,emissive:e,emissiveIntensity:k,roughness:.3,clearcoat:.7});disp.push(m);return m}
  /* Illustrative eukaryote-like cell: membrane, nucleus, organelles. Not a microscope image. */
  const cell=new THREE.Group(),mg=wob(new THREE.SphereGeometry(1,80,60),.045,2.4);disp.push(mg)
  cell.add(new THREE.Mesh(mg,glass(0xe6d8ff,0x9B6DFF)))
  const nuc=new THREE.Mesh(new THREE.SphereGeometry(.34,40,30),solid(0xD85CFF,0x9a2fe0,1.1));nuc.position.set(.1,.04,.05);disp.push(nuc.geometry);cell.add(nuc)
  const nu2=new THREE.Mesh(new THREE.SphereGeometry(.12,24,18),solid(0xffffff,0xD85CFF,1.6));nu2.position.set(.18,.1,.3);disp.push(nu2.geometry);cell.add(nu2)
  const orgG=new THREE.CapsuleGeometry(.065,.22,6,12);disp.push(orgG);const orgs=[]
  for(let i=0;i<9;i++){const o=new THREE.Mesh(orgG,solid(0x43D9E9,0x0b9fb5,.9)),a=i/9*6.283,rr=.52+(i%3)*.08;o.userData={a,rr,y:(i%4-1.5)*.2,sp:.14+i*.018};cell.add(o);orgs.push(o)}
  /* Illustrative spirillum */
  const hx=new THREE.CatmullRomCurve3(Array.from({length:120},(_,i)=>{const t=i/119,a=t*Math.PI*2*3.4,e=Math.sin(Math.PI*t)**.35;return new THREE.Vector3(Math.cos(a)*.5*e,(t-.5)*3.4,Math.sin(a)*.5*e)}))
  const hg=new THREE.TubeGeometry(hx,360,.13,18);disp.push(hg);const heli=new THREE.Group();heli.add(new THREE.Mesh(hg,glass(0xf3c4ff,0xD85CFF,2)))
  const core=new THREE.Mesh(new THREE.TubeGeometry(hx,360,.04,10),solid(0x43D9E9,0x0b9fb5,1.2));disp.push(core.geometry);heli.add(core);heli.rotation.z=.5
  s.add(cell,heli)
  const fg=[new THREE.CapsuleGeometry(.1,.38,6,14),new THREE.SphereGeometry(.15,20,14)];disp.push(...fg)
  const fm=[0x9B6DFF,0x43D9E9,0xD85CFF].map(c=>{const m=new THREE.MeshPhysicalMaterial({color:c,roughness:.12,clearcoat:1,transparent:true,opacity:.5,emissive:c,emissiveIntensity:.2});disp.push(m);return m})
  const fl=[],N=small?12:30
  for(let i=0;i<N;i++){const m=new THREE.Mesh(fg[i%2],fm[i%3]);m.position.set((Math.random()-.5)*18,(Math.random()-.5)*10,-1-Math.random()*16);m.rotation.set(Math.random()*6,Math.random()*6,0);m.userData={v:[(Math.random()-.5)*.3,(Math.random()-.5)*.3],b:m.position.y,ph:Math.random()*6};s.add(m);fl.push(m)}
  const P=small?500:1600,pg=new THREE.BufferGeometry(),pa=new Float32Array(P*3),pc=new Float32Array(P*3),pal=[new THREE.Color(0x9B6DFF),new THREE.Color(0x43D9E9),new THREE.Color(0xD85CFF)]
  for(let i=0;i<P;i++){pa[i*3]=(Math.random()-.5)*28;pa[i*3+1]=(Math.random()-.5)*16;pa[i*3+2]=-Math.random()*22+7;const c=pal[i%3];pc[i*3]=c.r;pc[i*3+1]=c.g;pc[i*3+2]=c.b}
  pg.setAttribute('position',new THREE.BufferAttribute(pa,3));pg.setAttribute('color',new THREE.BufferAttribute(pc,3))
  const gt=glowTex(),pm=new THREE.PointsMaterial({size:.09,map:gt,vertexColors:true,transparent:true,opacity:.7,depthWrite:false,blending:THREE.AdditiveBlending});const pts=new THREE.Points(pg,pm);s.add(pts);disp.push(pg,pm,gt)
  const halo=(c,sc,o)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:c,transparent:true,opacity:o,depthWrite:false,blending:THREE.AdditiveBlending}));sp.scale.set(sc,sc,1);s.add(sp);disp.push(sp.material);return sp}
  const h1=halo(0x713BFF,11,.6),h2=halo(0x43D9E9,9,.16)
  let lay={cx:2.6,cy:0,cs:1.9,hx:-4.4,hy:2.2,hs:.6}
  const stick=root.current.querySelector('.hstick')
  if(slr.current)slr.current.style.width='110px'
  const sz=()=>{const w=stick.clientWidth,h=stick.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const a=w/h
   lay=a<.95?{cx:.2,cy:1.35,cs:1.45,hx:-1.1,hy:-.2,hs:.42}:a<1.4?{cx:2.1,cy:.4,cs:1.5,hx:-3.2,hy:2.2,hs:.5}:{cx:Math.min(4.1,a*1.5),cy:.1,cs:1.95,hx:-Math.min(5,a*2.2),hy:2.3,hs:.62}}
  sz();addEventListener('resize',sz)
  const intro={v:reduce?1:0};if(!reduce)gsap.to(intro,{v:1,duration:2.4,ease:'power3.out',delay:.4})
  const mouse={x:0,y:0},sm={x:0,y:0},mv=e=>{mouse.x=e.clientX/innerWidth-.5;mouse.y=e.clientY/innerHeight-.5};if(!reduce)addEventListener('pointermove',mv,{passive:true})
  let raf=0,vis=true,lastZ='',lastS=''
  const clk=new THREE.Clock(),tgt=new THREE.Vector3(),hf=stick.querySelector('.hfill')
  const fmt=u=>u>=1000?(u/1000).toFixed(u>=10000?0:1)+' mm':u>=10?u.toFixed(0)+' µm':u>=1?u.toFixed(1)+' µm':(u*1000).toFixed(0)+' nm'
  const frame=()=>{const t=reduce?2:clk.getElapsedTime(),span=Math.max(1,root.current.offsetHeight-innerHeight),q0=reduce?0:Math.min(Math.max(scrollY/span,0),1),q=q0*q0*(3-2*q0),e=1-(1-intro.v)**3
   sm.x+=(mouse.x-sm.x)*.05;sm.y+=(mouse.y-sm.y)*.05
   cell.position.set(lay.cx,lay.cy+Math.sin(t*.5)*.1,0);cell.scale.setScalar(lay.cs*(.6+.4*e));cell.rotation.y=t*.12;cell.rotation.x=Math.sin(t*.2)*.12
   heli.position.set(lay.hx,lay.hy+Math.cos(t*.45)*.1,-2);heli.scale.setScalar(lay.hs*(.6+.4*e));heli.rotation.y=t*.12;heli.children.forEach(c=>c.rotation.y=t*.25)
   orgs.forEach(o=>{const a=o.userData.a+t*o.userData.sp;o.position.set(Math.cos(a)*o.userData.rr,o.userData.y,Math.sin(a)*o.userData.rr);o.rotation.z=a})
   fl.forEach(m=>{m.rotation.x+=m.userData.v[0]*.01;m.rotation.y+=m.userData.v[1]*.01;m.position.y=m.userData.b+Math.sin(t*.3+m.userData.ph)*.25})
   /* camera: a controlled dolly from the wide shot into the cell */
   const cz=8-q*(8-(lay.cs+2.1));tgt.set(lay.cx*q,lay.cy*q,0)
   cam.position.set(lay.cx*q+sm.x*.8*(1-q),lay.cy*q-sm.y*.5*(1-q),cz);cam.lookAt(tgt)
   h1.position.set(lay.cx,lay.cy,-2.5);h2.position.set(0,-3,-8);pts.rotation.y=t*.004
   pm.opacity=.7*e;h1.material.opacity=.6*e*(1-q*.6);h2.material.opacity=.16*e
   if(zr.current){const z=Math.exp(q0*Math.log(600)),zt='×'+(z<10?z.toFixed(1):Math.round(z)),st=fmt(1000/z);if(zt!==lastZ){lastZ=zt;zr.current.textContent=zt}if(st!==lastS){lastS=st;sbr.current.textContent=st}}
   if(hf)hf.style.opacity=Math.max(0,(q0-.74)/.26)
   r.render(s,cam)}
  const loop=()=>{if(!vis||document.documentElement.classList.contains('lock')){raf=0;return}frame();raf=requestAnimationFrame(loop)}
  const wake=()=>{if(vis&&!reduce&&!raf&&!document.documentElement.classList.contains('lock')){clk.getDelta();raf=requestAnimationFrame(loop)}}
  const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting&&e.intersectionRatio>.04;if(vis)wake()},{threshold:[0,.04,.1]});io.observe(root.current)
  const mo=new MutationObserver(wake);mo.observe(document.documentElement,{attributes:true,attributeFilter:['class']})
  let cleanR;if(reduce){frame();const rr=()=>{sz();frame()};addEventListener('resize',rr);cleanR=()=>removeEventListener('resize',rr)}else raf=requestAnimationFrame(loop)
  return()=>{cvEl.removeEventListener('webglcontextlost',lost);cancelAnimationFrame(raf);io.disconnect();mo.disconnect();removeEventListener('resize',sz);removeEventListener('pointermove',mv);cleanR?.();ctx.revert();disp.forEach(d=>d.dispose?.());s.traverse(o=>{o.geometry?.dispose?.()});r.dispose()}
 },[ok,reduce])
 return(<section id="hero" ref={root} className="hero" style={reduce?{height:'100vh'}:undefined}><div className="hstick">
  <div className="hcopy"><div className="htype"><h1 aria-label="See what the eye cannot."><span className="hl"><span>SEE WHAT</span></span><span className="hl"><span className="out">THE EYE CANNOT.</span></span></h1></div>
  <div className="hsub"><p className="hk hin mono">CBSE Science Exhibition 2026 · AI for Better Life</p><p className="lead hin">An AI-powered microscopic image-analysis system supported by custom optical acquisition hardware.</p>
   <div className="btns hin"><a className="btn p" href="#vision">Explore AI analysis</a><a className="btn" href="#engineering">Inspect the hardware</a></div>
   <p className="note hin" style={{marginTop:18}}>The cell and spirillum are stylised illustrations, not microscope images. The zoom readout is illustrative.</p></div></div>
  {ok?<canvas ref={cv} aria-hidden="true"/>:<div className="fb" aria-hidden="true"><i className="a"/><i className="b"/></div>}
  <div className="hvig"/><div className="hfill"/>
  <div className="hud mono" aria-hidden="true"><span>Illustrative zoom</span><b ref={zr}>×1</b><span className="sb"><i ref={slr}/>{'\u00A0'}<em ref={sbr}>1.0 mm</em></span></div>
  <a href="#microbial" className="cue mono" aria-label="Scroll to content"><span/>scroll</a></div></section>)}
