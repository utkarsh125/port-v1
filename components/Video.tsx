'use client';

import {useEffect,useRef,useState} from 'react';
import type {SimplePlayer} from '@grizzshutsdown/simpleplayer';
import s from './Media.module.css';

export type VideoProps={
  src:string;
  webm?:string;
  poster?:string;
  title:string;
  width?:number;
  height?:number;
  caption?:string;
  mode?:'preview'|'standard';
  hasVoice?:boolean;
  tracks?:{src:string;label:string;language:string}[];
};

type SaveDataConnection=EventTarget&{saveData?:boolean};
const emptyTracks:NonNullable<VideoProps['tracks']>=[];

export function Video({src,webm,poster,title,width=1920,height=1080,caption,hasVoice=false,tracks=emptyTracks}:VideoProps) {
  const player=useRef<SimplePlayer>(null);
  const [failed,setFailed]=useState(false);

  useEffect(()=>{
    const element=player.current;
    if(!element)return;
    let disposed=false;
    let media:HTMLVideoElement|null=null;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const connection=(navigator as Navigator&{connection?:SaveDataConnection}).connection;
    const updateAutoplay=()=>{element.autoplayEnabled=!hasVoice&&!motion.matches&&!connection?.saveData;};
    const onError=()=>setFailed(true);
    const onPlaying=()=>setFailed(false);
    const attachedTracks:HTMLTrackElement[]=[];

    void import('@grizzshutsdown/simpleplayer').then(()=>{
      if(disposed)return;
      updateAutoplay();
      media=element.shadowRoot?.querySelector('video')??null;
      if(!media)return;
      media.setAttribute('aria-label',title);
      element.shadowRoot?.querySelector('[data-sp-player]')?.setAttribute('aria-label',title+' video player');
      if(poster)media.poster=poster;
      if(webm&&media.canPlayType('video/webm'))element.src=webm;
      tracks.forEach((item,index)=>{
        const track=document.createElement('track');
        track.kind='captions';
        track.src=item.src;
        track.srclang=item.language;
        track.label=item.label;
        track.default=index===0;
        media?.append(track);
        attachedTracks.push(track);
      });
      media.addEventListener('error',onError);
      media.addEventListener('playing',onPlaying);
    }).catch(onError);

    motion.addEventListener('change',updateAutoplay);
    connection?.addEventListener('change',updateAutoplay);
    return ()=>{
      disposed=true;
      motion.removeEventListener('change',updateAutoplay);
      connection?.removeEventListener('change',updateAutoplay);
      media?.removeEventListener('error',onError);
      media?.removeEventListener('playing',onPlaying);
      attachedTracks.forEach(track=>track.remove());
    };
  },[src,webm,poster,title,hasVoice,tracks]);

  return <figure className={s.videoFigure}>
    <div className={s.simpleFrame}>
      <simple-player
        ref={player}
        src={src}
        aspect-ratio={`${width} / ${height}`}
        aria-label={title+' video player'}
        controls={hasVoice}
        disable-autoplay
        className={s.simplePlayer}
        style={poster?{backgroundImage:`url("${poster}")`}:undefined}
      />
      {failed&&<div className={s.simpleError} role="alert"><span>Video unavailable.</span><a href={src} target="_blank" rel="noopener noreferrer">Open video ↗</a></div>}
    </div>
    {caption&&<figcaption className={s.caption}>{caption}</figcaption>}
  </figure>;
}
