'use client';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useMemo,useState } from 'react';
import { docsNav,docPath } from '../lib/docs';
export function DocsSidebar(){const path=usePathname();const [q,setQ]=useState('');const sections=useMemo(()=>docsNav.map(s=>({...s,links:s.links.filter(x=>(x.title+' '+x.description).toLowerCase().includes(q.toLowerCase()))})).filter(s=>s.links.length),[q]);return <aside className="docs-sidebar"><label className="docs-search"><Search size={13}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search documentation" aria-label="Search documentation"/></label><nav aria-label="Documentation">{sections.map(s=><section className="docs-section" key={s.title}><h2>{s.title}</h2>{s.links.map(l=><Link aria-current={path===docPath(l.slug)?'page':undefined} href={docPath(l.slug)} key={l.slug}>{l.title}</Link>)}</section>)}</nav></aside>}
