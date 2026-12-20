import Hud from './Hud.jsx'
const ROWS=[['CAD','3D CAD microscope design','Developed','Interactive model on this site; dimensions marked provisional or TBD remain unconfirmed.'],
['Software','Software interface prototype','Developed','Described in the project report. This site shows a separate demonstration console, not the prototype itself.'],
['Demonstration','Image-processing demos on this site','Simulated','Classical code run on a synthetic image. Not microscope data and not AI.'],
['Hardware','Integrated physical microscope','Under development','Final component selection is in progress.'],
['AI','Trained and validated AI model','Under development','No accuracy or performance figures exist.'],
['System','Complete camera-to-analysis integration','Proposed','Planned for a later stage.'],
['Validation','Validated AI-assisted image-analysis workflow','Proposed','Requires labelled datasets and experimental testing.']]
const K={Developed:'ok',Simulated:'sim','Under development':'wip',Proposed:'plan'}
export default function Status(){return(<section id="status" className="sec stat"><i className="gorb" data-par="-90" style={{width:'38vmin',height:'38vmin',right:'-10vmin',top:'18%'}}/><div className="pad rel"><div className="sh"><div className="kickrow rv"><p className="kick">Status ledger · November 2026 report</p><Hud items={[['Developed',ROWS.filter(r=>r[2]==='Developed').length,1],['Simulated',ROWS.filter(r=>r[2]==='Simulated').length],['Under development',ROWS.filter(r=>r[2]==='Under development').length],['Proposed',ROWS.filter(r=>r[2]==='Proposed').length]]}/></div><h2 className="grad rv">What is built, simulated <span className="o">and planned.</span></h2>
<p className="lead rv">No experimental results, accuracy figures or performance claims are reported. Every item is labelled as it stands today.</p></div>
<ul className="ledger rv">{ROWS.map(([a,b,c,d],i)=><li key={b} className={K[c]}><span className="ln o">{String(i+1).padStart(2,'0')}</span><span className="mono la">{a}</span><h3>{b}</h3><span className="pillst mono">{c}</span><p>{d}</p></li>)}</ul></div></section>)}
