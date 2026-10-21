'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import s from './LoadedImage.module.css';

type LoadedImageProps={
  src:string;
  alt:string;
  width:number;
  height:number;
  sizes?:string;
  objectFit?:'cover'|'contain';
  eager?:boolean;
  preload?:boolean;
  fill?:boolean;
  className?:string;
};

export function LoadedImage({src,alt,width,height,sizes,objectFit='contain',eager=false,preload=false,fill=false,className}:LoadedImageProps) {
  const image=useRef<HTMLImageElement>(null);
  const [loadedSrc,setLoadedSrc]=useState<string|null>(null);
  const [failedSrc,setFailedSrc]=useState<string|null>(null);
  const state=failedSrc===src?'error':loadedSrc===src?'loaded':'loading';

  const reveal=useCallback(async(node:HTMLImageElement)=>{
    if(!node.complete||node.naturalWidth===0)return;
    try { await node.decode(); } catch { if(node.naturalWidth===0)return; }
    setLoadedSrc(src);
  },[src]);

  useEffect(()=>{
    const node=image.current;
    if(node?.complete)void reveal(node);
  },[reveal,src]);

  return <span className={`${s.shell} ${className??''}`} style={fill?undefined:{aspectRatio:`${width}/${height}`}} data-image-state={state} aria-busy={state==='loading'}>
    {state==='loading'&&<span className={s.skeleton} aria-hidden="true"/>}
    {state==='error'&&<span className={s.error}>Image unavailable</span>}
    <Image
      ref={image}
      src={src}
      alt={alt}
      {...(fill?{fill:true}:{width,height})}
      sizes={sizes}
      fill={fill}
      loading={preload?undefined:eager?'eager':'lazy'}
      preload={preload}
      fetchPriority={preload?undefined:eager?'high':'auto'}
      decoding="async"
      className={s.image}
      style={{objectFit}}
      onLoad={event=>void reveal(event.currentTarget)}
      onError={()=>setFailedSrc(src)}
    />
  </span>;
}
