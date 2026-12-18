import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Download,
  GitBranch,
  Link2,
  MapPin,
  Network,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';

const projects = [
  {
    index: '01',
    name: 'Ops Copilot',
    type: 'Agentic reliability system',
    summary:
      'An on-call agent for an orders and payments service: typed tools over MCP and GraphQL, common questions answered by deterministic SQL, and refunds that need a second person’s approval.',
    proof: ['152 tests · 16/16 evals', '~3 ms SQL, 0 LLM tokens', 'Two-person refund approval'],
    stack: ['TypeScript', 'LangGraph', 'MCP'],
    href: 'https://github.com/Ashu2621/ops-copilot',
  },
  {
    index: '02',
    name: 'GullakX',
    type: 'Wallet ledger microservices',
    summary:
      'Auth, wallet and statement services on a double-entry ledger, with idempotency keys, row locks in a fixed order, and a transactional outbox.',
    proof: ['53 tests', '20 concurrent transfers, zero drift', 'Transactional outbox'],
    stack: ['Java 21', 'Spring Boot', 'Kafka'],
    href: 'https://github.com/Ashu2621/gullakx-fintech-microservices',
  },
  {
    index: '03',
    name: 'LMOps',
    type: 'LLM serving infrastructure',
    summary:
      'A decoder-only language model built from scratch, exported to TorchScript and ONNX with parity checks, and served with continuous batching.',
    proof: ['6.9× throughput at 16 requests', 'ONNX + TorchScript parity', '150 tests'],
    stack: ['Python', 'PyTorch', 'FastAPI'],
    href: 'https://github.com/Ashu2621/lmops',
  },
  {
    index: '04',
    name: 'Weather Advisory Bot',
    type: 'Policy-grounded agent',
    summary:
      'An agent that answers outdoor-safety questions from the live Open-Meteo API and cites a written safety policy, running as two replicas on shared PostgreSQL and Redis.',
    proof: ['27 offline evals in CI', 'p95 217 ms load test', 'Postgres advisory-lock fix'],
    stack: ['Python', 'LangGraph', 'FastAPI'],
    href: 'https://github.com/Ashu2621/weather-advisory-bot',
  },
];

const capabilities = [
  {
    icon: Network,
    number: '01',
    title: 'Distributed systems',
    copy: 'Concurrency control, durable workflows, idempotency, queues, ledgers, and failure recovery.',
  },
  {
    icon: TerminalSquare,
    number: '02',
    title: 'Backend platforms',
    copy: 'Typed APIs, secure service boundaries, data integrity, caching, and observable deployments.',
  },
  {
    icon: ShieldCheck,
    number: '03',
    title: 'Applied AI systems',
    copy: 'Tool calling, RAG, MCP, evaluations, guardrails, and explicit human approval for risky actions.',
  },
];

