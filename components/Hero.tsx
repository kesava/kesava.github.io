import Link from 'next/link';

export default function Hero() {
  return (
    <section className="k-wrap" style={{ padding: '64px var(--k-gutter) 24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
        <div style={{ flex: '1 1 420px' }}>
          <p className="k-eyebrow" style={{ margin: '0 0 16px' }}>
            Staff Engineer · Reader · Translator
          </p>
          <h1 className="k-display">
            Books, Telugu poetry, and the <em>craft</em> of software.
          </h1>
          <p className="k-lede" style={{ margin: '24px 0' }}>
            Essays on what I read, translations of Telugu poems into English, and notes on
            building software.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link
              href="/blog"
              className="k-btn"
              style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', background: 'var(--k-ink)', color: 'var(--k-cotton)' }}
            >
              Read the blog →
            </Link>
            <Link
              href="/about"
              className="k-btn"
              style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
            >
              About me
            </Link>
          </div>
        </div>
        <div className="k-panel k-tessellation" aria-hidden="false" style={{ flex: '1 1 300px' }}>
          <div className="k-cartouche" style={{ textAlign: 'center' }}>
            <div lang="te" className="k-te" style={{ fontSize: 56, fontWeight: 600, lineHeight: 1.3 }}>
              పద్యం
            </div>
            <div className="k-mono" style={{ color: 'var(--k-accent)', fontSize: 13, marginTop: 4 }}>
              padyam
            </div>
            <div
              className="k-meta"
              style={{ borderTop: '1px solid var(--k-rule)', marginTop: 16, paddingTop: 12 }}
            >
              verse, rendered into English
            </div>
          </div>
        </div>
      </div>
      <div className="k-divider" aria-hidden="true" style={{ marginTop: 56 }} />
    </section>
  );
}
