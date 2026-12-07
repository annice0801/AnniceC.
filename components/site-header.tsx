import Link from "next/link";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur print:hidden">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="shrink-0 font-serif text-lg font-semibold tracking-tight">
          {site.name}
          <span className="text-accent">.</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-ink-soft sm:gap-6">
          <Link href="/" className="hover:text-ink">能力</Link>
          <Link href="/projects" className="hover:text-ink">作品</Link>
          <Link href="/projects#admin" className="hidden hover:text-ink lg:inline">後台監控</Link>
          <Link href="#contact" className="hidden rounded-full bg-ink px-4 py-1.5 text-paper hover:bg-ink/85 sm:inline">
            聯絡我
          </Link>
        </nav>
      </div>
    </header>
  );
}
