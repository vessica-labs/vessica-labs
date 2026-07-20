import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const workerUrl = new URL(`../dist/server/index.js?test=${process.pid}-${Date.now()}`, import.meta.url);
const { default: worker } = await import(workerUrl.href);
const env={ASSETS:{fetch:async()=>new Response('Not found',{status:404})}};
const ctx={waitUntil(){},passThroughOnException(){}};
async function render(path='/'){return worker.fetch(new Request(`http://localhost${path}`,{headers:{accept:'text/html'}}),env,ctx)}

test('server-renders the cloud factory homepage',async()=>{const response=await render();assert.equal(response.status,200);const html=await response.text();assert.match(html,/cloud software factory/i);assert.match(html,/parallel cloud sandboxes/i);assert.match(html,/durable memory/i);assert.match(html,/go install github\.com\/vessica-labs\/vessica-cli\/cmd\/ves@latest/);assert.doesNotMatch(html,/codex-preview|Your site is taking shape/)});

test('serves marketing and documentation routes',async()=>{for(const path of ['/product','/knowledge','/roadmap','/docs','/docs/quick-start','/docs/architecture']){const response=await render(path);assert.equal(response.status,200,path);assert.match(response.headers.get('content-type')??'',/^text\/html\b/i)}});

test('keeps public claims and runner boundaries explicit',async()=>{const [home,roadmap,quickStart]=await Promise.all([(await render('/')).text(),(await render('/roadmap')).text(),(await render('/docs/quick-start')).text()]);assert.match(home,/Codex executes cloud worker runs today/);assert.match(home,/Codex, Cursor, and Claude/);assert.match(home,/One-command onboarding/);assert.match(roadmap,/Available today/);assert.match(roadmap,/Cloud execution inside Vessica currently uses Codex/);assert.match(roadmap,/pre-1\.0/i);assert.match(quickStart,/purpose-built checkpoint/)});

test('ships theme, accessibility, and social metadata',async()=>{const [html,layout,css]=await Promise.all([(await render('/')).text(),readFile(new URL('../app/layout.tsx',import.meta.url),'utf8'),readFile(new URL('../app/globals.css',import.meta.url),'utf8')]);assert.match(html,/Skip to content/);assert.match(html,/Use dark theme|Use light theme/);assert.match(layout,/vessica-theme/);assert.match(layout,/og-v2\.png/);assert.match(css,/prefers-reduced-motion/);assert.match(css,/focus-visible/)});
