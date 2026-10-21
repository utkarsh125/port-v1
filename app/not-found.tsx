import Link from 'next/link';
import s from '@/components/Site.module.css';
export default function NotFound(){return <main id="main" className={`${s.archive} ${s.notFound}`}><span>404</span><h1>Nothing here, yet.</h1><p>The page may have moved, or the link may be incorrect.</p><nav><Link href="/">Back home</Link> · <Link href="/blogs">Writing</Link> · <Link href="/projects">Projects</Link></nav></main>;}
