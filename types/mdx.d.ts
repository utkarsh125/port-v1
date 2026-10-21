declare module '*.mdx' {
  import type {ComponentType} from 'react';
  export const metadata: import('../lib/types').ContentMeta;
  const MDXContent: ComponentType;
  export default MDXContent;
}
