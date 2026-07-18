'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';

export function CopyInstall({compact=false}:{compact?:boolean}) {
  const [copied,setCopied]=useState(false); const command='go install github.com/vessica-labs/vessica-cli/cmd/ves@latest';
  return <div className={`install ${compact?'install-compact':''}`}><span className="prompt">$</span><code>{command}</code><button onClick={async()=>{await navigator.clipboard.writeText(command);setCopied(true);setTimeout(()=>setCopied(false),1800)}} aria-label="Copy install command">{copied?<Check size={17}/>:<Copy size={17}/>}<span>{copied?'Copied':'Copy'}</span></button></div>;
}

export function SectionHead({eyebrow,title,copy}:{eyebrow:string,title:string,copy:string}) { return <div className="section-head"><div className="eyebrow">{'// '}{eyebrow}</div><h2>{title}</h2><p>{copy}</p></div>; }
export function Status({kind='available',children,className=''}:{kind?:'available'|'preview'|'roadmap',children?:React.ReactNode,className?:string}) { return <span className={`status status-${kind} ${className}`.trim()}><i/>{children||kind}</span>; }
export function CTA() { return <section className="cta shell"><div><div className="eyebrow">{'// ready when you are'}</div><h2>Give your coding agents<br/>an operating system.</h2><p>Start locally. Keep every artifact. Ship with evidence.</p></div><div><CopyInstall compact/><div className="cta-links"><Link href="/docs/quick-start">Read the quick start <ArrowRight size={15}/></Link><a href="https://github.com/vessica-labs/vessica-cli">View on GitHub</a></div></div></section>; }
