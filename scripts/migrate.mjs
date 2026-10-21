import { load } from 'cheerio';
import TurndownService from 'turndown';
import sharp from 'sharp';
import { mkdir, readFile, readdir, writeFile, stat } from 'node:fs/promises';
import { dirname } from 'node:path';

const origin = 'https://www.utkarshpandey.in';
const assets = new Map();
async function asset(src) {
  if (!src) return null;
  const url = new URL(src, origin);
  if (url.origin !== origin) return { src: url.href };
  if (assets.has(url.pathname)) return assets.get(url.pathname);
  const pending = (async () => {
    const path = 'public' + decodeURIComponent(url.pathname);
    await mkdir(dirname(path), { recursive: true });
    try { await stat(path); } catch {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`Asset ${url}: ${r.status}`);
      await writeFile(path, Buffer.from(await r.arrayBuffer()));
    }
    if (/\.(png|jpe?g|webp)$/i.test(path)) {
      const info = await sharp(path).metadata();
      const optimized = path.replace(/\.[^.]+$/, '.webp');
      await sharp(path).resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 86 }).toFile(optimized);
      return { src: url.pathname.replace(/\.[^.]+$/, '.webp'), width: info.width, height: info.height };
    }
    return { src: url.pathname };
  })();
  assets.set(url.pathname, pending);
  return pending;
}
const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
const escape = td.escape.bind(td);
td.escape = s => escape(s).replaceAll('{', '&#123;').replaceAll('}', '&#125;').replaceAll('<', '&lt;');
td.addRule('mark', { filter: 'mark', replacement: c => c });
const report = [];
for (const file of (await readdir('.cache/source')).filter(x=>x.includes('--'))) {
  const [kind, name] = file.replace('.html','').split('--');
  const $ = load(await readFile('.cache/source/'+file,'utf8'));
  let metadata, body;
  if (kind === 'blogs') {
    const prose = $('.article-prose').first();
    const originalText = prose.clone(); originalText.find('dialog,button').each((i,e)=> { if(e.tagName==='dialog') originalText.find('dialog').remove(); });
    const originalHeadings = prose.find('h2,h3,h4').map((i,e)=>({id:$(e).attr('id'),title:$(e).text(),level:Number(e.tagName[1])})).get();
    const originals = [];
    const tokens = [];
    function token(html) { const key = `MIGRATIONTOKEN${tokens.length}END`; tokens.push([key,html]); return `<p>${key}</p>`; }
    for (const figure of prose.find('figure').toArray()) {
      const img = $(figure).find('img').first();
      const media = await asset(img.attr('src'));
      if (!media) continue;
      originals.push(media);
      const caption = $(figure).find('figcaption').text();
      $(figure).replaceWith(token(`<Figure src=${JSON.stringify(media.src)} alt=${JSON.stringify(img.attr('alt')||'')} width={${media.width||1600}} height={${media.height||900}}${caption ? ` caption=${JSON.stringify(caption)}`:''} />`));
    }
    prose.find('h2,h3,h4').each((i,e)=>$(e).replaceWith(token(`<${e.tagName} id=${JSON.stringify($(e).attr('id'))}>${$(e).text().replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('{','&#123;')}</${e.tagName}>`)));
    prose.find('a').each((i,e)=> { const href=$(e).attr('href'); if(href?.startsWith(origin)) $(e).attr('href',href.slice(origin.length)||'/'); });
    prose.find('dialog,script,style').remove();
    body = td.turndown(prose.html()||'');
    for (const [key,html] of tokens) body = body.replaceAll(key, html);
    metadata = { title:$('article h1').text(), slug:name, description:$('article header > p').text(), date:$('time').attr('datetime')?.slice(0,10), draft:false, cover:originals[0]?.src, readingTime:Number($('article header span').filter((i,e)=>/^\d+\s*min read$/.test($(e).text())).first().text().match(/\d+/)?.[0]) || 1 };
    report.push({kind,slug:name,headings:originalHeadings,links:prose.find('a').map((i,e)=>$(e).attr('href')).get(),images:originals.length,sourceWords:originalText.text().split(/\s+/).length});
  } else {
    const words = e => $(e).children('span').map((i,s)=>$(s).text()).get().join(' ').trim();
    const root = $('h1').parent();
    const title = words($('h1'));
    const description = words(root.children('h2').first());
    const textNode = root.children('div').filter((i,e)=>$(e).children('span').length>10).first();
    const text = words(textNode);
    const tech = root.children('div').filter((i,e)=>$(e).attr('class') === 'mb-16 sm:mb-20').find('span').map((i,e)=>$(e).text()).get().filter(Boolean);
    const video = await asset($('video').attr('src'));
    const links = root.find('a[href^="http"]').map((i,e)=>$(e).attr('href')).get();
    metadata = {title,slug:name,description,draft:false,kind:name==='shellmancer'?'cli':'web',source:links.find(x=>x.includes('github.com')),live:links.find(x=>!x.includes('github.com')),featuredOrder: ['omnidocs','orbitone','git-intel'].indexOf(name)+1 || undefined,video:video?.src,poster:`/media/${name}-poster.webp`,technologies:[...new Set(tech)]};
    body = `${video ? `<Video src=${JSON.stringify(video.src)} poster="/media/${name}-poster.webp" title=${JSON.stringify(title+' demonstration')} width={1920} height={1080} mode="standard" />\n\n`:''}<h2 id="about-the-project">About the project</h2>\n\n${text.replaceAll('{','&#123;').replaceAll('}','&#125;').replaceAll('<','&lt;')}\n\n<h2 id="built-with">Built with</h2>\n\n${metadata.technologies.join(' · ')}\n`;
    report.push({kind,slug:name,sourceWords:text.split(/\s+/).length,video:video?.src,links});
  }
  await mkdir('content/'+kind,{recursive:true});
  await writeFile(`content/${kind}/${name}.mdx`, `export const metadata = ${JSON.stringify(metadata,null,2)};\n\n${body}\n`);
  console.log('Migrated',kind,name);
}
await mkdir('public/media',{recursive:true});
await writeFile('content/migration-report.json',JSON.stringify(report,null,2));
console.log('Assets copied:',assets.size);
