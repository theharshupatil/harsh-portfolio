import Link from "next/link";

const navigation = [
  { href: "/#features", label: "Datasheet" },
  { href: "/projects", label: "App notes" },
  { href: "/resume", label: "Résumé" },
  { href: "/#pinout", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link aria-label="Harshvardhan Patil — home" className="site-mark" href="/">
        <span className="site-mark-chip" aria-hidden="true">
          HP
        </span>
        <span className="site-mark-name">Harshvardhan Patil</span>
      </Link>
      <nav aria-label="Main navigation" className="site-nav">
        {navigation.map((item) => (
          <Link className="site-nav-link" href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
