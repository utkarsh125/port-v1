import type {Metadata} from 'next';
import localFont from 'next/font/local';
import {site} from '@/lib/site';
import {socialImage} from '@/lib/metadata';
import {InteractionFeedback} from '@/components/InteractionFeedback';
import {ScrollReveal} from '@/components/ScrollReveal';
import './globals.css';
const sfPro=localFont({src:[
  {path:'../assets/fonts/sf-pro/SF-Pro.woff2',weight:'1 1000',style:'normal'},
  {path:'../assets/fonts/sf-pro/SF-Pro-Italic.woff2',weight:'1 1000',style:'italic'},
],variable:'--font-sf-pro',display:'block'});
const sfProText=localFont({src:[
  {path:'../assets/fonts/sf-pro/SF-Pro-Text-450.woff2',weight:'450',style:'normal'},
  {path:'../assets/fonts/sf-pro/SF-Pro-Text-600.woff2',weight:'600',style:'normal'},
],variable:'--font-sf-pro-text',display:'swap'});
const justcole=localFont({src:'../assets/fonts/justcole/JustCole.ttf.woff',variable:'--font-justcole',display:'swap',weight:'400'});
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:site.name,template:`%s — ${site.name}`},description:site.description,openGraph:{type:'website',siteName:site.name,title:site.name,description:site.description,images:[socialImage]},twitter:{card:'summary_large_image',title:site.name,description:site.description,images:[socialImage.url]},alternates:{types:{'application/rss+xml':'/feed.xml'}}};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en" data-scroll-behavior="smooth" className={`${sfPro.variable} ${sfProText.variable} ${justcole.variable}`}><body><a className="skip-link" href="#main">Skip to content</a>{children}<InteractionFeedback/><ScrollReveal/></body></html>; }
