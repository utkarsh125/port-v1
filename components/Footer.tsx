import {site} from '@/lib/site';
import s from './Site.module.css';
export function Footer() { return <footer className={`${s.section} ${s.footer}`}><h2 className={s.sectionTitle}>elsewhere</h2><p>Find me on <a href={site.twitter}>X/Twitter</a>, or reach me out via <a href={`mailto:${site.email}`}>{site.email}</a></p></footer>; }
