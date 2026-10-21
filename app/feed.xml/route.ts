import {blogs} from '@/lib/content';
import {site} from '@/lib/site';
export const dynamic='force-static';
const escape=(value:string)=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function GET(){return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${site.name} — Writing</title><link>${site.url}</link><description>${escape(site.description)}</description><language>en</language>${blogs.map(p=>`<item><title>${escape(p.title)}</title><description>${escape(p.description)}</description><link>${site.url}/blogs/${p.slug}</link><guid>${site.url}/blogs/${p.slug}</guid><pubDate>${new Date(p.date!).toUTCString()}</pubDate></item>`).join('')}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});}
