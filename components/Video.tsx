'use client';
import {useEffect,useRef,useState} from 'react';
import {clampSeek,formatTime,previewAllowed} from '@/lib/media';
import {LoadedImage} from './LoadedImage';
import s from './Media.module.css';
export type VideoProps={src:string;webm?:string;poster?:string;title:string;width?:number;height?:number;caption?:string;mode?:'preview'|'standard';tracks?:{src:string;label:string;language:string}[]};
function Glyph({name}:{name:'play'|'pause'|'volume'|'muted'|'full'|'cc'}) { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{name==='play'?<path fill="currentColor" strokeLinejoin="round" d="m8 5 11 7-11 7Z"/>:name==='pause'?<><path strokeWidth="4" d="M8 5v14M16 5v14"/></>:name==='full'?<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>:name==='cc'?<><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9H7v6h3m7-6h-3v6h3"/></>:<><path d="M3 9h4l5-4v14l-5-4H3Z"/>{name==='muted'?<path d="m16 9 5 6m0-6-5 6"/>:<path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>}</>}</svg>; }
export function Video({src,webm,poster,title,width=1920,height=1080,caption,mode='standard',tracks=[]}:VideoProps) {
  const video=useRef<HTMLVideoElement>(null),frame=useRef<HTMLDivElement>(null),manualPause=useRef(false),inView=useRef(false),allowAuto=useRef(false);
  const [enhanced,setEnhanced]=useState(false),[loaded,setLoaded]=useState(false),[playing,setPlaying]=useState(false),[hasPlayed,setHasPlayed]=useState(false),[duration,setDuration]=useState(0),[time,setTime]=useState(0),[muted,setMuted]=useState(mode==='preview'),[volume,setVolume]=useState(1),[error,setError]=useState(false),[captions,setCaptions]=useState(false),[touched,setTouched]=useState(false),[notice,setNotice]=useState('');
  useEffect(()=>{
    setEnhanced(true);
    const el=video.current!,box=frame.current!,motion=matchMedia('(prefers-reduced-motion: reduce)');
    const connection=(navigator as Navigator&{connection?:EventTarget&{saveData?:boolean}}).connection;
    function policy(){allowAuto.current=previewAllowed(motion.matches,!!connection?.saveData,manualPause.current); if(!allowAuto.current&&mode==='preview')el.pause();}
    policy(); motion.addEventListener('change',policy); connection?.addEventListener('change',policy);
    const loader=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setLoaded(true);loader.disconnect();}}, {rootMargin:'250px'});
    loader.observe(box);
    const visibility=new IntersectionObserver(([entry])=>{inView.current=entry.isIntersecting&&entry.intersectionRatio>=.4;if(!inView.current)el.pause();else if(mode==='preview'&&allowAuto.current&&!manualPause.current&&!document.hidden)void el.play().catch(()=>{});},{threshold:[0,.4]});
    visibility.observe(box);
    const onVisibility=()=>{if(document.hidden)el.pause();};
    document.addEventListener('visibilitychange',onVisibility);
    return()=>{loader.disconnect();visibility.disconnect();motion.removeEventListener('change',policy);connection?.removeEventListener('change',policy);document.removeEventListener('visibilitychange',onVisibility);};
  },[mode]);
  useEffect(()=>{if(loaded)video.current?.load();},[loaded]);
  function onCanPlay(){if(mode==='preview'&&inView.current&&allowAuto.current&&!manualPause.current&&!document.hidden)void video.current?.play().catch(()=>{});}
  async function toggle(){const el=video.current!;setLoaded(true);if(!el.paused){manualPause.current=true;el.pause();}else{manualPause.current=false;try{await el.play();setNotice('');}catch{setNotice('Playback could not start. Please try again.');}}}
  function seek(value:number){if(video.current)video.current.currentTime=clampSeek(value,duration);}
  function changeVolume(value:number){const el=video.current!;el.volume=value;el.muted=value===0;setVolume(value);setMuted(value===0);}
  function toggleMute(){const el=video.current!;el.muted=!el.muted;setMuted(el.muted);}
  function toggleCaptions(){const enabled=!captions;Array.from(video.current!.textTracks).forEach((track,i)=>track.mode=enabled&&i===0?'showing':'hidden');setCaptions(enabled);}
  async function fullscreen(){try{const el=video.current as HTMLVideoElement&{webkitEnterFullscreen?:()=>void};if(document.fullscreenElement)await document.exitFullscreen();else if(frame.current?.requestFullscreen)await frame.current.requestFullscreen();else if(el?.webkitEnterFullscreen)el.webkitEnterFullscreen();else setNotice('Fullscreen is unavailable in this browser.');}catch{setNotice('Fullscreen is unavailable in this browser.');}}
  return <figure className={caption?s.videoFigure:undefined}><div ref={frame} className={`${s.frame} ${!playing?s.paused:''} ${touched?s.touched:''}`} style={{aspectRatio:`${width}/${height}`}} onPointerDown={e=>{if(e.pointerType==='touch')setTouched(true);}}>
    <video ref={video} aria-label={title} poster={enhanced?undefined:poster} width={width} height={height} muted={muted} loop={mode==='preview'} playsInline preload={loaded?'metadata':'none'} controls={!enhanced} onCanPlay={onCanPlay} onPlay={()=>{setPlaying(true);setHasPlayed(true);}} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onTimeUpdate={()=>setTime(video.current?.currentTime||0)} onLoadedMetadata={()=>setDuration(video.current?.duration||0)} onDurationChange={()=>setDuration(video.current?.duration||0)} onError={()=>setError(true)}>
      {(!enhanced||loaded)&&<>{webm&&<source src={webm} type="video/webm"/>}<source src={src} type="video/mp4"/>{tracks.map(t=><track key={t.src} kind="captions" src={t.src} srcLang={t.language} label={t.label}/>)}</>}
      Your browser does not support video. <a href={src}>Open video</a>.
    </video>
    {enhanced&&poster&&!hasPlayed&&<LoadedImage src={poster} alt="" width={width} height={height} fill sizes="(max-width: 572px) calc(100vw - 32px), 540px" objectFit="cover" className={s.videoPoster}/>}
    {enhanced&&!error&&<>{!playing&&<button className={s.bigPlay} onClick={toggle} aria-label={`Play ${title}`}><Glyph name="play"/></button>}<div className={s.controls}><div className={s.controlRow}><button className={s.control} onClick={toggle} aria-label={playing?'Pause video':'Play video'}><Glyph name={playing?'pause':'play'}/></button><span className={s.time}>{formatTime(time)} / {formatTime(duration)}</span><span className={s.spacer}/>{mode==='standard'&&<><button className={s.control} onClick={toggleMute} aria-label={muted?'Unmute video':'Mute video'}><Glyph name={muted?'muted':'volume'}/></button><input className={s.volume} type="range" aria-label="Volume" min="0" max="1" step="0.05" value={muted?0:volume} onChange={e=>changeVolume(Number(e.target.value))}/>{tracks.length>0&&<button className={s.control} onClick={toggleCaptions} aria-label="Toggle captions" aria-pressed={captions}><Glyph name="cc"/></button>}<button className={s.control} onClick={fullscreen} aria-label="Toggle fullscreen"><Glyph name="full"/></button></>}</div><input className={s.progress} type="range" aria-label="Video progress" aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`} min="0" max={Number.isFinite(duration)?duration:0} step="0.1" value={time} disabled={!duration} onChange={e=>seek(Number(e.target.value))} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();seek(time+(e.key==='ArrowRight'?5:-5));}}}/></div></>}
    {error&&<div className={s.error}><p>This video couldn’t be loaded.</p><a href={src}>Open video directly ↗</a></div>}
    <span className="sr-only" role="status">{notice}</span>
  </div>{caption&&<figcaption className={s.caption}>{caption}</figcaption>}</figure>;
}
