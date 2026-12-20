export const W=200
export function synth(){let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647}
 const cells=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)cells.push({x:33+i*67+(r()-.5)*14,y:33+j*67+(r()-.5)*14,a:9+r()*8,b:5+r()*4,t:r()*3.14})
 const g=new Float32Array(W*W)
 for(let y=0;y<W;y++)for(let x=0;x<W;x++){let v=215;for(const c of cells){const dx=x-c.x,dy=y-c.y,u=dx*Math.cos(c.t)+dy*Math.sin(c.t),w=-dx*Math.sin(c.t)+dy*Math.cos(c.t);if(u*u/(c.a*c.a)+w*w/(c.b*c.b)<1)v=95}
  g[y*W+x]=v+(r()+r()+r()-1.5)*40}
 return g}
export const stretch=g=>{let lo=1e9,hi=-1e9;g.forEach(v=>{lo=Math.min(lo,v);hi=Math.max(hi,v)});return g.map(v=>(v-lo)/(hi-lo)*255)}
export function blur(g,n=2){let a=g;for(let k=0;k<n;k++){const b=new Float32Array(W*W);for(let y=0;y<W;y++)for(let x=0;x<W;x++){let s=0,n=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i,Y=y+j;if(X>=0&&Y>=0&&X<W&&Y<W){s+=a[Y*W+X];n++}}b[y*W+x]=s/n}a=b}return a}
export function otsu(g){const h=new Array(256).fill(0);g.forEach(v=>h[Math.max(0,Math.min(255,Math.round(v)))]++)
 const N=g.length;let sum=0;for(let i=0;i<256;i++)sum+=i*h[i];let wb=0,sb=0,best=0,t=0
 for(let i=0;i<256;i++){wb+=h[i];if(!wb)continue;const wf=N-wb;if(!wf)break;sb+=i*h[i];const d=sb/wb-(sum-sb)/wf,v=wb*wf*d*d;if(v>best){best=v;t=i}}return t}
export function label(bin){const L=new Int32Array(W*W);let n=0;const R=[]
 for(let p=0;p<W*W;p++){if(!bin[p]||L[p])continue;n++;const st=[p];L[p]=n;let a=0,sx=0,sy=0,x0=W,y0=W,x1=0,y1=0
  while(st.length){const q=st.pop(),x=q%W,y=(q-x)/W;a++;sx+=x;sy+=y;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
   for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<W&&Y<W){const m=Y*W+X;if(bin[m]&&!L[m]){L[m]=n;st.push(m)}}}}
  if(a>=30)R.push({id:R.length+1,lab:n,area:a,cx:sx/a,cy:sy/a,x0,y0,x1,y1,ar:Math.max(x1-x0+1,y1-y0+1)/Math.min(x1-x0+1,y1-y0+1)})}
 return{L,R}}
export const hist=(g,b=32)=>{const h=new Array(b).fill(0);g.forEach(v=>{h[Math.max(0,Math.min(b-1,Math.floor(v/256*b)))]++});return h}
export function run(o={}){const passes=o.passes??2,raw=synth(),st=stretch(raw),bl=blur(st,passes),ot=otsu(bl),t=o.manual??ot,bin=bl.map(v=>v<t?1:0),{L,R}=label(bin);return{raw,st,bl,t,ot,bin,L,R}}
