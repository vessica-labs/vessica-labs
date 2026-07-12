import createMDX from '@next/mdx';
import type { NextConfig } from 'next';
import remarkGfm from 'remark-gfm';

const withMDX = createMDX({ options: { remarkPlugins: [remarkGfm] } });
const nextConfig: NextConfig = { pageExtensions: ['ts', 'tsx', 'md', 'mdx'] };

export default withMDX(nextConfig);
