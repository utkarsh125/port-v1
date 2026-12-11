import createMDX from '@next/mdx';
const withMDX = createMDX({ options: {
  remarkPlugins: ['remark-gfm'],
  rehypePlugins: ['rehype-slug', ['rehype-pretty-code', { theme: 'github-light-default', keepBackground: false }]],
}});
export default withMDX({ pageExtensions:['js','jsx','mdx','ts','tsx'], poweredByHeader:false, distDir:process.env.NEXT_DIST_DIR || '.next' });
