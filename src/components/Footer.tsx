export function Footer() {
  return (
    <footer className="border-t border-border py-10 mt-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-wrap items-center justify-between gap-3 mono-label">
        <div>
          Built with Next.js, Framer Motion, Tailwind. Designed in the dark.
        </div>
        <div className="flex items-center gap-4">
          <span>v1.0</span>
          <span className="text-muted-2">·</span>
          <span>{new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
