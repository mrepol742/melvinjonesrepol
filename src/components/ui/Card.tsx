export default function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-md border border-stone-300 bg-stone-50 p-6 shadow-[2px_2px_0_0_rgba(120,113,108,0.14)] transition-colors duration-200 dark:border-white/15 dark:bg-white/[0.03] dark:shadow-none ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
