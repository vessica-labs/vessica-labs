import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Cloud,
  Eye,
  Gauge,
  PlugZap,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react';
import { CopyInstall, CTA, SectionHead, Status } from '../components/marketing';

const phases = ['Epic', 'Plan', 'Tickets', 'Fan out', 'Integrate', 'Validate', 'Preview', 'PR', 'Receipt'];
const benefits = [
  [Cloud, 'Cloud fan-out', 'Turn one epic into dependency-aware tickets and execute every ready workstream in an isolated Railway sandbox.'],
  [Gauge, 'Warm, stack-aware starts', 'Repository checkpoints preserve the checkout, toolchain, and installed dependencies. Later runs pull only the Git delta.'],
  [BrainCircuit, 'Context that outlives the chat', 'Keep decisions, instructions, memories, PRDs, ADRs, designs, tests, and receipts durable, versioned, and searchable.'],
  [Eye, 'One control plane', 'Watch agents and sandboxes, inspect artifacts and memory, open previews, refine work, and manage approval from one place.'],
  [ShieldCheck, 'Evidence-backed delivery', 'Integrate branches, run the repository harness, publish a live preview and draft PR, then preserve the result in a receipt.'],
];

export default function Home() {
  return <main id="main">
    <section className="hero shell">
      <div className="hero-copy">
        <div className="hero-badge"><Status>hosted</Status><span>PRE-1.0 · APACHE 2.0</span></div>
        <h1>Turn one coding agent into a <em>cloud software factory.</em></h1>
        <p className="hero-lede">Vessica is the high-performance software dark factory behind your coding agent: fan work out across parallel cloud sandboxes, keep every decision and artifact, and control the whole operation from one place.</p>
        <CopyInstall />
        <div className="hero-links">
          <Link className="button button-primary" href="/docs/quick-start">Launch your first run <ArrowRight size={16} /></Link>
          <a className="button" href="https://github.com/vessica-labs/vessica-cli">View on GitHub</a>
        </div>
        <p className="fineprint">Codex executes cloud worker runs today · Codex, Cursor, and Claude can operate Vessica through the CLI and managed guidance</p>
      </div>
      <div className="terminal-card" aria-label="Example Vessica cloud run output">
        <div className="terminal-bar"><span /><span /><span /><b>ves — hosted workspace</b></div>
        <div className="terminal-body">
          <p><i>$</i> ves up</p>
          <div className="run-line"><span>01</span><b>repository profile</b><em>node + go</em></div>
          <div className="run-line"><span>02</span><b>runner checkpoint</b><em>ready</em></div>
          <p className="terminal-command"><i>$</i> ves run epic epic_8f3k2p9q --concurrency 3 --preview</p>
          <div className="run-line"><span>03</span><b>ticketize</b><em>6 tickets · 3 waves</em></div>
          <div className="run-line active"><span>04</span><b>cloud fan-out</b><em>3 sandboxes running</em></div>
          <div className="agent-row"><span>coder/01</span><code>auth/reset-token</code><b>validating</b></div>
          <div className="agent-row"><span>coder/02</span><code>mail/reset-link</code><b>committed</b></div>
          <div className="agent-row"><span>coder/03</span><code>tests/reset-flow</code><b>12 passing</b></div>
          <div className="terminal-result"><span>preview</span><b>ready</b><code>preview.vessica.run ↗</code></div>
        </div>
      </div>
    </section>

    <section className="trust-strip"><div className="shell"><span>PARALLEL CLOUD SANDBOXES</span><span>DURABLE MEMORY</span><span>VERSIONED ARTIFACTS</span><span>EMBEDDED CONTROL PLANE</span><span>ONE GO BINARY</span></div></section>

    <section className="section shell">
      <SectionHead eyebrow="the missing operating layer" title="Your agent can write code. Vessica runs the factory around it." copy="Stop rebuilding context, juggling terminal sessions, and asking one agent to do serial work. Vessica turns a product intent into coordinated cloud execution and a reviewable result." />
      <div className="compare">
        <div><h3>Without Vessica</h3><ul><li>One agent works one thread at a time</li><li>Context fragments across chats and tools</li><li>Fresh environments repeat setup work</li><li>Runs and sandboxes hide in terminals</li><li>The final diff is the only durable evidence</li></ul></div>
        <div className="compare-good"><h3>With Vessica</h3><ul><li>Ready tickets fan out across cloud sandboxes</li><li>Memory and artifacts live in one hosted workspace</li><li>Purpose-built snapshots make repeat runs fast</li><li>One control plane shows the entire operation</li><li>Previews, checks, PRs, and receipts stay attached</li></ul></div>
      </div>
    </section>

    <section className="section section-tint"><div className="shell">
      <SectionHead eyebrow="software dark factory" title="Describe the outcome once. Fan the work out." copy="Vessica plans the epic, builds a dependency graph, runs ready tickets in parallel, integrates the branches, validates the result, and delivers a live preview plus draft pull request." />
      <div className="phase-flow">{phases.map((phase, index) => <div key={phase}><span>{String(index + 1).padStart(2, '0')}</span><b>{phase}</b></div>)}</div>
      <div className="center-link"><Link href="/product">Explore the dark factory <ArrowRight size={15} /></Link></div>
    </div></section>

    <section className="section shell">
      <SectionHead eyebrow="cloud-hosted context" title="Your agents stop starting from zero." copy="Vessica keeps operating instructions, authoritative artifacts, durable memories, relationships, and work history together—scoped to the right repository and ready for the next agent." />
      <div className="knowledge-grid">
        <div className="knowledge-copy">
          <Status>available now</Status><h3>Durable by default</h3><p>Hosted Postgres preserves context across sessions, machines, agents, and repositories. Immutable versions and provenance keep authority clear.</p>
          <Status kind="preview">optional upgrade</Status><h3>Indexed search that can grow with you</h3><p>Lexical retrieval works immediately without an embeddings key. Add pgvector-backed semantic-hybrid search when it earns its place.</p>
          <Link href="/knowledge">Explore Vessica memory <ArrowRight size={15} /></Link>
        </div>
        <div className="knowledge-map"><div className="map-node map-center">agent context</div>{['artifacts', 'entities', 'memories', 'relationships', 'episodes', 'provenance'].map(item => <div className={`map-node map-${item}`} key={item}>{item}</div>)}</div>
      </div>
    </section>

    <section className="section section-dark"><div className="shell">
      <SectionHead eyebrow="five compounding advantages" title="Fast execution without losing control." copy="The factory, memory layer, and control plane are one system—not another collection of disconnected agent tools." />
      <div className="benefit-grid product-benefit-grid">{benefits.map(([Icon, title, copy]) => <article key={String(title)}><Icon size={21} /><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div></section>

    <section className="section shell">
      <SectionHead eyebrow="agent-native from install" title="One binary. One setup command. No new platform to assemble." copy="Install the Go CLI, run ves up in a pushed Git repository, and let Vessica provision the hosted control plane, knowledge service, runner checkpoint, and repository-specific harness." />
      <div className="mode-grid">
        <article><div><TerminalSquare /><Status /></div><h3>Single Go binary</h3><p>The CLI, control surface, version-matched docs, orchestration engine, and dashboard ship together as <code>ves</code>.</p></article>
        <article><div><Cloud /><Status /></div><h3>One-command onboarding</h3><p><code>ves up</code> profiles the stack, attaches the repository, prepares its cloud environment, and leaves interrupted setup resumable.</p></article>
        <article><div><PlugZap /><Status /></div><h3>Codex plugin included</h3><p>The first-party plugin teaches Codex when and how to create, dispatch, monitor, refine, and review Vessica runs.</p></article>
      </div>
      <div className="integration-note"><Bot size={18} /><p><strong>Bring the agent you already use.</strong> Codex, Cursor, and Claude can invoke the same stable <code>ves</code> interface. Codex is the production execution runner inside cloud sandboxes today.</p></div>
    </section>
    <CTA />
  </main>;
}
