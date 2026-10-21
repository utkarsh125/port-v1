import type { ComponentType } from 'react';
export type Heading = { id: string; title: string; level: number };
export type ContentMeta = {
  title: string; slug: string; description: string; draft: boolean;
  date?: string; cover?: string; readingTime?: number;
  kind?: 'web' | 'cli'; live?: string; source?: string; featuredOrder?: number;
  video?: string; poster?: string; technologies?: string[];
};
export type ContentEntry = ContentMeta & { Content: ComponentType; headings: Heading[] };
