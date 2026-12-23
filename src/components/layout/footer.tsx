export function Footer() {
  return (
    <footer className="border-t border-foreground/10 py-8 print:hidden">
      <div className="container flex flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-sm font-semibold">
          zziny<span className="text-primary">.</span>
        </p>
        <p className="text-center text-xs text-muted-foreground md:text-left">
          © {new Date().getFullYear()} Hyejin Jang · Frontend Developer
        </p>
      </div>
    </footer>
  );
}
