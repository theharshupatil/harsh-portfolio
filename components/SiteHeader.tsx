import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link aria-label="Harshvardhan Patil, home" className="site-mark" href="/">
        HP<span>/28</span>
      </Link>
      <nav aria-label="Main navigation" className="site-nav">
        <Link href="/#work">Work</Link>
        <Link href="/#timeline">Timeline</Link>
        <Link href="/resume">Résumé</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
