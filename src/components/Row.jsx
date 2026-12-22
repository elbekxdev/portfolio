/** Namunadagi ikki ustunli qator: chapda sarlavha, o'ngda mazmun. */
export default function Row({ title, id, children }) {
  return (
    <div id={id} className="grid gap-4 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6">
      <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{title}</h2>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
