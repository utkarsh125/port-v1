'use client';
import {useRef,useState} from 'react';
import {LoadedImage} from './LoadedImage';
import s from './Media.module.css';
export function Figure({src,alt,width=1600,height=900,caption,wide=true,eager=false}:{src:string;alt:string;width?:number;height?:number;caption?:string;wide?:boolean;eager?:boolean}) {
  const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),[modalOpen,setModalOpen]=useState(false);
  return <figure className={`${s.figure} ${wide?s.wide:''}`}><button ref={trigger} className={s.imageButton} aria-label={`Enlarge image: ${alt}`} onClick={()=>{dialog.current?.showModal();setModalOpen(true);}}><LoadedImage src={src} alt={alt} width={width} height={height} sizes="(max-width: 740px) calc(100vw - 40px), (min-width: 1400px) 900px, 680px" eager={eager}/></button><figcaption className={s.caption}>{caption??alt}</figcaption><dialog ref={dialog} className={s.dialog} aria-label={`Image preview: ${alt}`} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}} onClose={()=>{setModalOpen(false);trigger.current?.focus();}}><button className={s.close} autoFocus onClick={()=>dialog.current?.close()} aria-label="Close image preview">Close ×</button><LoadedImage src={src} alt={alt} width={width} height={height} sizes="(max-width: 740px) 100vw, 1100px" eager={modalOpen} className={s.dialogImage}/></dialog></figure>;
}
