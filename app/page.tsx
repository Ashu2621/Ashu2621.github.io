import type { CSSProperties } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Download,
  GitBranch,
  Link2,
  MapPin,
  Network,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react';

import { CopyEmail } from '@/components/site/copy-email';
import { CountUp } from '@/components/site/count-up';
import { ProjectGrid, type Project } from '@/components/site/project-grid';
import { RotatingText } from '@/components/site/rotating-text';
import { SiteEffects } from '@/components/site/site-effects';

const projects: Project[] = [
  {
    index: '01',
    name: 'Promotion Evidence Platform',
    type: 'Evidence-grounded document agent',
    summary:
      'Turns uploaded PDFs, DOCX and KPI CSVs into a promotion packet where every claim cites an exact source quote, a reviewer approves it, and SuperDocs edits and exports the document.',
    proof: ['101 Python tests · CI green', 'Killed process resumes in 18 ms', 'Hash-chained audit trail'],
    stack: ['Python', 'LangGraph', 'Kafka', 'React'],
    href: 'https://github.com/Ashu2621/promotion-evidence-platform',
    caseStudy: 'https://www.linkedin.com/pulse/what-took-make-promotion-packet-agent-refuse-claims-ashutosh-sharma-bxhhc/',
    tags: ['AI agents', 'Full-stack', 'Backend'],
  },
  {
    index: '02',
    name: 'Ops Copilot',
    type: 'Agentic reliability system',
    summary:
      'An on-call agent for an orders and payments service: typed tools over MCP and GraphQL, common questions answered by deterministic SQL, and refunds that need a second person’s approval.',
    proof: ['152 tests · 16/16 evals', '~3 ms SQL, 0 LLM tokens', 'Two-person refund approval'],
    stack: ['TypeScript', 'LangGraph', 'MCP'],
    href: 'https://github.com/Ashu2621/ops-copilot',
    demo: 'https://ops-copilot-26od.onrender.com',
    tags: ['AI agents', 'Backend'],
  },
  {
    index: '03',
    name: 'GullakX',
    type: 'Wallet ledger microservices',
    summary:
      'Auth, wallet and statement services on a double-entry ledger, with idempotency keys, row locks in a fixed order, and a transactional outbox.',
    proof: ['53 tests', '20 concurrent transfers, zero drift', 'Transactional outbox'],
    stack: ['Java 21', 'Spring Boot', 'Kafka'],
    href: 'https://github.com/Ashu2621/gullakx-fintech-microservices',
    tags: ['Backend'],
  },
  {
    index: '04',
    name: 'LMOps',
    type: 'LLM serving infrastructure',
    summary:
      'A decoder-only language model built from scratch, exported to TorchScript and ONNX with parity checks, and served with continuous batching.',
    proof: ['6.9× throughput at 16 requests', 'ONNX + TorchScript parity', '150 tests'],
    stack: ['Python', 'PyTorch', 'FastAPI'],
    href: 'https://github.com/Ashu2621/lmops',
    demo: 'https://lmops-rc2c.onrender.com/docs',
    tags: ['Infrastructure'],
  },
  {
    index: '05',
    name: 'Weather Advisory Bot',
    type: 'Policy-grounded agent',
    summary:
      'An agent that answers outdoor-safety questions from the live Open-Meteo API and cites a written safety policy, running as two replicas on shared PostgreSQL and Redis.',
    proof: ['27 offline evals in CI', 'p95 217 ms load test', 'Postgres advisory-lock fix'],
    stack: ['Python', 'LangGraph', 'FastAPI'],
    href: 'https://github.com/Ashu2621/weather-advisory-bot',
    demo: 'https://weather-advisory-bot-5evh.onrender.com',
    tags: ['AI agents', 'Infrastructure'],
  },
  {
    index: '06',
    name: 'Finance Core System',
    type: 'Full-stack finance platform',
    summary:
      'A Spring Security API with server-enforced Viewer, Analyst and Admin roles and a React 19 + TypeScript dashboard for transactions and spending analytics, shipped as one Docker image.',
    proof: ['Idempotency keys + audit history', 'Testcontainers in CI', 'CodeQL + JaCoCo'],
    stack: ['Spring Boot', 'React 19', 'PostgreSQL'],
    href: 'https://github.com/Ashu2621/finance-core-system',
    tags: ['Full-stack', 'Backend'],
  },
  {
    index: '07',
    name: 'Omya Hospital ERP',
    type: 'Clinical operations platform',
    summary:
      'Patients, appointments, pharmacy and billing on a Java 21 API with JWT, RBAC and rate limiting, plus a nine-module React 19 dashboard that also runs in a demo mode.',
    proof: ['36 tests incl. concurrency', 'Advisory-lock billing idempotency', 'Kubernetes manifests'],
    stack: ['Java 21', 'Spring Boot', 'React 19'],
    href: 'https://github.com/Ashu2621/omya-hospital-erp',
    tags: ['Full-stack', 'Backend'],
  },
  {
    index: '08',
    name: 'Commerce Platform',
    type: 'E-commerce backend',
    summary:
      'Catalog, order and payment APIs with idempotent orders and stock locking, a Stripe Checkout adapter with signed webhooks and reconciliation, and Terraform for AWS.',
    proof: ['Signed, deduplicated webhooks', 'Transactional outbox', 'Terraform: ECS, RDS, ALB'],
    stack: ['Java 17', 'Spring Boot', 'Kafka'],
    href: 'https://github.com/Ashu2621/scaler-ecommerce-backend-spring-boot',
    tags: ['Backend', 'Infrastructure'],
  },
  {
    index: '09',
    name: 'Auction Core',
    type: 'Real-time auction engine',
    summary:
      'An English ascending-bid auction API with atomic bids under row locks, idempotency keys, server-side anti-sniping, proxy bidding and live WebSocket broadcasts.',
    proof: ['Atomic, idempotent bids', 'Anti-sniping + proxy bids', 'WebSocket bid feed'],
    stack: ['TypeScript', 'PostgreSQL', 'Redis'],
    href: 'https://github.com/Ashu2621/auction-core',
    tags: ['Backend'],
  },
  {
    index: '10',
    name: 'StudyNotion',
    type: 'MERN learning platform',
    summary:
      'A course marketplace where instructors publish video courses and students pay with Razorpay, watch lectures and track progress, with roles enforced in both API and UI.',
    proof: ['67 end-to-end API checks', 'Razorpay + Cloudinary + SMTP', 'Email-OTP sign-up'],
    stack: ['React 18', 'Node.js', 'MongoDB'],
    href: 'https://github.com/Ashu2621/studynotion-fullstack',
    demo: 'https://studynotion-fullstack-26c4.vercel.app',
    tags: ['Full-stack'],
  },
];

