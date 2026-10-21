'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import type {StaticImageData} from 'next/image';
import s from './LoadedImage.module.css';

type LoadedImageProps={
  src:string|StaticImageData;
  alt:string;
  width:number;
  height:number;
  sizes?:string;
  objectFit?:'cover'|'contain';
  eager?:boolean;
  preload?:boolean;
  fill?:boolean;
  transparent?:boolean;
  className?:string;
};

export function LoadedImage({src,alt,width,height,sizes,objectFit='contain',eager=false,preload=false,fill=false,transparent=false,className}:LoadedImageProps) {
  const image=useRef<HTMLImageElement>(null);
  const srcKey=typeof src==='string'?src:src.src;
  const [loadedSrc,setLoadedSrc]=useState<string|null>(null);
  const [failedSrc,setFailedSrc]=useState<string|null>(null);
  const state=failedSrc===srcKey?'error':loadedSrc===srcKey?'loaded':'loading';

  const reveal=useCallback(async(node:HTMLImageElement)=>{
    if(!node.complete||node.naturalWidth===0)return;
    try { await node.decode(); } catch { if(node.naturalWidth===0)return; }
    setLoadedSrc(srcKey);
  },[srcKey]);

  useEffect(()=>{
    const node=image.current;
    if(node?.complete)void reveal(node);
  },[reveal,srcKey]);

  return <span className={`${s.shell} ${transparent?s.transparent:''} ${className??''}`} style={fill?undefined:{aspectRatio:`${width}/${height}`}} data-image-state={state} aria-busy={state==='loading'}>
    {state==='loading'&&!transparent&&<span className={s.skeleton} aria-hidden="true"/>}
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
      onError={()=>setFailedSrc(srcKey)}
    />
  </span>;
}
