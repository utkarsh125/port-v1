export function formatTime(seconds:number) { const value=Number.isFinite(seconds)?Math.max(0,Math.floor(seconds)):0; return `${Math.floor(value/60)}:${String(value%60).padStart(2,'0')}`; }
export function clampSeek(value:number,duration:number) { return Math.min(Math.max(0,value),Number.isFinite(duration)?Math.max(0,duration):0); }
export function previewAllowed(reducedMotion:boolean,saveData:boolean,manuallyPaused:boolean) { return !reducedMotion&&!saveData&&!manuallyPaused; }
export function providerUrl(provider:'youtube'|'vimeo',id:string) {
  if(provider==='youtube'&&!/^[\w-]{11}$/.test(id)) throw new Error('A YouTube video ID must contain 11 letters, numbers, underscores, or hyphens.');
  if(provider==='vimeo'&&!/^\d+$/.test(id)) throw new Error('A Vimeo video ID must contain digits only.');
  return provider==='youtube'?`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`:`https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`;
}
