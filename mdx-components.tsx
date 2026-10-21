import type {MDXComponents} from 'mdx/types';
import {Figure} from '@/components/Figure';
import {Video} from '@/components/Video';
import {VideoEmbed} from '@/components/VideoEmbed';
import {DemoEmbed} from '@/components/DemoEmbed';
import s from '@/components/Site.module.css';
export function useMDXComponents(components:MDXComponents):MDXComponents { return {Figure,Video,VideoEmbed,DemoEmbed,table:props=><div className={s.tableWrap}><table {...props}/></div>,...components}; }
