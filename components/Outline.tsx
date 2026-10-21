'use client';
import {useEffect,useRef,useState} from 'react';
import type {Heading} from '@/lib/types';
import s from './Outline.module.css';
export function Outline({headings}:{headings:Heading[]}) {
  const visible=headings.filter(h=>h.level>=2&&h.level<=4);
  const [active,setActive]=useState(visible[0]?.id);
  const details=useRef<HTMLDetailsElement>(null);

  useEffect(()=>{
    const nodes=visible.map(h=>document.getElementById(h.id)).filter((node):node is HTMLElement=>Boolean(node));
    if(!nodes.length)return;
    let frame=0;
    const update=()=>{
      const current=[...nodes].reverse().find(node=>node.getBoundingClientRect().top<=100);
      setActive(current?.id??nodes[0].id);
    };
    const schedule=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(update);
    };
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    window.addEventListener('hashchange',schedule);
    schedule();
    return()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      window.removeEventListener('hashchange',schedule);
    };
  },[headings]);

  if(!visible.length)return null;
  const list=(mobile:boolean)=><ul>{visible.map(h=><li key={h.id} className={h.level===3?s.sub:h.level===4?s.subSub:undefined}><a href={`#${h.id}`} aria-current={active===h.id?'location':undefined} onClick={()=>{setActive(h.id);if(mobile&&details.current)details.current.open=false;}}>{h.title}</a></li>)}</ul>;
  return <nav aria-label="Article contents" className={s.outline}><div className={s.desktop}><p className={s.label}>Contents</p>{list(false)}</div><details ref={details} className={s.mobile}><summary>Contents</summary>{list(true)}</details></nav>;
}
