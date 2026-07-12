'use client';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

function textOf(node:React.ReactNode):string { if(typeof node==='string'||typeof node==='number')return String(node); if(Array.isArray(node))return node.map(textOf).join(''); if(node&&typeof node==='object'&&'props' in node)return textOf((node as React.ReactElement<{children?:React.ReactNode}>).props.children); return ''; }
export function CodeBlock({children,...props}:React.HTMLAttributes<HTMLPreElement>){const [copied,setCopied]=useState(false);const text=textOf(children).trimEnd();return <div className="code-wrap"><pre {...props}>{children}</pre><button className="copy-code" onClick={async()=>{await navigator.clipboard.writeText(text);setCopied(true);setTimeout(()=>setCopied(false),1500)}}>{copied?<Check size={12}/>:<Copy size={12}/>} <span>{copied?'Copied':'Copy'}</span></button></div>}
export function Callout({type='note',title,children}:{type?:'note'|'warning'|'tip',title?:string,children:React.ReactNode}){return <div className={`callout callout-${type}`}><b>{title||type}</b>{children}</div>}
export function Availability({status='available'}:{status?:'available'|'preview'|'roadmap'}){return <span className={`status status-${status}`}><i/>{status}</span>}
