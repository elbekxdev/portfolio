import { useEffect, useRef } from 'react';
import ProjectCover from './ProjectCover.jsx';

function Block({ title, children }) {
  return (
    <section>
      <h4 className="pill mb-2">{title}</h4>
      {children}
    </section>
  );
}

/** Native <dialog>: fokus oynada qoladi, Escape yopadi. */
export default function ProjectModal({ t, project, onClose }) {
  const ref = useRef(null);
  const closeRef = useRef(null);
  const p = t.projects;
  const text = p.items[project.id];
  const links = [
    project.demo && ['demo', p.demo],
    project.bot && ['bot', p.bot],
    project.repo && ['repo', p.repo],
  ].filter(Boolean);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    root.style.paddingRight = `${scrollbar}px`;
    if (!dialog.open) dialog.showModal();
    closeRef.current.focus();
    return () => {
      root.style.overflow = '';
      root.style.paddingRight = '';
      if (dialog.open) dialog.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="on-light m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto rounded-[2rem] bg-white p-0 text-ink shadow-2xl"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b-4 border-lime bg-white px-5 py-3 sm:px-7">
        <span className="rounded-full border-2 border-ink px-3 py-0.5 text-xs font-bold">{text.badge}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={p.close} className="flex size-10 items-center justify-center rounded-full bg-ink text-lg text-white hover:bg-violet">
          <span aria-hidden="true">✕</span>
        </button>
      </div>

      <figure>
        <ProjectCover project={project} subtitle={text.subtitle} alt={`${project.title} ${p.shotAlt}`} />
        {text.note && <figcaption className="px-5 pt-2 text-xs text-zinc-600 sm:px-7">{text.note}</figcaption>}
      </figure>

      <div className="space-y-6 p-5 sm:p-7">
        <div>
          <h3 id="modal-title" className="text-3xl font-bold tracking-tight">{project.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-zinc-700">{text.full}</p>
        </div>
        <Block title={p.task}>
          <p className="text-sm leading-relaxed text-zinc-700">{text.task}</p>
        </Block>
        <Block title={p.solution}>
          <p className="text-sm leading-relaxed text-zinc-700">{text.solution}</p>
        </Block>
        <Block title={p.features}>
          <ul className="space-y-1.5">
            {text.features.map((feature) => (
              <li key={feature} className="flex gap-2 text-sm leading-relaxed text-zinc-700">
                <span aria-hidden="true" className="text-violet">➤</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </Block>
        <Block title={p.tech}>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech} className="rounded-xl border-2 border-violet px-3 py-1 text-sm font-bold text-violet">{tech}</li>
            ))}
          </ul>
        </Block>
        <Block title={p.links}>
          {links.length ? (
            <div className="flex flex-wrap gap-3">
              {links.map(([key, label], i) => (
                <a key={key} href={project[key]} target="_blank" rel="noopener noreferrer" className={`rounded-full border-2 px-5 py-2.5 text-sm font-bold ${i ? 'border-ink hover:bg-lime' : 'border-ink bg-ink text-white hover:border-violet hover:bg-violet'}`}>
                  {label} ↗<span className="sr-only"> ({t.a11y.newTab})</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-zinc-600">{p.noLink}</p>
          )}
        </Block>
      </div>
    </dialog>
  );
}
