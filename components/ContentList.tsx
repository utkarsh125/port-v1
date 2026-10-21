import Link from 'next/link';
import type {ContentEntry} from '@/lib/types';
import {formatDate} from '@/lib/site';
import {LoadedImage} from './LoadedImage';
import s from './Site.module.css';
export function WritingList({entries,compactDates=false}:{entries:ContentEntry[];compactDates?:boolean}) { return <ul className={s.list}>{entries.map(p=><li key={p.slug}><Link className={s.writingRow} href={`/blogs/${p.slug}`}><span>{p.title}</span><time dateTime={p.date}>{compactDates?new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'2-digit',timeZone:'UTC'}).format(new Date(p.date!)):formatDate(p.date!,true)}</time></Link></li>)}</ul>; }
export function ProjectList({entries}:{entries:ContentEntry[]}) { return <ul className={s.list}>{entries.map(p=><li key={p.slug}><Link className={s.projectRow} href={`/projects/${p.slug}`}><div><strong>{p.title}</strong><p>{p.description}</p></div><span aria-hidden="true">↗</span></Link></li>)}</ul>; }
export function ExperimentList({entries}:{entries:ContentEntry[]}) { return <ul className={`${s.list} ${s.experimentList}`}>{entries.map(p=><li key={p.slug} className={s.experimentItem}><Link className={s.experimentRow} href={`/projects/${p.slug}`}><span>{p.title}</span><span className={s.experimentView}>view</span>{p.poster&&<span className={s.experimentPreview} aria-hidden="true"><LoadedImage src={p.poster} alt="" width={640} height={360} fill sizes="216px" objectFit="cover" className={s.experimentImage}/></span>}</Link></li>)}</ul>; }
