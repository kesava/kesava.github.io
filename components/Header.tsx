import Link from 'next/link';

const navLinks = [
  { href: '/blog', label: 'Blog' },
  { href: '/books', label: 'Books' },
  { href: '/translations', label: 'Translations' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  return (
    <div className="k-wrap w-full">
      <header className="k-header">
        <Link
          href="/"
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 12 }}
        >
          <span style={{ font: '500 24px/1 var(--k-serif)' }}>Kesava Mallela</span>
          <span lang="te" className="k-te" style={{ fontSize: 16, color: 'var(--k-ink-3)' }}>
            కేశవ
          </span>
        </Link>
        <nav aria-label="Primary" className="k-nav">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </header>
    </div>
  );
}
