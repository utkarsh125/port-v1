export function providerUrl(provider:'youtube'|'vimeo',id:string) {
  if(provider==='youtube'&&!/^[\w-]{11}$/.test(id)) throw new Error('A YouTube video ID must contain 11 letters, numbers, underscores, or hyphens.');
  if(provider==='vimeo'&&!/^\d+$/.test(id)) throw new Error('A Vimeo video ID must contain digits only.');
  return provider==='youtube'?`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`:`https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`;
}
