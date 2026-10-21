import { mkdir, writeFile } from 'node:fs/promises';
const paths = ['/', '/blogs', '/projects', ...['inference-scaling','rag-security-when-trust-collapses','rag-simplified','why-ai-agents-forget-you','navigating-blue-team-cybersecurity-as-a-developer'].map(s=>'/blogs/'+s), ...['omnidocs','orbitone','git-intel','shellmancer','automail'].map(s=>'/projects/'+s)];
await mkdir('.cache/source', { recursive: true });
await Promise.all(paths.map(async path => {
  const response = await fetch('https://www.utkarshpandey.in'+path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  await writeFile(`.cache/source/${path==='/'?'home':path.slice(1).replaceAll('/','--')}.html`, await response.text());
  console.log('Saved',path);
}));
