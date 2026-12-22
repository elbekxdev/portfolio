import { useState } from 'react';
import { profile, sections } from '../data/site.js';

const empty = { name: '', email: '', subject: '', message: '' };

export default function Contact({ t }) {
  const c = t.contact;
  const f = c.form;
  const [values, setValues] = useState(empty);
  const [sent, setSent] = useState(false);

  const subject = values.subject.trim() || f.mailSubject;
  const body = `${values.message}\n\n${f.mailName}: ${values.name}\n${f.mailEmail}: ${values.email}`;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const update = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setSent(false);
  };
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    window.location.href = mailto;
  };

  const field = (name, type = 'text', props = {}) => {
    const Tag = type === 'textarea' ? 'textarea' : 'input';
    return (
      <label className="block">
        <span className="sr-only">{f[name]}</span>
        <Tag name={name} type={type === 'textarea' ? undefined : type} value={values[name]} onChange={update} placeholder={f[name]} className="field" {...props} />
      </label>
    );
  };

  const contacts = [
    [c.emailTitle, profile.email, `mailto:${profile.email}`],
    [c.ghTitle, profile.githubLabel, profile.github],
  ];

  return (
    <footer id="contact" className="panel on-light mt-5 bg-lime">
      <h2 className="text-3xl font-bold leading-[1.25] tracking-tight sm:text-5xl">
        {c.heading}
        <span className="inline-block -rotate-2 rounded-xl bg-violet px-3 text-white">{c.headingAccent}</span>
      </h2>
      <p className="mt-5 max-w-2xl text-base font-medium">{c.desc}</p>

      <ul className="mt-8 grid gap-4 xl:grid-cols-2">
        {contacts.map(([label, value, href]) => (
          <li key={label}>
            <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="block h-full rounded-2xl bg-ink p-5 text-white transition hover:bg-violet">
              <span className="block text-xs font-bold uppercase text-lime">{label}</span>
              <span className="text-base font-semibold wrap-anywhere sm:text-lg">{value}</span>
            </a>
          </li>
        ))}
      </ul>

      <form onSubmit={submit} className="mt-4 space-y-4 rounded-2xl bg-white p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {field('name', 'text', { required: true, autoComplete: 'name' })}
          {field('email', 'email', { required: true, autoComplete: 'email' })}
        </div>
        {field('subject')}
        {field('message', 'textarea', { required: true, rows: 4, className: 'field resize-y' })}
        <p id="form-note" className="border-l-4 border-violet pl-3 text-sm text-zinc-700">{f.note}</p>
        <button type="submit" aria-describedby="form-note" className="w-full rounded-full bg-ink px-6 py-3 font-bold text-white hover:bg-violet">
          {f.send} ➤
        </button>
        <div role="status">
          {sent && (
            <p className="rounded-xl border-2 border-ink bg-lime/40 px-4 py-2.5 text-sm font-semibold">
              {f.opened}{' '}
              <a id="mailto-fallback" href={mailto} className="underline">{f.retry}</a>.
            </p>
          )}
        </div>
      </form>

      <div className="mt-8 space-y-4 text-sm font-semibold">
        <p className="max-w-2xl">{t.footer.bio}</p>
        <ul aria-label={t.footer.focusTitle} className="flex flex-wrap gap-2">
          {t.footer.focusItems.map((item) => (
            <li key={item} className="rounded-full border-2 border-ink px-3 py-0.5">{item}</li>
          ))}
        </ul>
        <nav aria-label={t.a11y.mainNav} className="flex flex-wrap gap-x-5 gap-y-1">
          {sections.map((id) => (
            <a key={id} href={`#${id}`} className="py-1 underline-offset-4 hover:underline">{t.nav[id]}</a>
          ))}
        </nav>
        <p>
          {t.footer.copyright} {t.footer.built}.
        </p>
      </div>
    </footer>
  );
}
