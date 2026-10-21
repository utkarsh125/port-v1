import Link from 'next/link';
import {blogs} from '@/lib/content';
import {WritingList} from '@/components/ContentList';
import {Footer} from '@/components/Footer';
import {Arrow} from '@/components/Icon';
import s from '@/components/Site.module.css';
export const metadata={title:'Writing',description:'Notes on AI systems, security, and building useful things for the web.',alternates:{canonical:'/blogs'}};
export default function Writing(){const years=[...new Set(blogs.map(p=>p.date!.slice(0,4)))];return <main id="main" className={`${s.archive} ${s.blogArchive}`}><Link className={s.back} href="/"><Arrow direction="left"/>Home</Link><header className={s.archiveHeader}><h1>Writing</h1><p>Notes on software, AI systems, and security.</p></header>{years.map(year=><section key={year}><h2 className={s.archiveYear}>{year}</h2><WritingList entries={blogs.filter(p=>p.date!.startsWith(year))}/></section>)}<Footer/></main>;}
