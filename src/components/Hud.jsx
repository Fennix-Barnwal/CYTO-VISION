export default function Hud({items}){return(<div className="hudl" aria-hidden="false">{items.map(([k,v,a])=><span key={k} className={a?'a':''}>{k}<b>{v}</b></span>)}</div>)}
