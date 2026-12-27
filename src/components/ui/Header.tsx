/** Plain page heading shared by every page except the homepage. */
export default function Header({
  title,
  intro,
  actions,
}: {
  title: React.ReactNode;
  intro: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="page pb-12 pt-32 md:pt-40">
      <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.03em] md:text-6xl">
        {title}
      </h1>
      <p className="muted mt-5 max-w-2xl text-lg leading-8">{intro}</p>
      {actions && (
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
          {actions}
        </div>
      )}
    </header>
  );
}
