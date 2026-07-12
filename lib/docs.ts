import type { ComponentType } from 'react';
export type Availability='available'|'preview'|'roadmap';
export interface DocLink{title:string;slug:string;description:string;source?:string;availability?:Availability;loader:()=>Promise<{default:ComponentType}>}
export interface DocSection{title:string;links:DocLink[]}
const cli='https://github.com/vessica-labs/vessica-cli/blob/main/';
export const docsNav:DocSection[]=[
 {title:'Getting started',links:[
  {title:'Welcome',slug:'',description:'What Vessica is and where to begin.',source:cli+'README.md',loader:()=>import('../app/docs/content/welcome.mdx')},
  {title:'Install & prerequisites',slug:'installation',description:'Install ves and prepare the local toolchain.',source:cli+'README.md#installation',loader:()=>import('../app/docs/content/installation.mdx')},
  {title:'Quick start',slug:'quick-start',description:'Initialize a repository and run the complete loop.',source:cli+'README.md#quick-start',loader:()=>import('../app/docs/content/quick-start.mdx')},
  {title:'Your first epic',slug:'first-epic',description:'Create, run, inspect, and approve an epic.',loader:()=>import('../app/docs/content/first-epic.mdx')},
  {title:'Dashboard',slug:'dashboard',description:'Open the embedded visual operating surface.',source:cli+'docs/Vessica_Dashboard_v1_PRD.md',loader:()=>import('../app/docs/content/dashboard.mdx')},
  {title:'Core concepts',slug:'concepts',description:'The Vessica object and workflow model.',loader:()=>import('../app/docs/content/concepts.mdx')},
 ]},
 {title:'Workspaces & harnesses',links:[
  {title:'Workspaces & configuration',slug:'workspaces',description:'Profiles, state, configuration, and committed files.',loader:()=>import('../app/docs/content/workspaces.mdx')},
  {title:'Engineering harness',slug:'harness',description:'Install, audit, sync, and fork the harness.',loader:()=>import('../app/docs/content/harness.mdx')},
 ]},
 {title:'Planning & execution',links:[
  {title:'Artifacts & tickets',slug:'planning',description:'Turn intent into approved, executable work.',loader:()=>import('../app/docs/content/planning.mdx')},
  {title:'Runs & phases',slug:'runs',description:'Concurrency, phase controls, resume, and cancellation.',loader:()=>import('../app/docs/content/runs.mdx')},
 ]},
 {title:'Review & evidence',links:[
  {title:'Events, previews & PRs',slug:'review',description:'Inspect, refine, validate, and approve work.',loader:()=>import('../app/docs/content/review.mdx')},
  {title:'Receipts & traces',slug:'receipts',description:'Understand the evidence retained by a run.',loader:()=>import('../app/docs/content/receipts.mdx')},
 ]},
 {title:'Knowledge',links:[
  {title:'Knowledge model',slug:'knowledge-model',description:'Entities, artifacts, memories, and relationships.',source:'https://github.com/vessica-labs/vessica-knowledge-server',loader:()=>import('../app/docs/content/knowledge-model.mdx')},
  {title:'Retrieval & context',slug:'retrieval',description:'Scoping, ranking, citations, and explanations.',loader:()=>import('../app/docs/content/retrieval.mdx')},
 ]},
 {title:'Hosting & integrations',links:[
  {title:'Teams & Railway',slug:'hosting',description:'Promote a solo workspace into hosted authority.',availability:'preview',loader:()=>import('../app/docs/content/hosting.mdx')},
  {title:'Integrations',slug:'integrations',description:'Codex, GitHub, Linear, Railway, and other clients.',loader:()=>import('../app/docs/content/integrations.mdx')},
 ]},
 {title:'Reference & operations',links:[
  {title:'CLI reference',slug:'cli-reference',description:'Command groups, JSON behavior, and safety.',loader:()=>import('../app/docs/content/cli-reference.mdx')},
  {title:'Operations & troubleshooting',slug:'operations',description:'Health, readiness, upgrades, and recovery.',loader:()=>import('../app/docs/content/operations.mdx')},
  {title:'Architecture decisions',slug:'architecture',description:'The public rationale behind the system shape.',source:cli+'docs/Vessica_v1_ADR.md',loader:()=>import('../app/docs/content/architecture.mdx')},
 ]},
];
export const allDocs=docsNav.flatMap(s=>s.links.map(l=>({...l,section:s.title})));
export function getDoc(slug:string){return allDocs.find(d=>d.slug===slug)}
export function docPath(slug:string){return slug?`/docs/${slug}`:'/docs'}
