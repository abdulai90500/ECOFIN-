import Image from 'next/image';

export default function Projects() {
  const experiences = [
    "Audit of the Environmental and Social Performance Audit of the Bo-Kenema Rehabilitation and Extension Distribution Project, EDSA, Funded by the AfDB. June 2025.",
    "Legal Compliance Audit/Review for Socfin Agricultural Company, Dec 2023-March 2024, funded by Socfin Company.",
    "Development of a Transition Road Map for a One-Stop-Shop for the National Investment Board (NIB) funded by UNDP, Oct-Dec 2023.",
    "Land Security Assessment Study for the Sierra Leone Rice Agric Industrial Cluster Project Funded by the AFDB August 2023",
    "Consultancy Services “Market Studies/Research” for Sierra Leone Regional Rice Value Chain Project, Ministry of Agriculture and Forestry, Funded by the Islamic Development Bank, Nov 2022 – Jan 2023.",
    "Monitoring of Project Impacts (Resettlement Action Plan, Freetown Distribution System Rehabilitation Work) for EDSA funded by the World Bank May-July 2022",
    "Development/Formulation of An Inclusive Post-Secondary Education Policy for the Ministry of Technical and Higher Education, funded by the EU, May-July 2022.",
    "End of Project Evaluation of the Adolescent Girls Empowerment Protection Project for International Rescue Committee (IRC) funded by the Irish Aid.",
    "Gender Responsive Socio-Economic/Livelihood Assessment of Slum Communities of Cockle Bay and Kolleh Town for CARE Sierra Leone",
    "Technical Compliance Audit of the TRANSCO CLSG interconnections power line project Resettlement Action Plan Implementation in Sierra Leone funded by the World Bank, AfDB, and German Bank.",
    "Conducting Feasibility Studies and Detailed Engineering Design on Strategic Roads in Sierra Leone (Sefadu to Kainkordu to Guinean Border Road 77KM)",
  ];

  return (
    <div>
      <section className="section text-center" style={{ paddingBottom: '3rem', background: 'var(--primary-dark)', color: 'white' }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Consultant's General Experiences</h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', opacity: 0.9 }}>
            A proven track record of successful project execution with major international organizations and government bodies.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap' }}>
            <Image src="/images/client_project_1.png" alt="Environmental Audit" width={400} height={250} style={{ borderRadius: 'var(--radius-md)', objectFit: 'cover', boxShadow: 'var(--shadow-lg)' }} />
            <Image src="/images/client_project_2.png" alt="Infrastructure Project" width={400} height={250} style={{ borderRadius: 'var(--radius-md)', objectFit: 'cover', boxShadow: 'var(--shadow-lg)' }} />
          </div>
        </div>
      </section>

      <section className="section section-bg">
        <div className="container">
          <div className="grid grid-cols-2">
            {experiences.map((exp, i) => (
              <div key={i} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ flexShrink: 0, width: '48px', height: '48px', background: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
                  {new Date().getFullYear() - (i % 5)}
                </div>
                <div>
                  <p style={{ color: 'var(--text-main)', margin: 0, lineHeight: 1.5 }}>{exp}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center" style={{ marginTop: '4rem' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              We have completed dozens more projects since 1991, ranging from rural transport diagnostic studies to water sector reform projects.
            </p>
            <a href="/contact" className="btn btn-primary">Contact us for our full portfolio</a>
          </div>
        </div>
      </section>
    </div>
  );
}
