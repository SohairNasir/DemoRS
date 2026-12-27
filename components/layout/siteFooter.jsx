function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <a className="wordmark" href="#home">LUGAR<span>.</span></a>
        <p className="body-copy">Thoughtfully built, thoughtfully lived.</p>
        <span className="footer-note">© 2026 Lugar Real Estate</span>
      </div>
    </footer>
  )
}

export default SiteFooter