import type {DetailedHTMLProps,HTMLAttributes} from 'react';
import type {SimplePlayer} from '@grizzshutsdown/simpleplayer';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'simple-player':DetailedHTMLProps<HTMLAttributes<SimplePlayer>,SimplePlayer>&{
        src?:string;
        'aspect-ratio'?:string;
        controls?:boolean;
        'disable-autoplay'?:boolean;
      };
    }
  }
}
