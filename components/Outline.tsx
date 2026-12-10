'use client';

import {useEffect, useId, useRef, useState} from 'react';
import type {CSSProperties, KeyboardEvent} from 'react';
import type {Heading} from '@/lib/types';
import s from './Outline.module.css';

export function Outline({headings}: {headings: Heading[]}) {
  const visible = headings.filter(heading => heading.level >= 2 && heading.level <= 4);
  const [active, setActive] = useState(visible[0]?.id);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const refractionId = `outline-refraction-${panelId}`;
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const nodes = visible.map(heading => document.getElementById(heading.id)).filter((node): node is HTMLElement => Boolean(node));
    let frame = 0;
    const update = () => {
      const current = [...nodes].reverse().find(node => node.getBoundingClientRect().top <= 120);
      if (nodes.length) setActive(current?.id ?? nodes[0].id);
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(distance > 0 ? Math.min(100, Math.max(0, window.scrollY / distance * 100)) : 100);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [headings]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLElement>(`a[aria-current="location"]`)?.focus();
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener('keydown', onEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onEscape);
    };
  }, [open]);

  if (!visible.length) return null;
  const currentTitle = visible.find(heading => heading.id === active)?.title ?? visible[0].title;
  const close = () => { setOpen(false); trigger.current?.focus(); };
  const keepFocusInside = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const focusable = panel.current?.querySelectorAll<HTMLElement>('a, button');
    if (!focusable?.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };

  return <nav aria-label="Table of contents" className={s.outline}>
    <svg className={s.filterDefinitions} width="0" height="0" aria-hidden="true">
      <defs>
        <filter id={refractionId} x="0%" y="0%" width="100%" height="100%" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
          <feImage href={open ? '/outline-refraction-panel.png' : '/outline-refraction-pill.png'} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="edgeOffsets"/>
          <feDisplacementMap in="SourceGraphic" in2="edgeOffsets" scale={open ? .065 : .2} xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </defs>
    </svg>
    {open && <button type="button" className={s.backdrop} aria-label="Close table of contents" tabIndex={-1} onClick={close}/>}
    <div ref={panel} style={{'--capsule-refraction': `url("#${refractionId}")`} as CSSProperties} className={`${s.capsule} ${open ? s.expanded : ''}`} role={open ? 'dialog' : undefined} aria-modal={open ? 'true' : undefined} aria-label={open ? 'Table of contents' : undefined} onKeyDown={keepFocusInside}>
      <div id={panelId} className={s.contents} hidden={!open}>
        <p className={s.label}>Table of contents</p>
        <ul>{visible.map(heading => <li key={heading.id} className={heading.level === 3 ? s.sub : heading.level === 4 ? s.subSub : undefined}>
          <a href={`#${heading.id}`} aria-current={active === heading.id ? 'location' : undefined} onClick={() => { setActive(heading.id); setOpen(false); requestAnimationFrame(() => { const target = document.getElementById(heading.id); if (target) { target.tabIndex = -1; target.focus({preventScroll: true}); } }); }}>
            <span>{heading.title}</span>{active === heading.id && <span className={s.activeDot} aria-hidden="true"/>}
          </a>
        </li>)}</ul>
      </div>
      <button ref={trigger} type="button" className={s.trigger} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(value => !value)}>
        <span className={s.dot} aria-hidden="true"/><span className={s.current}>{currentTitle}</span>
        <span className={s.progress} style={{background: `conic-gradient(var(--capsule-accent) ${progress}%, var(--capsule-track) ${progress}%)`}} aria-hidden="true"/>
      </button>
    </div>
  </nav>;
}
