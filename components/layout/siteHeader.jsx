import Link from 'next/link'
const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]


function SiteHeader() {
  return (
    <header className="site-header hero-surface">
      <div className="site-container flex items-center justify-between gap-6">
        <Link className="wordmark" href="/#home" aria-label="Lugar home">LUGAR<span>.</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <Link key={item.href} href={`/${item.href}`}>{item.label}</Link>)}
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Open navigation"><span></span><span></span></summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => <Link key={item.href} href={`/${item.href}`}>{item.label}</Link>)}
          </nav>
        </details>
      </div>
    </header>
  )
}

export default SiteHeader