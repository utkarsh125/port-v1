export function Arrow({direction='right',size=14}:{direction?:'right'|'left'|'up';size?:number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" style={{transform:direction==='left'?'rotate(180deg)':direction==='up'?'rotate(-45deg)':undefined}}><path d="M4 12h15m-6-6 6 6-6 6"/></svg>;
}
