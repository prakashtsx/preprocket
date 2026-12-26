import Image from "next/image";
import { companies } from "./paths";
import styles from "./cards.module.css";

export function Tree() {
  const nodes = [[150,23,8], [83,84,4], [217,84,12], [42,144,2], [124,144,6], [176,144,10], [258,144,14]];
  return <svg viewBox="0 0 300 170" className={styles.diagram} aria-hidden>
    <g fill="none" strokeWidth="2" strokeLinecap="round">
      {nodes.slice(1).map(([x,y],i)=>{
        const [px,py]=nodes[Math.floor(i/2)];
        const edge = "M"+px+" "+py+" C"+px+" "+(py+36)+" "+x+" "+(y-36)+" "+x+" "+y;
        return <g key={x}>
          <path d={edge} stroke="currentColor" opacity=".3"/>
          <path d={edge} stroke="currentColor" pathLength="100" className={styles.trace}
            style={{animationDelay:i<2?"0s":"1s"}}/>
        </g>;
      })}
    </g>
    {nodes.map(([x,y,value],i)=><g key={value} transform={"translate("+x+" "+y+")"}>
      <circle r="22" fill="currentColor" opacity=".1"/>
      <circle r="18" stroke="currentColor" strokeWidth="1.5" fill={i===0?"currentColor":"var(--card)"}/>
      <circle r="18" fill="currentColor" className={styles.pulse} style={{animationDelay:i===0?"0s":i<3?"1s":"2s"}}/>
      <text textAnchor="middle" y="5" fontSize="15" fontWeight="600" fill={i===0?"var(--card)":"var(--foreground)"}>{value}</text>
    </g>)}
  </svg>;
}

export function WindowPattern() {
  return <svg viewBox="0 0 300 170" className={styles.diagram} aria-hidden>
    {[3,1,4,2,7,5].map((n,i)=><g key={n} transform={"translate("+(15+i*46)+" 62)"}>
      <rect width="40" height="46" rx="9" fill="var(--card)" stroke="currentColor" strokeOpacity=".4"/>
      <text x="20" y="29" textAnchor="middle" fontSize="18" fontWeight="600" fill="var(--foreground)">{n}</text>
    </g>)}
    <g className={styles.window}>
      <rect x="10" y="56" width="142" height="58" rx="13" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="2"/>
      <path d="M35 45v-9q0-4 4-4h84q4 0 4 4v9M35 125v15m-5-10 5-5 5 5m87-5v15m-5-10 5-5 5 5"
        fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
      <circle cx="81" cy="32" r="5" fill="currentColor"/>
    </g>
  </svg>;
}

export function CompanyLogos() {
  return <div className={styles.logos} aria-hidden>
    {companies.map((name,i)=><div key={name} className={styles.tile}>
      <div style={{animationDelay:(i * -.8)+"s"}}>
        <Image src={"/companies/"+name.toLowerCase()+".svg"} alt="" width={92} height={50} unoptimized
          className="h-auto w-[78%] object-contain"/>
      </div>
    </div>)}
  </div>;
}
