import { coreTech, skillGroups } from '../data/site.js';
import Row from './Row.jsx';

/** Binafsha panel: yo'nalish bosqichlari, ko'nikmalar va texnologiyalar. */
export default function Experience({ t }) {
  return (
    <section className="panel on-dark relative isolate space-y-12 overflow-hidden bg-violet pb-20! text-white">
      <div aria-hidden="true" className="absolute -bottom-64 -right-52 -z-10 size-96 rounded-full border-[36px] border-lime" />

      <Row title={t.nav.journey} id="journey">
        <p className="mb-6 max-w-2xl text-base text-white/85">{t.journey.sub}</p>
        <ol className="grid gap-x-8 gap-y-8 xl:grid-cols-2">
          {t.journey.steps.map((step) => (
            <li key={step.phase} data-reveal>
              <span className="pill">{step.phase}</span>
              <h3 className="mt-2 text-xl font-bold leading-tight">{step.title}</h3>
              <p className="text-sm font-semibold">{step.category}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/80">{step.desc}</p>
            </li>
          ))}
        </ol>
      </Row>

      <Row title={t.nav.skills} id="skills">
        <ul className="grid gap-x-8 gap-y-7 xl:grid-cols-2">
          {skillGroups.map((items, i) => (
            <li key={items[0]} data-reveal>
              <h3 className="text-xl font-bold leading-tight">{t.skills.categories[i].title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/80">{t.skills.categories[i].desc}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="pill">{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Row>

      <div data-reveal>
        <Row title={t.about.details.stack}>
          <ul className="flex flex-wrap gap-3">
            {coreTech.map((name) => (
              <li key={name} className="rounded-xl bg-white px-4 py-2 font-bold text-violet">
                {name}
              </li>
            ))}
          </ul>
        </Row>
      </div>
    </section>
  );
}
