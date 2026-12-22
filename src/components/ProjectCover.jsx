const tones = {
  violet: ['bg-violet text-white', 'border-lime'],
  lime: ['bg-lime text-ink', 'border-violet'],
};

/** Haqiqiy screenshot bo'lsa uni, bo'lmasa namunaning ranglaridagi muqovani ko'rsatadi. */
export default function ProjectCover({ project, subtitle, alt = '' }) {
  if (project.cover) {
    return <img src={project.cover} alt={alt} loading="lazy" className="block aspect-[2/1] w-full object-cover object-top" />;
  }
  const [colors, ring] = tones[project.tone];
  return (
    <span className={`relative isolate flex aspect-[2/1] w-full flex-col justify-end overflow-hidden p-5 text-left ${colors}`}>
      <span aria-hidden="true" className={`absolute -right-12 -top-16 -z-10 size-44 rounded-full border-[18px] ${ring}`} />
      <span className="text-xs font-semibold">{subtitle}</span>
      <span className="text-2xl font-bold leading-tight tracking-tight">{project.mockTitle}</span>
    </span>
  );
}
