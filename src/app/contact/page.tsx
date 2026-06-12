export default function Contact() {
  return (
    <div>
      <section className="section text-center section-bg" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', color: 'var(--primary-dark)', marginBottom: '1rem' }}>Get In Touch</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
            Reach out to Ecofin Sierra Leone Limited for world-class consultancy services. We are ready to assist you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          
          {/* Contact Details */}
          <div>
            <h2 style={{ color: 'var(--primary)', marginBottom: '2rem', textAlign: 'center' }}>Contact Information</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.5rem', flexShrink: 0 }}>📍</div>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem', color: 'var(--text-main)' }}>Office Address</h4>
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>1c College Road, Congo Cross<br/>Freetown, Sierra Leone</p>
                </div>
              </div>

              <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.5rem', flexShrink: 0 }}>📞</div>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem', color: 'var(--text-main)' }}>Phone Number</h4>
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>076-663-575<br/>+232 76 663575</p>
                </div>
              </div>

              <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.5rem', flexShrink: 0 }}>✉️</div>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem', color: 'var(--text-main)' }}>Email Address</h4>
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>ecofinslltd1991@gmail.com<br/>laycoms2006@yahoo.com</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
