import {load} from 'cheerio';
import {readFile,readdir,stat} from 'node:fs/promises';
import {site} from '../lib/site';
const base=process.env.PREVIEW_URL||'http://localhost:3000';
const clean=(s:string)=>s.replace(/\s+/g,'').replaceAll('\u00a0','');
let totalLinks=0,totalAssets=0;
const errors:string[]=[];
for(const kind of ['blogs','projects'])for(const file of (await readdir(`content/${kind}`)).filter(f=>f.endsWith('.mdx'))){
  const mdx=await readFile(`content/${kind}/${file}`,'utf8');
  const meta=JSON.parse(mdx.match(/export const metadata = (\{[\s\S]*?\});/)![1]);
  if(meta.draft)continue;
  const path=`/${kind}/${meta.slug}`;
  const response=await fetch(base+path);
  if(response.status!==200){errors.push(`${path}: HTTP ${response.status}`);continue;}
  const $=load(await response.text());
  const prose=$('[class*="prose"]').first();
  if($('h1').text()!==meta.title)errors.push(`${path}: title changed`);
  if($('link[rel="canonical"]').attr('href')!==`${site.url}${path}`)errors.push(`${path}: wrong canonical`);
  const ids=new Set($('[id]').map((i,e)=>$(e).attr('id')).get());
  for(const match of mdx.matchAll(/<h[234] id="([^"]+)"/g))if(!ids.has(match[1]))errors.push(`${path}: missing heading #${match[1]}`);
  for(const match of mdx.matchAll(/(?:src|poster)="(\/[^"#]+)"/g)){try{await stat('public'+decodeURIComponent(match[1]));totalAssets++;}catch{errors.push(`${path}: missing asset ${match[1]}`);}}
  for(const a of $('a[href^="#"]').toArray()){const id=$(a).attr('href')!.slice(1);if(!ids.has(id))errors.push(`${path}: broken fragment ${id}`);}
  try {
    const original=load(await readFile(`.cache/source/${kind}--${meta.slug}.html`,'utf8'));
    if(kind==='blogs'){
      const old=original('.article-prose').first();old.find('figure,dialog').remove();
      const body=prose.clone();body.find('figure,dialog').remove();
      const a=clean(old.text()),b=clean(body.text());
      if(a!==b){let at=0;while(a[at]===b[at]&&at<Math.min(a.length,b.length))at++;errors.push(`${path}: text mismatch at ${at}; source=${a.slice(at,at+90)}; migrated=${b.slice(at,at+90)}`);}
      const oldLinks=old.find('a').map((i,e)=>original(e).attr('href')).get().filter(Boolean);
      const links=new Set(prose.find('a').map((i,e)=>$(e).attr('href')).get());
      for(const href of oldLinks){const local=href.replace(/^https:\/\/(?:www\.)?utkarshpandey\.in(?=\/|$)/,'');if(!links.has(href)&&!links.has(local))errors.push(`${path}: missing link ${href}`);totalLinks++;}
    } else {
      const originalText=original('h1').parent().children('div').filter((i,e)=>original(e).children('span').length>10).first().children('span').map((i,e)=>original(e).text()).get().join(' ');
      if(!clean(prose.text()).includes(clean(originalText)))errors.push(`${path}: project text changed`);
    }
  }catch(e){if((e as NodeJS.ErrnoException).code!=='ENOENT')throw e;}
  console.log('Checked',path);
}
for(const path of ['/','/blogs','/projects','/sitemap.xml','/feed.xml','/robots.txt','/og-image.png']){const r=await fetch(base+path);if(!r.ok)errors.push(`${path}: HTTP ${r.status}`);}
if((await fetch(base+'/this-page-does-not-exist')).status!==404)errors.push('Unknown route must return 404');
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`All 10 content pages passed. ${totalLinks} original links and ${totalAssets} asset references verified.`);
