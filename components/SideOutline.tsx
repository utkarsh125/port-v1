'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import type {Heading} from '@/lib/types';
import {Arrow} from './Icon';
import s from './SideOutline.module.css';

export function SideOutline({title,headings,blog=false}:{title:string;headings:Heading[];blog?:boolean}) {
  const visible=headings.filter(({level})=>level>=2&&level<=4);
  const [active,setActive]=useState('article-start');

  useEffect(()=>{
    const nodes=visible.map(({id})=>document.getElementById(id)).filter((node):node is HTMLElement=>Boolean(node));
    let frame=0;
    const update=()=>{
      const current=[...nodes].reverse().find(node=>node.getBoundingClientRect().top<=130);
      setActive(current?.id??'article-start');
    };
    const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update);};
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    window.addEventListener('hashchange',schedule);
    schedule();
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('hashchange',schedule);};
  },[headings]);

  return <aside className={`${s.sidebar} ${blog?s.blogSidebar:''}`}>
    <Link href="/" className={s.return}><Arrow direction="left"/> Return</Link>
    <nav aria-label="Page sections">
      <ul className={s.list}>
        <li><a href="#article-start" aria-current={active==='article-start'?'location':undefined} onClick={()=>setActive('article-start')}>{title}</a></li>
        {visible.map(({id,title:headingTitle,level})=><li key={id} className={level===3?s.sub:level===4?s.subSub:undefined}>
          <a href={`#${id}`} aria-current={active===id?'location':undefined} onClick={()=>setActive(id)}>{headingTitle}</a>
        </li>)}
      </ul>
    </nav>
  </aside>;
}
