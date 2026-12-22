import { languages } from '../data/index.js';
import { profile, sections } from '../data/site.js';

const box = 'inline-block rounded-xl px-3';

export default function Hero({ t, lang, setLang }) {
  const h = t.hero;
  // qaysi qator lime qutida turishi tilga qarab o'zgaradi (data/*.js: accent)
  const line = (n) =>
    h.accent === n ? <span className={`${box} bg-lime shadow-[0_0_30px_var(--color-lime)]`}>{h[`line${n}`]}</span> : h[`line${n}`];

  return (
    <header className="relative isolate overflow-hidden">
      {/* fondagi qalin halqalar, chetlardan qirqilgan */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -left-48 -top-40 hidden size-[34rem] rounded-full border-[52px] border-lime lg:block" />
        <div className="absolute -bottom-24 -left-40 size-[26rem] rounded-full border-[36px] border-violet lg:-left-64 lg:bottom-auto lg:top-12 lg:size-[42rem] lg:border-[52px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* yuqori burchaklardagi kichik yozuvlar: brend va menyu */}
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 py-5 text-xs font-bold uppercase">
          <a href="#main" className="py-1 leading-tight">
            {profile.brand}
            <span className="block">Web portfolio</span>
          </a>

          <div role="group" aria-label={t.a11y.language} className="flex rounded-full border-2 border-ink bg-white p-0.5 md:order-3">
            {languages.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`rounded-full px-3 py-1.5 font-bold uppercase ${lang === code ? 'bg-ink text-white' : 'hover:bg-lime'}`}
              >
                {code}
              </button>
            ))}
          </div>

          <nav aria-label={t.a11y.mainNav} className="flex w-full flex-wrap justify-between gap-x-3 gap-y-1 md:order-2 md:ml-auto md:w-auto md:justify-end md:gap-x-6">
            {sections.map((id) => (
              <a key={id} href={`#${id}`} className="whitespace-nowrap py-2 hover:text-violet">
                {t.nav[id]}
              </a>
            ))}
          </nav>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
          {/* surat qora qismning boshida "turadi" */}
          <div className="order-2 mx-auto w-full max-w-[18rem] self-end sm:max-w-sm lg:order-1 lg:max-w-none">
            <div className="overflow-hidden rounded-t-[3rem] border-x-[6px] border-t-[6px] border-white shadow-[0_0_45px_rgb(0_0_0/0.22)]">
              <img src={profile.photo} alt={profile.name} width="960" height="1280" fetchPriority="high" className="block aspect-[5/6] w-full object-cover object-top" />
            </div>
          </div>

          <div className="order-1 min-w-0 pt-2 lg:order-2 lg:self-center lg:pb-10">
            <span className="inline-block -rotate-6 rounded-lg bg-lime px-3 py-1 text-2xl font-bold shadow-[0_0_24px_var(--color-lime)] sm:text-3xl">
              {h.hello}
            </span>
            <h1 className="mt-4 text-[min(2.25rem,8.4vw)] font-bold leading-[1.22] tracking-tight sm:text-5xl sm:leading-[1.18] xl:text-[3.5rem] xl:leading-[1.18]">
              <span className="block">
                {h.iam} <span className={`${box} bg-violet text-white`}>{h.name}</span>,
              </span>
              <span className="block">{line(2)}</span>
              <span className="block">
                {line(3)}{' '}
                <span className={`${box} -rotate-6 bg-violet text-[0.72em] text-white shadow-[0_0_26px_rgb(90_34_230/0.6)]`}>React</span>
              </span>
              <span className="block">
                {line(4)}
                <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-3 inline-block size-[0.6em] fill-violet drop-shadow-[0_0_8px_rgb(90_34_230/0.55)]">
                  <path d="M3 2l19 9.5-8.2 2.3L9.5 22z" />
                </svg>
              </span>
            </h1>

            <div className="mt-6 flex max-w-xl items-start gap-3">
              <span aria-hidden="true" className="size-14 shrink-0 overflow-hidden rounded-full border-[3px] border-lime bg-white">
                <img src={profile.photo} alt="" className="h-full w-full scale-150 object-cover object-top" />
              </span>
              <p className="text-sm leading-relaxed text-zinc-700">{h.subtitle}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pb-2">
              <a href="#contact" className="rounded-full bg-ink px-6 py-3 font-bold text-white hover:bg-violet">
                {h.contactMe}
              </a>
              <a href="#projects" className="rounded-full border-2 border-ink bg-white px-6 py-3 font-bold hover:bg-lime">
                {h.viewProjects} ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