const stats = [
  { value: 152, label: 'automated tests in Ops Copilot' },
  { value: 52, label: 'terminal tasks built for AI agents' },
  { value: 14, label: 'benchmark tasks at Turing' },
  { value: 6.9, decimals: 1, suffix: '×', label: 'LLM serving throughput gain' },
  { value: 184, label: 'LeetCode problems solved' },
];

const capabilities = [
  {
    icon: Network,
    number: '01',
    title: 'Distributed systems',
    copy: 'Concurrency control, idempotency, row locking, transactional outboxes, ledgers, and failure recovery.',
  },
  {
    icon: TerminalSquare,
    number: '02',
    title: 'Backend platforms',
    copy: 'Typed APIs, secure service boundaries, data integrity, Docker, CI/CD, and observable deployments.',
  },
  {
    icon: ShieldCheck,
    number: '03',
    title: 'Applied AI systems',
    copy: 'Tool calling, MCP, LLM serving, evaluations, tamper-resistant verifiers, and human approval for risky actions.',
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
  'LangGraph',
  'PyTorch',
];

const heroWords = ['real products.', 'safe payments.', 'LLM serving.', 'agent evals.'];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function Home() {
  return (
    <main>
      <SiteEffects />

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
        <span className="scroll-progress" aria-hidden="true" />
      </header>

      <section className="hero section-shell" id="top" data-spotlight>
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> Noida, India · Open to backend roles
          </p>
          <h1>
            I engineer the systems behind{' '}
            <span className="visually-hidden">real products.</span>
            <em>
              <RotatingText words={heroWords} />
            </em>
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
            <div className="flow-node flow-node-main" style={delay(0)}>
              <span>01</span>
              <strong>Typed API</strong>
              <small>validated request boundary</small>
            </div>
            <div className="flow-rail"><i /><i /><i /></div>
            <div className="flow-grid">
              <div className="flow-node" style={delay(900)}>
                <span>02</span>
                <strong>Domain core</strong>
                <small>deterministic business rules</small>
              </div>
              <div className="flow-node" style={delay(1500)}>
                <span>03</span>
                <strong>Event layer</strong>
                <small>durable retries + outbox</small>
              </div>
            </div>
            <div className="flow-rail"><i /><i /><i /></div>
            <div className="flow-node flow-node-accent" style={delay(2400)}>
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
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {stack.map((item) => (
                <span key={item}>{item}<i>+</i></span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="stats section-shell" aria-label="Numbers from my work">
        {stats.map((stat, i) => (
          <div className="stat" key={stat.label} data-reveal style={delay(i * 80)}>
            <strong>
              <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
            </strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="work section-shell" id="work">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">Selected engineering</p>
          <h2>Systems with proof,<br />not just polish.</h2>
          <p>
            Ten builds across backend, full-stack and AI, each chosen for the
            engineering decisions underneath it: concurrency, recovery,
            traceability, and controlled automation.
          </p>
        </div>

        <ProjectGrid projects={projects} />
      </section>

      <section className="expertise section-shell" id="expertise">
        <div className="section-intro compact" data-reveal>
          <p className="eyebrow">Core expertise</p>
          <h2>Built across the whole operational surface.</h2>
        </div>

        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, number, title, copy }, i) => (
            <article className="capability" key={title} data-reveal data-spotlight style={delay(i * 110)}>
              <div className="capability-icon"><Icon aria-hidden="true" /></div>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="experience section-shell" id="experience">
        <div className="section-intro compact" data-reveal>
          <p className="eyebrow">Experience + education</p>
          <h2>Evaluation rigor meets backend ownership.</h2>
        </div>

        <div className="experience-grid">
          <div className="timeline">
            <article className="timeline-item" data-reveal>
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

            <article className="timeline-item" data-reveal>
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

            <article className="timeline-item" data-reveal>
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

          <aside className="education-card" aria-label="Education" data-reveal data-spotlight style={delay(120)}>
            <div className="education-head">
              <span>Academic foundation</span>
              <span>02 programs</span>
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
        <div className="about-title" data-reveal>
          <p className="eyebrow">Profile</p>
          <h2>Engineering with ownership.</h2>
        </div>

        <div className="about-copy" data-reveal style={delay(120)}>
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

      <section className="contact section-shell" data-spotlight>
        <p className="eyebrow" data-reveal>Connect</p>
        <h2 data-reveal style={delay(80)}>Let’s build systems that hold up in production.</h2>
        <div className="contact-links" data-reveal style={delay(160)}>
          <CopyEmail email="ashutosh.kims0@gmail.com" />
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
