import Image from 'next/image';

export default function About() {
  const adminStaff = [
    { name: 'Chrispin Pearce', role: 'Managing Director', experience: '20 Years' },
    { name: 'Daphne Eugenia Betts', role: 'Admin/Finance Manager', experience: '5 Years' },
    { name: 'Jamestina Silverlee', role: 'Secretary', experience: '3 Years' },
    { name: 'Alim Koroma', role: 'IT Officer', experience: '6 Years' },
    { name: 'Daniel Koroma', role: 'Office Assistant', experience: '2 Years' },
    { name: 'Aruna Jalloh', role: 'Driver', experience: '1 Year' },
  ];

  const techStaff = [
    { name: 'Shamsu Mustapha (PhD.)', role: 'Transport Economist/Development Economist', experience: '32 Years' },
    { name: 'Ing. Oba F. Jones', role: 'Road Safety Specialist/Traffic & Highways Engineer', experience: '10 Years' },
    { name: 'Adikali Kaba Sesay (PhD.)', role: 'Social Scientist/Development Expert', experience: '9 Years' },
    { name: 'Francis Koroma', role: 'Environmental/Social Safeguards/RAP Expert', experience: '15 Years' },
    { name: 'Faud Yusuf Bangura', role: 'Environmental/Social Safeguards/RAP Expert', experience: '13 Years' },
  ]; // Truncated for display, but representative of the firm's robust technical team.

  return (
    <div>
      <section className="section section-bg text-center" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', color: 'var(--primary-dark)' }}>About ECOFIN Sierra Leone</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
            Established in 1991, we provide premier consulting services for sustainable development.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-cols-2" style={{ alignItems: 'center' }}>
          <div>
            <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Our Background</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Ecofin Sierra Leone Limited was established against the background to provide consultancy services in spheres of acceptable, practical advisory and research services in development oriented areas with particular reference to Research, Road Safety Audit, Project Development and its Implementation, Preparation/Formulation of Resettlement Action Plan (RAP) and its Implementation, Monitoring and Evaluation of Project Impacts, Energy Studies, Socio-economic Assessment, Financial Management, Environmental Impact Assessment, Public Sector Analysis, Project Appraisal, Institutional Reforms, Project Preparation, Gender and Poverty Alleviation Studies, Citizen Engagement and Advocacy.
            </p>
            <p style={{ color: 'var(--text-muted)' }}>
              The firm maintains highly qualified and experienced staff who have previously served in various capacities in state and private entities. Since its establishment, it has undertaken a number of assignments with the World Bank, UNDP, AFDB, DFID, and others.
            </p>
          </div>
          <div style={{ padding: '2rem', background: 'var(--bg-main)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)' }}>
            <h3 style={{ color: 'var(--accent)', marginBottom: '1rem' }}>Our Mission</h3>
            <p style={{ color: 'var(--text-main)', marginBottom: '2rem', fontSize: '1.1rem', fontStyle: 'italic' }}>
              "To provide high quality Multi-disciplinary services in development and integrated social services in Sierra Leone and the Africa Region."
            </p>
            <h3 style={{ color: 'var(--accent)', marginBottom: '1rem' }}>Our Vision</h3>
            <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontStyle: 'italic' }}>
              "To be recognized as the premier consulting firm and centre of excellence delivering world-class, social and environmentally sensitive solutions for sustainable development in Africa."
            </p>
          </div>
        </div>
      </section>

      <section className="section section-bg">
        <div className="container">
          <h2 className="text-center" style={{ color: 'var(--primary-dark)', marginBottom: '3rem' }}>Our Administrative Team</h2>
          <div className="grid grid-cols-3">
            {adminStaff.map((staff, i) => (
              <div key={i} className="card text-center" style={{ padding: '2rem 1rem' }}>
                <h4 style={{ margin: '0 0 0.5rem', color: 'var(--text-main)' }}>{staff.name}</h4>
                <p style={{ margin: '0 0 0.5rem', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600 }}>{staff.role}</p>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Experience: {staff.experience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="text-center" style={{ color: 'var(--primary-dark)', marginBottom: '3rem' }}>Key Technical Personnel</h2>
          <p className="text-center" style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>Our team includes over 30 specialized experts. Here are some of our key associates.</p>
          <div className="grid grid-cols-3">
            {techStaff.map((staff, i) => (
              <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div>
                  <h5 style={{ margin: '0 0 0.25rem', color: 'var(--text-main)' }}>{staff.name}</h5>
                  <p style={{ margin: '0 0 0.25rem', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600 }}>{staff.role}</p>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{staff.experience} exp.</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
