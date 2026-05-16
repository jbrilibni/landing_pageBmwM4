export default function FooterSection() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <h3>BMW <span>M4</span></h3>
          <p>
            The ultimate expression of BMW M performance. Built for those who
            demand extraordinary performance with everyday usability.
          </p>
          <div className="footer-social">
            {[
              { label: 'IG', icon: '📸' },
              { label: 'YT', icon: '▶' },
              { label: 'FB', icon: 'f' },
              { label: 'X', icon: '𝕏' },
            ].map((s) => (
              <a key={s.label} href="#" className="social-btn" title={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Models */}
        <div className="footer-col">
          <h4>Models</h4>
          <ul>
            {['M4 Coupe', 'M4 Competition', 'M4 CS', 'M4 CSL', 'M4 Convertible'].map((item) => (
              <li key={item}><a href="#">{item}</a></li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            {['Test Drive', 'Configurator', 'Financing', 'Dealer Locator', 'Aftercare'].map((item) => (
              <li key={item}><a href="#">{item}</a></li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h4>BMW M</h4>
          <ul>
            {['M Heritage', 'M Driver\'s Package', 'BMW M Academy', 'M Motorsport', 'Press'].map((item) => (
              <li key={item}><a href="#">{item}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} <span>BMW AG</span>. All rights reserved.</p>
        <p style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 11, letterSpacing: 2, color: 'rgba(255,255,255,0.15)' }}>
          Designed with ❤️ for performance enthusiasts
        </p>
        <p>
          <a href="#" style={{ color: 'rgba(255,255,255,0.2)', textDecoration: 'none', marginRight: 20 }}>Privacy</a>
          <a href="#" style={{ color: 'rgba(255,255,255,0.2)', textDecoration: 'none' }}>Legal</a>
        </p>
      </div>

      {/* Bottom ambient glow */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: '20%',
        right: '20%',
        height: '200px',
        background: 'radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
    </footer>
  )
}
