import Link from 'next/link';
import {projects} from '@/lib/content';
import {ProjectList} from '@/components/ContentList';
import {Footer} from '@/components/Footer';
import {Arrow} from '@/components/Icon';
import s from '@/components/Site.module.css';
export const metadata={title:'Projects',description:'Things I have built: collaborative tools, web experiences, and experiments with AI.',alternates:{canonical:'/projects'}};
export default function Projects(){return <main id="main" className={s.archive}><Link className={s.back} href="/"><Arrow direction="left"/>Home</Link><header className={s.archiveHeader}><h1>Projects</h1><p>Things I’ve built and shipped.</p></header><ProjectList entries={projects}/><Footer/></main>;}
