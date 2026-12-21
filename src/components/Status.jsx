import Hud from './Hud.jsx'
const ARCH=[
 ['Problem & focus','Manual microscopic inspection and cell counting are slow, tiring and subjective. CYTO-VISION centres on automated computer vision and AI image analysis to assist biological observation.'],
 ['Acquisition hardware','The microscope provides controlled transmitted LED illumination, condenser optics, objective lenses, a mechanical stage, a digital camera port and onboard processing electronics.'],
 ['Vision & AI role','Classical image processing handles preprocessing, noise filtering and thresholding, while neural networks such as U-Net or Cellpose are intended for segmentation and classification once trained.']
]
const ROWS=[
 ['CAD','3D CAD microscope design','Developed','Interactive 36-component model on this site; dimensions marked provisional or TBD remain unconfirmed.'],
 ['Software','Software interface prototype','Developed','Described in the project report. This site shows a separate demonstration console, not that prototype.'],
 ['Demonstration','Browser image-processing demos','Simulated','Classical code run on a synthetic image (blur, Otsu thresholding, flood-fill labelling). Not microscope data and not AI.'],
 ['Hardware','Integrated physical microscope','Under development','Physical optical, mechanical and electronic component selection and assembly are in progress.'],
 ['AI model','Trained and validated AI model','Under development','Requires annotated biological datasets and train/validation/test evaluation. No accuracy figures exist.'],
 ['Integration','Camera-to-analysis integration','Proposed','End-to-end pipeline connecting physical camera capture directly to automated analysis on the processing board.'],
 ['Validation','Experimental validation workflow','Proposed','Testing complete microscope capture and AI-assisted counting against ground-truth measurements.']
]
const K={Developed:'ok',Simulated:'sim','Under development':'wip',Proposed:'plan'}
export default function Status(){return(<section id="status" className="sec stat"><i className="gorb" data-par="-90" style={{width:'38vmin',height:'38vmin',right:'-10vmin',top:'18%'}}/><div className="pad rel"><div className="sh"><div className="kickrow rv"><p className="kick">Architecture &amp; status · unified initiative</p><Hud items={[['Developed',ROWS.filter(r=>r[2]==='Developed').length,1],['Simulated',ROWS.filter(r=>r[2]==='Simulated').length],['Under development',ROWS.filter(r=>r[2]==='Under development').length],['Proposed',ROWS.filter(r=>r[2]==='Proposed').length]]}/></div><h2 className="grad rv">Unified system, <span className="o">honestly stated.</span></h2>
<p className="lead rv">CYTO-VISION is presented as one connected AI-microscopy initiative. No experimental results, accuracy figures or performance claims are reported; every element is labelled as it stands today.</p></div>
<div className="arch rv">{ARCH.map(([t,d])=><article key={t}><h3 className="mono">{t}</h3><p>{d}</p></article>)}</div>
<ul className="ledger rv">{ROWS.map(([a,b,c,d])=><li key={b} className={K[c]}><span className="mono la">{a}</span><h3>{b}</h3><span className="pillst mono">{c}</span><p>{d}</p></li>)}</ul></div></section>)}
