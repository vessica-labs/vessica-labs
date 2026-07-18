import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const workerUrl = new URL(`../dist/server/index.js?test=${process.pid}-${Date.now()}`, import.meta.url);
const { default: worker } = await import(workerUrl.href);
const env={ASSETS:{fetch:async()=>new Response('Not found',{status:404})}};
const ctx={waitUntil(){},passThroughOnException(){}};
async function render(path='/',requestEnv=env,requestHeaders={accept:'text/html'}){return worker.fetch(new Request(`http://localhost${path}`,{headers:requestHeaders}),requestEnv,ctx)}

class CounterDatabase {
  count=null;
  prepare(query){
    return {bind:(...values)=>({first:async()=>{
      if(query.startsWith('INSERT')){this.count=(this.count??values[0])+1;return {count:this.count}}
      return this.count===null?null:{count:this.count};
    }})};
  }
}

class FailingCounterDatabase {
  prepare(){throw new Error('D1 unavailable')}
}

function counterEnv(db,config={}){return {ASSETS:env.ASSETS,DB:db,...config}}

test('server-renders the product homepage',async()=>{const response=await render();assert.equal(response.status,200);const html=await response.text();assert.match(html,/Vessica CLI/);assert.match(html,/From intent to/);assert.match(html,/go install github\.com\/vessica-labs\/vessica-cli\/cmd\/ves@latest/);assert.doesNotMatch(html,/codex-preview|Your site is taking shape/)});

test('serves marketing and documentation routes',async()=>{for(const path of ['/product','/knowledge','/roadmap','/docs','/docs/quick-start','/docs/architecture']){const response=await render(path);assert.equal(response.status,200,path);assert.match(response.headers.get('content-type')??'',/^text\/html\b/i)}});

test('keeps public claims and availability language explicit',async()=>{const [home,roadmap]=await Promise.all([(await render('/')).text(),(await render('/roadmap')).text()]);assert.match(home,/Codex is the production runner today/);assert.match(home,/Zero-key knowledge in solo mode/);assert.match(roadmap,/Available today/);assert.match(roadmap,/Coming next/);assert.match(roadmap,/pre-1\.0/i)});

test('ships theme, accessibility, and social metadata',async()=>{const [html,layout,css]=await Promise.all([(await render('/')).text(),readFile(new URL('../app/layout.tsx',import.meta.url),'utf8'),readFile(new URL('../app/globals.css',import.meta.url),'utf8')]);assert.match(html,/Skip to content/);assert.match(html,/Use dark theme|Use light theme/);assert.match(layout,/vessica-theme/);assert.match(layout,/og\.png/);assert.match(css,/prefers-reduced-motion/);assert.match(css,/focus-visible/)});

test('counts a first eligible homepage visit and gives it an opaque marker',async()=>{
  const db=new CounterDatabase();
  const response=await render('/',counterEnv(db,{VISITOR_COUNTER_MARKER_MAX_AGE_SECONDS:'123'}));
  const html=await response.text();
  assert.equal(db.count,1);
  assert.match(html,/class="visitor-count"[^>]*aria-live="polite"[^>]*>1 visitor/);
  assert.match(response.headers.get('set-cookie')??'',/vessica_homepage_visitor=[A-Za-z0-9_-]{43}; Max-Age=123; Path=\/; HttpOnly; Secure; SameSite=Lax/);
});

test('does not increment when the browser returns a valid marker',async()=>{
  const db=new CounterDatabase();
  const first=await render('/',counterEnv(db));
  const marker=(first.headers.get('set-cookie')??'').match(/vessica_homepage_visitor=[A-Za-z0-9_-]{43}/)?.[0];
  assert.ok(marker);
  const repeat=await render('/',counterEnv(db),{accept:'text/html',cookie:marker});
  assert.equal(db.count,1);
  assert.match(await repeat.text(),/>1 visitor</);
  assert.equal(repeat.headers.get('set-cookie'),null);
});

test('hides the counter below its configured threshold and reveals it at the threshold',async()=>{
  const db=new CounterDatabase();
  const configured=counterEnv(db,{VISITOR_COUNTER_INITIAL_SEED:'5',VISITOR_COUNTER_MIN_VISIBLE_COUNT:'7'});
  const first=await render('/',configured);
  assert.doesNotMatch(await first.text(),/<p class="visitor-count"/);
  const second=await render('/',configured);
  assert.match(await second.text(),/>7 visitors</);
});

test('uses atomic database increments for concurrent eligible visitors',async()=>{
  const db=new CounterDatabase();
  await Promise.all(Array.from({length:20},()=>render('/',counterEnv(db))));
  assert.equal(db.count,20);
});

test('fails closed when the counter store is unavailable',async()=>{
  const response=await render('/',counterEnv(new FailingCounterDatabase()));
  assert.equal(response.status,200);
  assert.doesNotMatch(await response.text(),/<p class="visitor-count"/);
  assert.equal(response.headers.get('set-cookie'),null);
});
