import Image from 'next/image';

export default function Services() {
  const servicesList = [
    'Research & Socio-Economic Impacts Assessment',
    'Technical Audit of Projects & Roads Safety Audit',
    'Project Development and its Implementation',
    'Monitoring and Evaluation of Project Impacts',
    'Preparation/Formulation of Resettlement Action Plan (RAP) and its Implementation',
    'Environmental and Social Impacts Assessment',
    'Pre-and Detailed Feasibility Studies on Roads, Water and Energy',
    'Energy Studies & Environmental Engineering',
    'Management Consultancy & Financial Management',
    'Public Sector Analysis & Institutional Reforms',
    'Project Appraisal & Project Completion',
    'Gender Development and Poverty Alleviation Studies',
    'Advocacy & Citizen Engagement',
    'Development of Academic Curriculum',
    'Architectural & IT Support Services',
    'Project Management and Supervision',
    'Water Supply and Sanitation',
    'Transportation Studies (Engineering)'
  ];

  return (
    <div>
      <section className="section section-bg text-center" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', color: 'var(--primary-dark)', marginBottom: '1rem' }}>Our Services</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
            We provide a comprehensive suite of multi-disciplinary consultancy services to support sustainable development in Sierra Leone and the Africa Region.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-cols-2" style={{ alignItems: 'center' }}>
          <div style={{ position: 'relative', height: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
            <Image src="/images/services.png" alt="Our Services" fill style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Comprehensive Expertise</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Ecofin SL Limited provides and maintains a strong Backstopping Support Service for all its projects. The firm has a wealth of experiences in the use of research tools like Kobo collect, STATA, SPSS, CS-Pro, Epi-Info etc.
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {servicesList.slice(0, 8).map((service, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span style={{ color: 'var(--accent)' }}>✔</span>
                  <span style={{ color: 'var(--text-main)' }}>{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-bg">
        <div className="container">
          <h2 className="text-center" style={{ color: 'var(--primary-dark)', marginBottom: '3rem' }}>Full Service Directory</h2>
          <div className="grid grid-cols-3">
            {servicesList.map((service, i) => (
              <div key={i} className="card text-center" style={{ padding: '1.5rem' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--primary-light)', borderRadius: '50%', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                  {i + 1}
                </div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}>{service}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
