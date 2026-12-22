export function Ring({segments,label}:{segments:{label:string;value:number;color:string}[];label:string}){
  const total=segments.reduce((sum,s)=>sum+s.value,0);
  return <div className="relative grid w-40 place-items-center">
    <svg viewBox="0 0 112 112" className="-rotate-90" aria-hidden>
      <circle cx="56" cy="56" r="48" fill="none" stroke="var(--muted)" strokeWidth="10"/>
      {total>0 && segments.map(({label,value,color},i)=>{
        const offset=segments.slice(0,i).reduce((sum,s)=>sum+s.value,0)*100/total;
        const pct=value/total*100;
        return <circle key={label} cx="56" cy="56" r="48" pathLength="100" fill="none" strokeWidth="10"
          stroke={color} strokeDasharray={`${pct-Math.min(.75,pct/10)} 100`} strokeDashoffset={-offset}><title>{label} · {value}</title></circle>;
      })}
    </svg>
    <div className="absolute text-center text-xs text-muted-foreground">
      <b className="block text-3xl font-bold text-foreground">{segments.length?total:"—"}</b>{label}
    </div>
  </div>;
}
