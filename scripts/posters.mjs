import {execFileSync} from 'node:child_process';
import {readFile,readdir,writeFile} from 'node:fs/promises';
for(const file of await readdir('content/projects')) {
  const path='content/projects/'+file;
  let content=await readFile(path,'utf8');
  const meta=JSON.parse(content.match(/export const metadata = (\{[\s\S]*?\});/)[1]);
  if(!meta.video)continue;
  const probe=JSON.parse(execFileSync('ffprobe',['-v','quiet','-print_format','json','-show_streams','public'+meta.video],{encoding:'utf8',windowsHide:true}));
  const stream=probe.streams.find(s=>s.codec_type==='video');
  execFileSync('ffmpeg',['-y','-ss','2','-i','public'+meta.video,'-frames:v','1','-vf','scale=1280:-1','-quality','85','public'+meta.poster],{stdio:'ignore',windowsHide:true});
  content=content.replace('width={1920} height={1080}',`width={${stream.width}} height={${stream.height}}`);
  await writeFile(path,content);
  console.log(meta.slug,`${stream.width}x${stream.height}`,`${Number(stream.duration).toFixed(1)}s`);
}
