/* eslint-disable react-hooks/rules-of-hooks */
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allDocs,docPath,getDoc } from '../../../lib/docs';
import { useMDXComponents } from '../../../mdx-components';

export function generateStaticParams(){return allDocs.map(d=>({slug:d.slug?[d.slug]:[]}))}
export async function generateMetadata({params}:{params:Promise<{slug?:string[]}>}){const {slug=[]}=await params;const d=getDoc(slug.join('/'));return d?{title:d.title,description:d.description}:{title:'Documentation'} }
export default async function DocPage({params}:{params:Promise<{slug?:string[]}>}){const {slug=[]}=await params;const current=getDoc(slug.join('/'));if(!current)notFound();const mod=await current.loader();const Content=mod.default as React.ComponentType<{components?:ReturnType<typeof useMDXComponents>}>;const i=allDocs.findIndex(x=>x.slug===current.slug),prev=allDocs[i-1],next=allDocs[i+1];return <article className="docs-article"><div className="breadcrumbs"><Link href="/docs">Docs</Link> / {current.section}</div><Content components={useMDXComponents({})}/><div className="doc-meta"><span className={`status status-${current.availability||'available'}`}><i/>{current.availability||'available'}</span><span>Reviewed for the hosted-first v0.2 line</span>{current.source&&<a className="doc-link" href={current.source}>View source ↗</a>}</div><nav className="doc-pager" aria-label="Documentation pages">{prev?<Link href={docPath(prev.slug)}>← {prev.title}</Link>:<span/>}{next&&<Link href={docPath(next.slug)}>{next.title} →</Link>}</nav></article>}
