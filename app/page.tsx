import type {Metadata} from 'next';
import localFont from 'next/font/local';
import {blogs,projects} from '@/lib/content';
import {site} from '@/lib/site';
import {LoadedImage} from '@/components/LoadedImage';
import {HeroBanner} from '@/components/HeroBanner';
import {Footer} from '@/components/Footer';
import {WritingList,ExperimentList} from '@/components/ContentList';
import s from '@/components/Site.module.css';
const justcole=localFont({src:'../assets/fonts/justcole/JustCole.ttf.woff',variable:'--font-justcole',display:'swap',weight:'400'});
export const metadata:Metadata={alternates:{canonical:'/'}};
export default function Home() {
  return <main id="main" className={`${s.home} ${justcole.variable}`}>
    <header className={s.intro}><div className={s.mark}><LoadedImage src="/wolf-logo-white.svg" alt="Utkarsh Pandey" width={48} height={36} eager transparent/></div><h1>I’m Utkarsh, a full-stack developer working across software and security.</h1><p>I build useful web experiences and write about AI systems, engineering, and security.</p><p>You can read my <a href={site.resume}>résumé</a>, <a href={site.booking}>book a call</a>, or <a href={`mailto:${site.email}`}>message me</a>.</p></header>
    <section className={s.showcase} aria-label="Featured work"><HeroBanner/></section>
    <section className={s.section}>
      <h2 className={s.sectionTitle}>experience</h2>
      <dl className={s.experience}>
        <dt>Security Analyst, Flipkart<small>Transitioned from Information Security Trainee</small></dt>
        <dd>April – Present</dd>
        <dt>Software Development Trainee, Volkswagen GDS</dt>
        <dd>November – April</dd>
      </dl>
    </section>
    <section className={s.section}><h2 className={s.sectionTitle}>artifacts</h2><WritingList entries={blogs} compactDates/></section>
    <section className={s.section}><h2 className={s.sectionTitle}>experiments</h2><ExperimentList entries={projects}/></section>
    <Footer/>
  </main>;
}
