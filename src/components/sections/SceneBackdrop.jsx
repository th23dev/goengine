import "./scene-objects.css";

export default function SceneBackdrop({ type }) {
  return <div className={`scene-objects objects-${type}`} aria-hidden="true">
    {type === "mobile" ? <><div className="backdrop-vinyl"><span><i />GOENGINE<br />SESSIONS</span></div><div className="backdrop-headphones"><i className="headphone-band" /><i className="headphone-left" /><i className="headphone-right" /></div></> : type === "landing" ? <><div className="backdrop-type"><b>Aa</b><span>DESIGN GOENGINE</span></div><div className="backdrop-swatches"><i /><i /><i /></div></> : <><div className="backdrop-keyboard">{Array.from({length:24},(_,i)=><i key={i} />)}</div><div className="backdrop-chart">{[30,55,45,80,65,100].map((height,i)=><i key={i} style={{height:`${height}%`}} />)}</div></>}
  </div>;
}
