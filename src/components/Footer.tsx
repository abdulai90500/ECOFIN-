import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--bg-dark)', color: 'var(--text-light)', padding: '4rem 0 2rem 0' }}>
      <div className="container grid grid-cols-3">
        <div>
          <h3 style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>ECOFIN Sierra Leone</h3>
          <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
            Transforming Africa, one client at a time. Expert consultancy in socio-economic assessment, road safety audit, and RAP implementation.
          </p>
        </div>
        <div>
          <h4 style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link href="/about" style={{ color: '#aaa' }}>About Us</Link></li>
            <li><Link href="/services" style={{ color: '#aaa' }}>Our Services</Link></li>
            <li><Link href="/projects" style={{ color: '#aaa' }}>Experience</Link></li>
            <li><Link href="/contact" style={{ color: '#aaa' }}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Contact Us</h4>
          <address style={{ fontStyle: 'normal', color: '#aaa', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p>1c College Road, Congo Cross<br/>Freetown, Sierra Leone</p>
            <p>Tel: <a href="tel:+23276663575" style={{ color: '#aaa' }}>+232 76 663575</a></p>
            <p>Email: <a href="mailto:ecofinslltd1991@gmail.com" style={{ color: '#aaa' }}>ecofinslltd1991@gmail.com</a></p>
          </address>
        </div>
      </div>
      <div className="container" style={{ borderTop: '1px solid #333', marginTop: '3rem', paddingTop: '1.5rem', textAlign: 'center', color: '#888', fontSize: '0.8rem' }}>
        <p>&copy; {new Date().getFullYear()} Ecofin Sierra Leone Limited. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
