import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      role: 'Corporate Outreach & Business Development Associate',
      company: 'Bennett University TPO',
      date: 'Dec 2025 – Present',
      points: [
        'Negotiated engagement terms and hiring slots with 75+ HR professionals, aligning corporate needs with university talent cycles.',
        'Centralized and digitized recruiter pipelines using automated tracking, accelerating follow-up efficiency by 40%.',
        'Cultivated high-value partnerships and advocated for the 2027 batch to maximize placement yields and stakeholder satisfaction.',
        'Presented progress reports to senior leadership, identifying bottlenecks in the onboarding and recruitment lifecycle.'
      ]
    },
    {
      role: 'Operations & Execution Lead',
      company: 'Mobilon (Technical Club)',
      date: 'Nov 2023 – Aug 2024',
      points: [
        'Orchestrated logistics and supervised real-time operations for large-scale technical summits under strict deadlines.',
        'Mediated cross-functional communications between design and tech teams to boost execution speed and participant engagement.'
      ]
    }
  ];

  return (
    <section id="experience" style={{ backgroundColor: 'var(--section-bg-3)', position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Experience.</h2>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              style={{
                position: 'relative',
                paddingLeft: '2rem',
                borderLeft: '2px solid var(--accent-color)'
              }}
            >
              <div style={{
                position: 'absolute',
                left: '-7px',
                top: 0,
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: 'var(--text-primary)',
                border: '2px solid var(--bg-color)'
              }} />
              
              <h3 style={{ fontSize: '1.4rem', fontWeight: 500, color: 'var(--text-primary)' }}>{exp.role}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--accent-hover)' }}>{exp.company}</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{exp.date}</span>
              </div>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
