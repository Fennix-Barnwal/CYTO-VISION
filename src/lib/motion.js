/* Shared motion language: one easing, three durations, one entrance ("focus pull": blur and rise settle into sharp). */
export const EZ=[.2,.8,.2,1]
export const D={hover:.35,state:.8,enter:1.2}
export const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches
export const tr=(d=D.state)=>({duration:reduced()?0:d,ease:EZ})
export const FP={initial:{opacity:0,y:18,filter:'blur(10px)'},animate:{opacity:1,y:0,filter:'blur(0px)'},exit:{opacity:0,y:-10,filter:'blur(6px)'}}

let _lenis=null
export const setLenis=l=>{_lenis=l}
export const getLenis=()=>_lenis
export const stopLenis=()=>{_lenis?.stop()}
export const startLenis=()=>{_lenis?.start()}
export const scrollToTarget=(target,{immediate=false,duration=.85,offset=0}={})=>{
 const imm=immediate||reduced()
 let t=target
 if(typeof t==='string')t=document.querySelector(t)
 if(t instanceof HTMLElement&&t.parentElement?.classList.contains('pin-spacer'))t=t.parentElement
 if(_lenis){_lenis.scrollTo(t,{immediate:imm,duration:imm?0:duration,offset});return}
 if(typeof t==='number'){window.scrollTo({top:t+offset,behavior:imm?'auto':'smooth'});return}
 if(t){const y=t.getBoundingClientRect().top+window.scrollY+offset;window.scrollTo({top:y,behavior:imm?'auto':'smooth'})}
}
