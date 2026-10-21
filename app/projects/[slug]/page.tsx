import {notFound} from 'next/navigation';
import {projects} from '@/lib/content';
import {Article} from '@/components/Article';
import {contentMetadata} from '@/lib/metadata';
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const entry=projects.find(p=>p.slug===slug);if(!entry)notFound();return contentMetadata(entry,'projects');}
export default async function Project({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;const index=projects.findIndex(p=>p.slug===slug);if(index===-1)notFound();return <Article entry={projects[index]} previous={projects[(index-1+projects.length)%projects.length]} next={projects[(index+1)%projects.length]} kind="projects"/>;}
