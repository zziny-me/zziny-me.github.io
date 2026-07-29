export function Footer() {
  return (
    <footer className="border-t border-foreground/10 py-8 print:hidden">
      <div className="container flex flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-sm font-semibold">
          Hyejin Jang<span className="text-primary">.</span>
        </p>
        <p className="text-center text-xs text-muted-foreground md:text-left">
          © {new Date().getFullYear()} Designed around problems, decisions, and outcomes.
        </p>
      </div>
    </footer>
  );
}
