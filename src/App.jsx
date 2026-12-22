import { useEffect } from 'react';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Experience from './components/Experience.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import { dictionaries } from './data/index.js';
import { profile } from './data/site.js';
import { useLanguage } from './hooks/useLanguage.js';
import { useReveal } from './hooks/useReveal.js';

export default function App() {
  const [lang, setLang] = useLanguage();
  const t = dictionaries[lang] ?? dictionaries.uz;
  useReveal();

  useEffect(() => {
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [t]);

  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <a href="#main" className="sr-only z-50 rounded-lg bg-ink px-4 py-2 text-sm font-bold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        {t.a11y.skip}
      </a>
      <Hero t={t} lang={lang} setLang={setLang} />
      <div className="bg-ink px-3 pt-3 lg:hidden" aria-hidden="true">
        <div className="rounded-[2rem] bg-lime px-6 py-4">
          <p className="text-[min(2rem,8vw)] font-bold leading-none tracking-tight">{profile.sideTitle}</p>
          <p className="mt-1 text-sm font-semibold uppercase">{profile.sideSubtitle}</p>
        </div>
      </div>
      <div className="flex bg-ink">
        {/* lime yon sarlavha */}
        <div aria-hidden="true" className="hidden w-32 shrink-0 rounded-tr-[2.5rem] bg-lime lg:block xl:w-44">
          <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
            <div className="rotate-180 whitespace-nowrap [writing-mode:vertical-rl]">
              <p className="text-[min(4.5rem,8vh)] font-bold leading-none tracking-tight">{profile.sideTitle}</p>
              <p className="mr-3 text-base font-semibold uppercase">{profile.sideSubtitle}</p>
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-1 p-3 sm:p-6">
          <main id="main" className="space-y-5">
            <About t={t} />
            <Experience t={t} />
            <Projects t={t} />
          </main>
          <Contact t={t} />
        </div>
      </div>
    </div>
  );
}
