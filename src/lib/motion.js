/* Shared motion language: one easing, three durations, one entrance ("focus pull": blur and rise settle into sharp). */
export const EZ=[.2,.8,.2,1]
export const D={hover:.35,state:.8,enter:1.2}
export const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches
export const tr=(d=D.state)=>({duration:reduced()?0:d,ease:EZ})
export const FP={initial:{opacity:0,y:18,filter:'blur(10px)'},animate:{opacity:1,y:0,filter:'blur(0px)'},exit:{opacity:0,y:-10,filter:'blur(6px)'}}
