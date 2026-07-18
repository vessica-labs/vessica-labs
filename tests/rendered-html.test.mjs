import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const workerUrl = new URL(`../dist/server/index.js?test=${process.pid}-${Date.now()}`, import.meta.url);
const { default: worker } = await import(workerUrl.href);
const env={ASSETS:{fetch:async()=>new Response('Not found',{status:404})}};
const ctx={waitUntil(){},passThroughOnException(){}};
async function render(path='/'){return worker.fetch(new Request(`http://localhost${path}`,{headers:{accept:'text/html'}}),env,ctx)}

test('server-renders the product homepage',async()=>{const response=await render();assert.equal(response.status,200);const html=await response.text();assert.match(html,/Vessica CLI/);assert.match(html,/From intent to/);assert.match(html,/go install github\.com\/vessica-labs\/vessica-cli\/cmd\/ves@latest/);assert.doesNotMatch(html,/codex-preview|Your site is taking shape/)});

test('serves marketing and documentation routes',async()=>{for(const path of ['/product','/knowledge','/roadmap','/docs','/docs/quick-start','/docs/architecture']){const response=await render(path);assert.equal(response.status,200,path);assert.match(response.headers.get('content-type')??'',/^text\/html\b/i)}});

test('renders runs timing documentation',async()=>{const response=await render('/docs/runs');assert.equal(response.status,200);assert.match(response.headers.get('content-type')??'',/^text\/html\b/i);const html=await response.text();assert.match(html,/Infrastructure startup/i);assert.match(html,/Workflow phase time/i);assert.match(html,/End-to-end wall time/i);assert.match(html,/overlapping activity/i)});

test('renders receipt timing documentation',async()=>{const response=await render('/docs/receipts');assert.equal(response.status,200);assert.match(response.headers.get('content-type')??'',/^text\/html\b/i);const html=await response.text();assert.match(html,/Elapsed workflow time/i);assert.match(html,/Wall elapsed time/i);assert.match(html,/Infrastructure timing breakdown/i)});

test('keeps public claims and availability language explicit',async()=>{const [home,roadmap]=await Promise.all([(await render('/')).text(),(await render('/roadmap')).text()]);assert.match(home,/Codex is the production runner today/);assert.match(home,/Zero-key knowledge in solo mode/);assert.match(roadmap,/Available today/);assert.match(roadmap,/Coming next/);assert.match(roadmap,/pre-1\.0/i)});

test('ships theme, accessibility, and social metadata',async()=>{const [html,layout,css]=await Promise.all([(await render('/')).text(),readFile(new URL('../app/layout.tsx',import.meta.url),'utf8'),readFile(new URL('../app/globals.css',import.meta.url),'utf8')]);assert.match(html,/Skip to content/);assert.match(html,/Use dark theme|Use light theme/);assert.match(layout,/vessica-theme/);assert.match(layout,/og\.png/);assert.match(css,/prefers-reduced-motion/);assert.match(css,/focus-visible/)});
