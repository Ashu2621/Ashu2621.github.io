'use client';

import { useState } from 'react';
import type { PointerEvent } from 'react';
import { ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

export type Project = {
  index: string;
  name: string;
  type: string;
  summary: string;
  proof: string[];
  stack: string[];
  href: string;
  demo?: string;
  caseStudy?: string;
  tags: string[];
};

const FILTERS = ['All', 'AI agents', 'Backend', 'Full-stack', 'Infrastructure'] as const;
type Filter = (typeof FILTERS)[number];

function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  card.style.setProperty('--mx', `${x}px`);
  card.style.setProperty('--my', `${y}px`);
  card.style.setProperty('--rx', `${(((y / rect.height) - 0.5) * -5).toFixed(2)}deg`);
  card.style.setProperty('--ry', `${(((x / rect.width) - 0.5) * 5).toFixed(2)}deg`);
}

function resetPointer(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--rx', '0deg');
  event.currentTarget.style.setProperty('--ry', '0deg');
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('All');
  const shown = projects.filter((project) => filter === 'All' || project.tags.includes(filter));
  const total = String(projects.length).padStart(2, '0');

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {FILTERS.map((name) => {
          const count = name === 'All' ? projects.length : projects.filter((p) => p.tags.includes(name)).length;
          return (
            <button
              key={name}
              type="button"
              className="filter-chip"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
              <span>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="projects-list" aria-live="polite">
        {shown.map((project, position) => (
          <article
            className="project-card"
            key={`${filter}-${project.name}`}
            style={{ animationDelay: `${position * 70}ms` }}
            onPointerMove={trackPointer}
            onPointerLeave={resetPointer}
          >
            <div className="project-topline">
              <span>
                {project.index} / {total}
              </span>
              <span>{project.type}</span>
            </div>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <ul className="proof-list" aria-label={`${project.name} engineering proof`}>
              {project.proof.map((item) => (
                <li key={item}>
                  <CheckCircle2 aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="project-bottom">
              <div className="project-stack">
                {project.stack.map((item) => (
                  <Badge variant="outline" key={item}>
                    {item}
                  </Badge>
                ))}
              </div>
              <div className="project-links">
                {project.caseStudy ? (
                  <a className="demo-link" href={project.caseStudy} target="_blank" rel="noreferrer">
                    Case study <ExternalLink aria-hidden="true" />
                  </a>
                ) : null}
                {project.demo ? (
                  <a className="demo-link" href={project.demo} target="_blank" rel="noreferrer">
                    Live <ExternalLink aria-hidden="true" />
                  </a>
                ) : null}
                <a
                  className="repo-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
