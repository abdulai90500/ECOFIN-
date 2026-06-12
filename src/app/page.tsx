import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const marqueeItems = [
    { year: '2026', text: 'Audit of the Environmental and Social Performance Audit of the Bo-Kenema Rehabilitation and Extension Distribution Project, EDSA, Funded by the AfDB. June 2025.' },
    { year: '2025', text: 'Legal Compliance Audit/Review for Socfin Agricultural Company, Dec 2023-March 2024, funded by Socfin Company.' },
    { year: '2024', text: 'Development of a Transition Road Map for a One-Stop-Shop for the National Investment Board (NIB) funded by UNDP, Oct-Dec 2023.' },
    { year: '2023', text: 'Land Security Assessment Study for the Sierra Leone Rice Agric Industrial Cluster Project Funded by the AFDB August 2023' },
    { year: '2022', text: 'Consultancy Services "Market Studies/Research" for Sierra Leone Regional Rice Value Chain Project, Ministry of Agriculture and Forestry, Funded by the Islamic Development Bank, Nov 2022 – Jan 2023.' },
    { year: '2026', text: 'Monitoring of Project Impacts (Resettlement Action Plan, Freetown Distribution System Rehabilitation Work) for EDSA funded by the World Bank May-July 2022' },
    { year: '2025', text: 'Development/Formulation of An Inclusive Post-Secondary Education Policy for the Ministry of Technical and Higher Education, funded by the EU, May-July 2022.' },
    { year: '2024', text: 'End of Project Evaluation of the Adolescent Girls Empowerment Protection Project for International Rescue Committee (IRC) funded by the Irish Aid.' },
    { year: '2023', text: 'Gender Responsive Socio-Economic/Livelihood Assessment of Slum Communities of Cockle Bay and Kolleh Town for CARE Sierra Leone' },
    { year: '2022', text: 'Technical Compliance Audit of the TRANSCO CLSG interconnections power line project Resettlement Action Plan Implementation in Sierra Leone funded by the World Bank, AfDB, and German Bank.' },
    { year: '2026', text: 'Conducting Feasibility Studies and Detailed Engineering Design on Strategic Roads in Sierra Leone (Sefadu to Kainkordu to Guinean Border Road 77KM)' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={{ position: 'relative', minHeight: '80vh', display: 'flex', alignItems: 'center', color: 'var(--text-light)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: -2 }}>
          <Image src="/images/hero.png" alt="ECOFIN Professionals Meeting" fill style={{ objectFit: 'cover' }} priority />
        </div>
        <div style={{ position: 'absolute', inset: 0, zIndex: -1, background: 'linear-gradient(90deg, rgba(1,3,117,0.95) 0%, rgba(1,3,117,0.75) 100%)' }}></div>
        <div className="container animate-fade-in" style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', maxWidth: '800px' }}>
            Transforming Africa,<br/>One Client at a Time.
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px', opacity: 0.9 }}>
            Providing high quality multi-disciplinary consultancy services in development and integrated social services in Sierra Leone and the Africa Region.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link href="/services" className="btn btn-primary">
              Explore Services
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ borderColor: 'var(--secondary)', color: 'var(--secondary)' }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="marquee-container">
        <div className="marquee-content">
          {marqueeItems.map((item, i) => (
            <div key={i} className="marquee-item"><span className="marquee-year">{item.year}</span> {item.text}</div>
          ))}
          {/* Duplicate for seamless loop */}
          {marqueeItems.map((item, i) => (
            <div key={`dup-${i}`} className="marquee-item"><span className="marquee-year">{item.year}</span> {item.text}</div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section className="section section-bg">
        <div className="container grid grid-cols-2" style={{ alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)' }}>Who We Are</h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
              Ecofin Sierra Leone Limited was established in 1991 to provide consultancy services in acceptable, practical advisory and research services in development-oriented areas.
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <span style={{ color: 'var(--accent)', fontSize: '1.5rem', lineHeight: 1 }}>✔</span>
                <div>
                  <strong style={{ display: 'block', color: 'var(--text-main)' }}>Our Mission</strong>
                  <span style={{ color: 'var(--text-muted)' }}>To provide high quality multi-disciplinary services in development and integrated social services.</span>
                </div>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <span style={{ color: 'var(--accent)', fontSize: '1.5rem', lineHeight: 1 }}>✔</span>
                <div>
                  <strong style={{ display: 'block', color: 'var(--text-main)' }}>Our Vision</strong>
                  <span style={{ color: 'var(--text-muted)' }}>To be recognized as the premier consulting firm and centre of excellence delivering world-class solutions.</span>
                </div>
              </li>
            </ul>
            <Link href="/about" className="btn btn-outline">Read More About Us</Link>
          </div>
          <div style={{ position: 'relative', height: '500px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
             <Image src="/images/services.png" alt="About ECOFIN" fill style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)' }}>Our Core Expertise</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>We offer a wide range of specialized services to meet the complex needs of development projects across the region.</p>
          </div>
          <div className="grid grid-cols-3">
            {[
              { title: 'Research & Assessment', desc: 'Socio-economic and Environmental impact assessments.' },
              { title: 'Project Management', desc: 'End-to-end project development, implementation, and M&E.' },
              { title: 'RAP Implementation', desc: 'Preparation and formulation of Resettlement Action Plans.' },
              { title: 'Financial Management', desc: 'Expertise in public sector analysis and institutional reforms.' },
              { title: 'Engineering Studies', desc: 'Roads safety audits, technical audits, and pre-feasibility studies.' },
              { title: 'Social Development', desc: 'Gender development, poverty alleviation, and citizen engagement.' },
            ].map((service, i) => (
              <div key={i} className="card" style={{ borderTop: '4px solid var(--secondary)' }}>
                <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>{service.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
             <Link href="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="section section-bg" style={{ borderTop: '1px solid var(--bg-offset)' }}>
        <div className="container" style={{ overflow: 'hidden' }}>
          <h2 className="text-center" style={{ fontSize: '2.5rem', color: 'var(--primary-dark)', marginBottom: '3rem' }}>Trusted by Leading Organizations</h2>
          <div className="marquee-container" style={{ background: 'transparent', padding: 0 }}>
            <div className="marquee-content" style={{ animationDuration: '30s' }}>
              {[
                { name: 'EDSA', logo: '/logos/logo1.png' },
                { name: 'AfDB', logo: '/logos/logo2.png' },
                { name: 'Socfin Agricultural', logo: '/logos/logo7.png' },
                { name: 'UNDP', logo: '/logos/logo3.png' },
                { name: 'Islamic Development Bank', logo: '/logos/logo6.png' },
                { name: 'GovSL', logo: '/logos/logo4.png' },
                { name: 'World Bank', logo: '/logos/logo5.png' },
                // Duplicate for seamless loop
                { name: 'EDSA', logo: '/logos/logo1.png' },
                { name: 'AfDB', logo: '/logos/logo2.png' },
                { name: 'Socfin Agricultural', logo: '/logos/logo7.png' },
                { name: 'UNDP', logo: '/logos/logo3.png' },
                { name: 'Islamic Development Bank', logo: '/logos/logo6.png' },
                { name: 'GovSL', logo: '/logos/logo4.png' },
                { name: 'World Bank', logo: '/logos/logo5.png' }
              ].map((client, i) => (
                <div key={i} className="marquee-item" style={{ paddingRight: '2rem' }}>
                  <div style={{ 
                    padding: client.logo ? '0.5rem' : '1.5rem 2rem', 
                    backgroundColor: 'var(--bg-main)', 
                    borderRadius: 'var(--radius-md)', 
                    fontWeight: 700, 
                    color: 'var(--primary-dark)',
                    fontSize: '1.1rem',
                    boxShadow: 'var(--shadow-sm)',
                    border: '2px solid var(--primary-light)',
                    textAlign: 'center',
                    minWidth: '180px',
                    height: '100px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {client.logo ? (
                      <Image src={client.logo} alt={client.name} width={130} height={80} style={{ objectFit: 'contain' }} />
                    ) : (
                      client.name
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'var(--primary-dark)', color: 'var(--text-light)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to Transform Your Project?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>Partner with us for world-class, socially and environmentally sensitive solutions.</p>
          <Link href="/contact" className="btn" style={{ backgroundColor: 'var(--accent)', color: 'white' }}>
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
