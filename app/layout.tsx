import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { SiteHeader, SiteFooter } from '../components/site-shell';
import './globals.css';

const sans = Geist({ variable: '--font-sans', subsets: ['latin'] });
const mono = Geist_Mono({ variable: '--font-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://vessica-labs-production.up.railway.app'),
  title: { default: 'Vessica CLI — The operating layer for coding agents', template: '%s · Vessica CLI' },
  description: 'A local-first engineering control plane for durable planning, parallel execution, previews, pull requests, and evidence.',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Vessica CLI', description: 'From intent to inspectable pull request.', type: 'website', images: ['/og.png'] },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

const themeScript = `(()=>{try{const s=localStorage.getItem('vessica-theme')||'light';const d=s==='dark'||(s==='system'&&matchMedia('(prefers-color-scheme:dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';document.documentElement.dataset.themeMode=s}catch{document.documentElement.dataset.theme='light'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body className={`${sans.variable} ${mono.variable}`}><a className="skip-link" href="#main">Skip to content</a><SiteHeader />{children}<SiteFooter /></body></html>;
}
