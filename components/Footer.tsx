import Link from 'next/link';

const links = [
  { href: '/blog', label: 'Blog' },
  { href: '/books', label: 'Books' },
  { href: '/translations', label: 'Translations' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
];

const outbound = [
  { href: 'https://github.com/kesava', label: 'GitHub' },
  { href: 'https://twitter.com/kesava', label: 'Twitter' },
  { href: 'https://linkedin.com/in/kesava', label: 'LinkedIn' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="k-footer" style={{ marginTop: 'var(--k-section)' }}>
      <div className="k-wrap" style={{ padding: '56px var(--k-gutter) 32px' }}>
        <p lang="te" className="k-te" style={{ fontSize: 20, color: '#D8C79C', margin: 0 }}>
          నమస్కారం
        </p>
        <p className="k-serif" style={{ fontSize: 48, lineHeight: 1.1, margin: '8px 0 32px' }}>
          Thanks for reading.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 40px', fontSize: 15 }}>
          <nav aria-label="Footer" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 28px' }}>
            {links.map((l) => (
              <Link key={l.href} href={l.href} style={{ padding: '10px 0' }}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 28px' }}>
            {outbound.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '10px 0' }}
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
        <p className="k-meta" style={{ color: '#D8C79C', marginTop: 24 }}>
          © {currentYear} Kesava Mallela
        </p>
      </div>
    </footer>
  );
}
