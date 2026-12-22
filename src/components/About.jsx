import { languages } from '../data/index.js';
import { profile, projects, technologies } from '../data/site.js';
import Row from './Row.jsx';

export default function About({ t }) {
  const a = t.about;
  const stats = [
    [projects.length, t.hero.stats.projects],
    [technologies.length, t.hero.stats.tech],
    [languages.length, t.hero.stats.langs],
  ];
  const details = [
    [a.details.name, profile.name],
    [a.details.focus, 'Frontend & AI Web Dev'],
    [a.details.stack, 'React, TypeScript, Tailwind'],
    [a.details.status, a.details.statusVal],
  ];

  return (
    <section id="about" className="panel on-dark space-y-10 bg-panel text-white">
      <div data-reveal>
        <Row title={t.nav.about}>
          <p className="mb-4 text-xl font-bold leading-snug sm:text-2xl">
            {a.heading}
            <span className="text-lime">{a.headingAccent}</span>
          </p>
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-zinc-300">
            <p>{a.desc1}</p>
            <p>{a.desc2}</p>
          </div>
          <dl className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="pill">{label}</dt>
                <dd className="mt-1 text-lg font-semibold text-zinc-200">{value}</dd>
              </div>
            ))}
          </dl>
        </Row>
      </div>

      <dl data-reveal className="grid gap-4 min-[520px]:grid-cols-3">
        {stats.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end rounded-2xl bg-ink p-5">
            <dt className="text-sm text-zinc-400">{label}</dt>
            <dd className="text-4xl font-bold text-lime">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
