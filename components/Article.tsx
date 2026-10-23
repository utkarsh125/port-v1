import Link from 'next/link';
import Image from 'next/image';
import type {ContentEntry} from '@/lib/types';
import {formatDate} from '@/lib/site';
import {Outline} from './Outline';
import {SideOutline} from './SideOutline';
import {Arrow} from './Icon';
import s from './Site.module.css';
export function Article({entry,previous,next,kind}:{entry:ContentEntry;previous?:ContentEntry;next?:ContentEntry;kind:'blogs'|'projects'}) {
  const {Content}=entry;const isBlog=kind==='blogs';
  return <main id="main" className={`${s.articleShell} ${s.detailShell} ${isBlog?s.blogShell:s.projectShell}`}>{isBlog&&<SideOutline title={entry.title} headings={entry.headings} blog/>}<article className={`${s.article} ${isBlog?s.blogArticle:''}`}><Link className={s.back} href="/"><Arrow direction="left"/> Return</Link><header id="article-start" className={s.articleHeader}><h1>{entry.title}</h1>{isBlog?<div className={s.articleMeta}><time dateTime={entry.date}>{formatDate(entry.date!)}</time></div>:<><p className={s.description}>{entry.description}</p><div className={s.projectLinks}>{entry.live&&<a href={entry.live}>Visit live site ↗</a>}{entry.source&&<a href={entry.source}>Source code ↗</a>}</div></>}</header>{isBlog&&<Outline headings={entry.headings}/>}<div className={s.prose} data-reveal-content><Content/></div><footer className={s.articleEnd}><Link href="/" className={s.endLogo} aria-label="Home"><Image src="/wolf-logo-white.svg" alt="" width={40} height={30} unoptimized/></Link><nav className={s.endLinks} aria-label={isBlog?'Article navigation':'Project navigation'}>{previous&&<Link href={`/${kind}/${previous.slug}`} aria-label={`Previous ${isBlog?'article':'project'}: ${previous.title}`} title={previous.title}><Arrow direction="left"/></Link>}{next&&<Link href={`/${kind}/${next.slug}`} aria-label={`Next ${isBlog?'article':'project'}: ${next.title}`} title={next.title}><Arrow/></Link>}</nav></footer></article></main>;
}
