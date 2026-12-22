import { useState } from 'react';
import { projects } from '../data/site.js';
import ProjectCover from './ProjectCover.jsx';
import ProjectModal from './ProjectModal.jsx';

export default function Projects({ t }) {
  const [showAll, setShowAll] = useState(true);
  const [openId, setOpenId] = useState(null);
  const p = t.projects;
  const visible = showAll ? projects : projects.slice(0, 3);
  const opened = projects.find((item) => item.id === openId);

  return (
    <section id="projects" aria-labelledby="projects-title" className="panel on-dark bg-panel text-white">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 id="projects-title" className="text-2xl font-bold sm:text-3xl">{p.title}</h2>
        <button type="button" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} aria-controls="projects-grid" className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold hover:border-lime hover:text-lime">
          {showAll ? p.showLess : p.viewAll}
        </button>
      </div>

      <ul id="projects-grid" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => {
          const text = p.items[project.id];
          const external = project.demo || project.bot || project.repo;
          const externalLabel = project.demo ? p.demo : project.bot ? p.bot : p.repo;
          return (
            <li key={project.id} data-reveal className="flex">
              <article className="flex w-full flex-col overflow-hidden rounded-2xl bg-ink">
                <button type="button" onClick={() => setOpenId(project.id)} aria-label={`${project.title} — ${p.details}`} className="block w-full focus-visible:-outline-offset-4!">
                  <ProjectCover project={project} subtitle={text.subtitle} />
                </button>
                <div className="flex flex-1 flex-col items-start gap-3 p-5">
                  <span className="rounded-full border border-white/25 px-3 py-0.5 text-xs">{text.badge}</span>
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="text-sm text-zinc-400">{text.short}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((tag) => (
                      <li key={tag} className="rounded-md bg-white/10 px-2 py-0.5 text-xs text-zinc-200">{tag}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-2 pt-1 font-bold">
                    <button type="button" onClick={() => setOpenId(project.id)} aria-label={`${p.details}: ${project.title}`} className="py-1 text-lime hover:underline">
                      {p.details} →
                    </button>
                    {external && (
                      <a href={external} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-3 py-1 text-xs hover:border-lime hover:text-lime">
                        {externalLabel} ↗<span className="sr-only"> — {project.title} ({t.a11y.newTab})</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      {opened && <ProjectModal t={t} project={opened} onClose={() => setOpenId(null)} />}
    </section>
  );
}
