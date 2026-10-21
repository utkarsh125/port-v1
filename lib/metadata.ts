import type {Metadata} from 'next';
import type {ContentEntry} from './types';
export const socialImage={url:'/og-image.png',width:1200,height:630,alt:'Utkarsh Pandey logo on a dark background'};
export function contentMetadata(entry:ContentEntry,kind:'blogs'|'projects'):Metadata {const path=`/${kind}/${entry.slug}`;return {title:entry.title,description:entry.description,alternates:{canonical:path},openGraph:{title:entry.title,description:entry.description,url:path,type:kind==='blogs'?'article':'website',...(kind==='blogs'?{publishedTime:entry.date}:{}),images:[socialImage]},twitter:{card:'summary_large_image',title:entry.title,description:entry.description,images:[socialImage.url]}};}
