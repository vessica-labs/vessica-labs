/* eslint-disable react/jsx-no-comment-textnodes, @next/next/no-html-link-for-pages */
import { Activity, Boxes, BrainCircuit, FileCheck2, GitBranch, MonitorUp } from 'lucide-react';
import { CTA, Status } from '../../components/marketing';

export const metadata = { title: 'Product', description: 'The cloud software factory, durable context layer, and control plane for coding agents.' };
const features = [
  [Boxes, 'Parallel cloud execution', 'Dependency-aware tickets fan out across isolated Railway sandboxes with atomic claims, leases, and resumable waves.'],
  [BrainCircuit, 'Repository-specific checkpoints', 'Vessica profiles the stack, installs its tooling and dependencies once, then forks clean warm environments for later runs.'],
  [FileCheck2, 'Versioned operating context', 'PRDs, ADRs, designs, tests, instructions, and memories remain durable, searchable, and traceable to their source.'],
  [GitBranch, 'Coherent integration', 'Agent branches merge into one integration branch and pass the repository harness before Vessica prepares a pull request.'],
  [MonitorUp, 'Live control plane', 'See phases, workers, sandboxes, artifacts, memory, checks, previews, pull requests, and review actions in one browser surface.'],
  [Activity, 'Persisted truth', 'Append-only events and final receipts preserve what ran, what changed, what passed, and where human authority was exercised.'],
];

export default function Product() {
  return <main id="main">
    <div className="shell"><section className="page-hero"><Status>available now</Status><h1>The dark factory your coding agent can operate.</h1><p>Vessica turns a product intent into a planned, parallelized, validated software delivery run—without scattering execution, context, and review across unrelated tools.</p><div className="page-hero-actions"><a className="button button-primary" href="/docs/quick-start">Launch your first run</a><a className="button" href="https://github.com/vessica-labs/vessica-cli">Browse the source</a></div></section></div>
    <section className="detail-section"><div className="shell detail-grid"><div><div className="eyebrow">// one system</div><h2>Factory, memory, and control plane.</h2><p>Each layer compounds the others: faster execution, better context, clearer review, and less operational glue.</p></div><div className="feature-stack">{features.map(([Icon, title, copy], index) => <article key={String(title)}><span className="number">0{index + 1}</span><Icon size={20} /><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    <section className="detail-section section-tint"><div className="shell detail-grid"><div><div className="eyebrow">// hosted-first</div><h2>Attach the repository. Vessica prepares the factory.</h2><p>The first setup can inspect and prepare the stack deliberately. Later runs reuse a verified, purpose-built checkpoint and pull only what changed.</p></div><div className="code-panel"><div><span className="dim"># One resumable setup flow</span></div><div><span className="purple">$</span> ves up</div><br /><div><span className="dim"># Dispatch a parallel epic run</span></div><div><span className="purple">$</span> ves run epic epic_abc123 --concurrency 3 --preview --pr draft</div><br /><div><span className="dim"># Recover without repeating completed work</span></div><div><span className="purple">$</span> ves run resume run_abc123 --from validate</div><br /><div><span className="ok">✓ warm checkpoint · isolated forks · persisted progress</span></div></div></div></section>
    <section className="detail-section"><div className="shell detail-grid"><div><div className="eyebrow">// human control</div><h2>The agents do the work. You keep authority.</h2></div><div className="roadmap-list"><article><Status /><h3>Observe</h3><p>Follow structured progress and see exactly which sandbox and agent owns every ticket.</p></article><article><Status /><h3>Evaluate</h3><p>Use repository checks, the live preview, changed files, and the draft PR—not a success-shaped summary.</p></article><article><Status /><h3>Refine</h3><p>Send focused feedback into a retained sandbox and continue the same run with its context intact.</p></article><article><Status /><h3>Approve</h3><p>Merge, request changes, extend retention, or roll back through explicit, audited actions.</p></article></div></div></section>
    <CTA />
  </main>;
}
