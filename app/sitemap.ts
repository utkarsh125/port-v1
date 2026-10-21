import type {MetadataRoute} from 'next';
import {blogs,projects} from '@/lib/content';
import {site} from '@/lib/site';
export default function sitemap():MetadataRoute.Sitemap {return [{url:site.url},{url:site.url+'/blogs'},{url:site.url+'/projects'},...blogs.map(p=>({url:`${site.url}/blogs/${p.slug}`,lastModified:p.date})),...projects.map(p=>({url:`${site.url}/projects/${p.slug}`}))];}
