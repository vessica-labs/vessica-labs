'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Github, Menu, Moon, Sun, X } from 'lucide-react';

const nav = [['Product','/product'],['Knowledge','/knowledge'],['Docs','/docs'],['Roadmap','/roadmap']];

export function Wordmark() { return <Link className="wordmark" href="/"><span className="mark">v_</span><span>vessica</span><span className="wordmark-cli">/cli</span></Link>; }

export function ThemeToggle() {
  const [dark,setDark] = useState(()=>typeof document!=='undefined'&&document.documentElement.dataset.theme==='dark');
  const toggle=()=>{const next=!dark;setDark(next);document.documentElement.dataset.theme=next?'dark':'light';document.documentElement.dataset.themeMode=next?'dark':'light';localStorage.setItem('vessica-theme',next?'dark':'light')};
  return <button className="icon-button" onClick={toggle} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>;
}

export function SiteHeader() {
  const [open,setOpen]=useState(false);
  return <header className="site-header"><div className="shell nav-row"><Wordmark/><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([n,h])=><Link key={h} href={h}>{n}</Link>)}</nav><div className="nav-actions"><a className="icon-button" href="https://github.com/vessica-labs/vessica-cli" aria-label="Vessica CLI on GitHub"><Github size={18}/></a><ThemeToggle/><button className="icon-button menu-button" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X size={18}/>:<Menu size={18}/>}</button></div></div>{open&&<nav className="mobile-nav" aria-label="Mobile navigation">{nav.map(([n,h])=><Link onClick={()=>setOpen(false)} key={h} href={h}>{n}</Link>)}</nav>}</header>;
}

export function SiteFooter() { return <footer className="site-footer"><div className="shell footer-grid"><div><Wordmark/><p>The cloud software factory, memory layer, and control plane for coding agents.</p></div><div><b>Project</b><Link href="/product">Product</Link><Link href="/knowledge">Knowledge</Link><Link href="/roadmap">Roadmap</Link></div><div><b>Resources</b><Link href="/docs">Documentation</Link><a href="https://github.com/vessica-labs/vessica-cli/releases/latest">Releases</a><a href="https://github.com/vessica-labs/engineering-harness">Harness</a></div><div><b>Open source</b><a href="https://github.com/vessica-labs/vessica-cli">CLI repository</a><a href="https://github.com/vessica-labs/vessica-knowledge-server">Knowledge server</a><a href="https://github.com/vessica-labs/vessica-cli/blob/main/LICENSE">Apache 2.0</a></div></div><div className="shell footer-bottom"><span>Built in the open by Vessica Labs.</span><span className="mono">hosted-first · pre-1.0</span></div></footer>; }