const stack = [
  'Java',
  'TypeScript',
  'Python',
  'Spring Boot',
  'FastAPI',
  'PostgreSQL',
  'Redis',
  'Kafka',
  'Docker',
  'GitHub Actions',
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Ashutosh Sharma, back to top">
          <span className="brand-mark">AS</span>
          <span className="brand-copy">
            <strong>Ashutosh Sharma</strong>
            <span>Backend Engineer</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>

        <a className="header-cta" href="/ashutosh-sharma-resume.pdf" download>
          Résumé <Download aria-hidden="true" />
        </a>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> Noida, India · Engineering reliable systems
          </p>
          <h1>
            I engineer the systems behind <em>dependable products.</em>
          </h1>
          <p className="hero-lede">
            Backend engineer (Python, Java, TypeScript) building tested, deployed
            services—and writing evaluation tasks and tamper-resistant verifiers
            for AI coding agents.
          </p>

          <div className="hero-actions">
            <a
              className="button button-primary"
              href="https://github.com/Ashu2621"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub <GitBranch aria-hidden="true" />
            </a>
            <a className="button button-secondary" href="#work">
              Explore work <ArrowDownRight aria-hidden="true" />
            </a>
          </div>

          <div className="signal-row" aria-label="Engineering focus">
            <div><strong>Correctness</strong><span>before cleverness</span></div>
            <div><strong>Observable</strong><span>by default</span></div>
            <div><strong>AI</strong><span>where it earns complexity</span></div>
          </div>
        </div>

        <div className="system-card" aria-label="Representative backend system architecture">
          <div className="system-card-head">
            <span>system / production</span>
            <span className="system-live"><i /> healthy</span>
          </div>
          <div className="system-flow">
            <div className="flow-node flow-node-main">
              <span>01</span>
              <strong>Typed API</strong>
              <small>validated request boundary</small>
            </div>
            <div className="flow-rail"><i /><i /><i /></div>
            <div className="flow-grid">
              <div className="flow-node">
                <span>02</span>
                <strong>Domain core</strong>
                <small>deterministic business rules</small>
              </div>
              <div className="flow-node">
                <span>03</span>
                <strong>Event layer</strong>
                <small>durable retries + outbox</small>
              </div>
            </div>
            <div className="flow-rail"><i /><i /><i /></div>
            <div className="flow-node flow-node-accent">
              <span>04</span>
              <strong>Observability</strong>
              <small>metrics · traces · recovery</small>
            </div>
          </div>
          <div className="system-foot">
            <Code2 aria-hidden="true" />
            <span>Designed for the unhappy path.</span>
          </div>
        </div>
      </section>

      <section className="marquee" aria-label="Technology stack">
        <div>
          {stack.map((item) => (
            <span key={item}>{item}<i>+</i></span>
          ))}
        </div>
      </section>

      <section className="work section-shell" id="work">
        <div className="section-intro">
          <p className="eyebrow">Selected engineering</p>
          <h2>Systems with proof,<br />not just polish.</h2>
          <p>
            Four builds chosen for the engineering decisions underneath them:
            concurrency, recovery, traceability, and controlled automation.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-topline">
                <span>{project.index} / 04</span>
                <span>{project.type}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <ul className="proof-list" aria-label={`${project.name} engineering proof`}>
                {project.proof.map((item) => (
                  <li key={item}><CheckCircle2 aria-hidden="true" />{item}</li>
                ))}
              </ul>
              <div className="project-bottom">
                <div className="project-stack">
                  {project.stack.map((item) => (
                    <Badge variant="outline" key={item}>{item}</Badge>
                  ))}
                </div>
                <a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="expertise section-shell" id="expertise">
        <div className="section-intro compact">
          <p className="eyebrow">Core expertise</p>
          <h2>Built across the whole operational surface.</h2>
        </div>

        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, number, title, copy }) => (
            <article className="capability" key={title}>
              <div className="capability-icon"><Icon aria-hidden="true" /></div>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="experience section-shell" id="experience">
        <div className="section-intro compact">
          <p className="eyebrow">Experience + education</p>
          <h2>Evaluation rigor meets backend ownership.</h2>
        </div>

        <div className="experience-grid">
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker"><span>Now</span></div>
              <div className="timeline-content">
                <div className="timeline-heading">
                  <div>
                    <p>Turing</p>
                    <h3>Scientific Computing / Research Engineering Expert</h3>
                  </div>
                  <time>Oct 2026 — Present</time>
                </div>
                <p>
                  Building containerized benchmark tasks that test AI agents on
                  scientific data pipelines, each with a reference pipeline and an
                  offline pytest verifier.
                </p>
                <ul>
                  <li><strong>14</strong> containerized benchmark tasks (Python, Docker)</li>
                  <li><strong>Tamper-resistant</strong> verifiers with held-out cases and attack tests</li>
                  <li><strong>Release gates</strong> with independent references, ablations, tolerance calibration</li>
                </ul>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker"><span>2026</span></div>
              <div className="timeline-content">
                <div className="timeline-heading">
                  <div>
                    <p>Handshake AI</p>
                    <h3>AI Evaluation Fellow</h3>
                  </div>
                  <time>Jul 2026 — Oct 2026</time>
                </div>
                <p>
                  Built terminal and software-engineering tasks that measure how
                  well AI agents handle security, databases, CI/CD, ML
                  infrastructure, and real open-source codebases.
                </p>
                <ul>
                  <li><strong>52</strong> Dockerized terminal tasks; 15 accepted, 29 in review</li>
                  <li><strong>Deterministic</strong> verifiers with SHA-256 input sealing; frontier models passed 0–1 of 5</li>
                  <li><strong>2 Expert-tier</strong> SWE tasks from PowerDNS (C++) and RS School (TypeScript)</li>
                </ul>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker"><span>2023</span></div>
              <div className="timeline-content">
                <div className="timeline-heading">
                  <div>
                    <p>Shanti Dham Sr. Sec. School</p>
                    <h3>Programming Mentor</h3>
                  </div>
                  <time>Dec 2020 — Jun 2023</time>
                </div>
                <p>
                  Taught Python, SQL, data structures, and Git workflows to 100+
                  students, while translating technical ideas for non-specialist audiences.
                </p>
              </div>
            </article>
          </div>

          <aside className="education-card" aria-label="Education">
            <div className="education-head">
              <span>Academic foundation</span>
              <span>03 programs</span>
            </div>
            <div className="education-item">
              <time>2025 — Present</time>
              <h3>Postgraduate Program, Computer Science</h3>
              <p>Scaler Neovarsity · Woolf</p>
            </div>
            <div className="education-item">
              <time>2023 — 2025</time>
              <h3>Master of Computer Applications</h3>
              <p>Kanpur Institute of Management Studies (AKTU)</p>
            </div>
            <div className="education-item">
              <time>2014 — 2017</time>
              <h3>B.Sc., Computer Science</h3>
              <p>Mahatma Gandhi Chitrakoot Gramodaya Vishwavidyalaya</p>
            </div>
            <div className="education-foot">
              <span>184 LeetCode problems · 69 Medium · 19 Hard</span>
              <span>DSA · SQL · Spring Boot</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="about-title">
          <p className="eyebrow">Profile</p>
          <h2>Engineering with ownership.</h2>
        </div>

        <div className="about-copy">
          <p className="about-lede">
            I work from the data model outward—making invariants explicit, APIs
            predictable, and failures recoverable before adding complexity or a model.
          </p>
          <p>
            I choose deterministic software when it is the better engineering
            answer, and use AI where tool calling, retrieval, evaluation, and
            explicit human approval make the system measurably more useful.
          </p>

          <div className="about-meta">
            <div><MapPin aria-hidden="true" /><span><small>Based in</small>Noida, India</span></div>
            <div><TerminalSquare aria-hidden="true" /><span><small>Primary focus</small>Backend · Systems · AI</span></div>
          </div>
        </div>
      </section>

      <section className="contact section-shell">
        <p className="eyebrow">Connect</p>
        <h2>Let’s build systems that hold up in production.</h2>
        <div className="contact-links">
          <a href="https://github.com/Ashu2621" target="_blank" rel="noreferrer">
            <GitBranch aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
          </a>
          <a href="https://www.linkedin.com/in/ashutosh-backend" target="_blank" rel="noreferrer">
            <Link2 aria-hidden="true" /> LinkedIn <ArrowUpRight aria-hidden="true" />
          </a>
          <a href="https://leetcode.com/u/as5768202" target="_blank" rel="noreferrer">
            <Code2 aria-hidden="true" /> LeetCode <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <span>© 2026 Ashutosh Sharma</span>
        <span>Backend systems · Reliable by design</span>
      </footer>
    </main>
  );
}
