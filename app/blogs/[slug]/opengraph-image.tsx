import {ImageResponse} from 'next/og';
import {notFound} from 'next/navigation';
import {blogMetadata} from '@/lib/blog-metadata';

export const alt='Article title and description by Utkarsh Pandey';
export const size={width:1200,height:630};
export const contentType='image/png';

export function generateStaticParams(){return blogMetadata.map(({slug})=>({slug}));}

export default async function Image({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const post=blogMetadata.find((entry)=>entry.slug===slug);
  if(!post) notFound();

  return new ImageResponse(
    <div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',padding:'64px 72px',backgroundColor:'#66BB6A',color:'#080d09',fontFamily:'Arial, sans-serif'}}>
      <div style={{display:'flex',fontSize:26,fontWeight:600,letterSpacing:-0.4}}>UTKARSH PANDEY <span style={{marginLeft:16,opacity:0.55}}> / WRITING</span></div>
      <div style={{display:'flex',flexDirection:'column',gap:28}}>
        <div style={{display:'flex',fontSize:post.title.length>48?56:64,fontWeight:700,lineHeight:1.08,letterSpacing:-2.2,maxWidth:1040}}>{post.title}</div>
        <div style={{display:'flex',fontSize:post.description.length>190?27:30,lineHeight:1.3,maxWidth:1020,opacity:0.78}}>{post.description}</div>
      </div>
      <div style={{display:'flex',fontSize:24,opacity:0.65}}>v1.utkarshpandey.in</div>
    </div>,
    size,
  );
}
