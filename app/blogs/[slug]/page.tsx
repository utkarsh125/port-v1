import {notFound} from 'next/navigation';
import {blogs} from '@/lib/content';
import {Article} from '@/components/Article';
import {contentMetadata} from '@/lib/metadata';
export const dynamicParams=false;
export function generateStaticParams(){return blogs.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const entry=blogs.find(p=>p.slug===slug);if(!entry)notFound();return contentMetadata(entry,'blogs');}
export default async function Post({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;const index=blogs.findIndex(p=>p.slug===slug);if(index===-1)notFound();return <Article entry={blogs[index]} previous={blogs[(index-1+blogs.length)%blogs.length]} next={blogs[(index+1)%blogs.length]} kind="blogs"/>;}
