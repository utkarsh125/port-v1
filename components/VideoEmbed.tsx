'use client';
import {useState} from 'react';
import {LoadedImage} from './LoadedImage';
import {providerUrl} from '@/lib/media';
import s from './Media.module.css';
export function VideoEmbed({provider,id,poster,title,caption,width=1920,height=1080}:{provider:'youtube'|'vimeo';id:string;poster:string;title:string;caption?:string;width?:number;height?:number}) {
  const [active,setActive]=useState(false);
  const url=providerUrl(provider,id);
  return <figure className={s.videoFigure}><div className={s.frame} style={{aspectRatio:`${width}/${height}`}}>{active?<iframe className={s.embedFrame} src={url} title={title} loading="lazy" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<button className={s.embedButton} aria-label={`Play ${title} on ${provider==='youtube'?'YouTube':'Vimeo'}`} onClick={()=>setActive(true)}><LoadedImage src={poster} alt="" width={width} height={height} fill sizes="(max-width: 572px) calc(100vw - 32px), 540px" objectFit="cover" className={s.embedPoster}/><span className={s.bigPlay} aria-hidden="true">▶</span><span className={s.embedLabel}>Watch on {provider==='youtube'?'YouTube':'Vimeo'} ↗</span></button>}</div>{caption&&<figcaption className={s.caption}>{caption}</figcaption>}</figure>;
}
