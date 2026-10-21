'use client';

import {useEffect} from 'react';

const targets='a,button,summary,[role="button"]';

export function InteractionFeedback() {
  useEffect(()=>{
    let audio:AudioContext|undefined;
    let lastTouch=0;

    const onPointerDown=(event:PointerEvent)=>{
      if(event.pointerType==='touch')lastTouch=Date.now();
    };

    const onClick=(event:MouseEvent)=>{
      if(!event.isTrusted || !(event.target instanceof Element))return;
      const control=event.target.closest<HTMLElement>(targets);
      if(!control || control.matches(':disabled,[aria-disabled="true"]'))return;

      try {
        audio ??= new AudioContext();
        if(audio.state==='suspended')void audio.resume();
        const now=audio.currentTime;
        const tone=audio.createOscillator();
        const volume=audio.createGain();
        tone.type='sine';
        tone.frequency.setValueAtTime(920,now);
        tone.frequency.exponentialRampToValueAtTime(520,now+0.035);
        volume.gain.setValueAtTime(0.0001,now);
        volume.gain.exponentialRampToValueAtTime(0.008,now+0.003);
        volume.gain.exponentialRampToValueAtTime(0.0001,now+0.04);
        tone.connect(volume).connect(audio.destination);
        tone.start(now);
        tone.stop(now+0.045);
        tone.onended=()=>{tone.disconnect();volume.disconnect();};
      } catch {
        // Audio is optional when the browser does not expose Web Audio.
      }

      if(Date.now()-lastTouch<700 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        try { navigator.vibrate?.(8); } catch { /* Unsupported devices simply omit haptics. */ }
      }
    };

    document.addEventListener('pointerdown',onPointerDown,true);
    document.addEventListener('click',onClick,true);
    return ()=>{
      document.removeEventListener('pointerdown',onPointerDown,true);
      document.removeEventListener('click',onClick,true);
      if(audio)void audio.close();
    };
  },[]);

  return null;
}
