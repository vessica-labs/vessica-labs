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

test('keeps public claims and availability language explicit',async()=>{const [home,roadmap]=await Promise.all([(await render('/')).text(),(await render('/roadmap')).text()]);assert.match(home,/Codex is the production runner today/);assert.match(home,/Zero-key knowledge in solo mode/);assert.match(roadmap,/Available today/);assert.match(roadmap,/Coming next/);assert.match(roadmap,/pre-1\.0/i)});

test('ships theme, accessibility, and social metadata',async()=>{const [html,layout,css]=await Promise.all([(await render('/')).text(),readFile(new URL('../app/layout.tsx',import.meta.url),'utf8'),readFile(new URL('../app/globals.css',import.meta.url),'utf8')]);assert.match(html,/Skip to content/);assert.match(html,/Use dark theme|Use light theme/);assert.match(layout,/vessica-theme/);assert.match(layout,/og\.png/);assert.match(css,/prefers-reduced-motion/);assert.match(css,/focus-visible/)});

test('renders an accessible, motion-safe console run in the homepage hero',async()=>{const [html,css]=await Promise.all([(await render('/')).text(),readFile(new URL('../app/globals.css',import.meta.url),'utf8')]);assert.match(html,/role="status"/);assert.match(html,/aria-live="polite"/);assert.match(html,/run complete/i);assert.match(html,/terminal-run/);assert.match(css,/console-reveal/);assert.match(css,/@media\(prefers-reduced-motion:reduce\).*console-reveal/s);assert.match(css,/@media\(max-width:600px\).*terminal-card/s)});
