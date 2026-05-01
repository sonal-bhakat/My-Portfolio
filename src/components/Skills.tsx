import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Fullstack & Backend',
      skills: ['React.js', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'System Design', 'MySQL', 'Schema Optimization']
    },
    {
      title: 'Management & Tools',
      skills: ['Stakeholder Negotiation', 'Agile/Scrum', 'Git', 'Postman', 'Jira', 'Google Sheets (Advanced)', 'GCP Skills Boost']
    }
  ];

  return (
    <section id="skills" style={{ backgroundColor: 'var(--section-bg-1)', position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Skills.</h2>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <h3 style={{ 
                fontSize: '1.2rem', 
                fontWeight: 400, 
                color: 'var(--text-secondary)',
                marginBottom: '1.5rem',
                borderBottom: '1px solid var(--border-color)',
                paddingBottom: '0.5rem'
              }}>
                {category.title}
              </h3>
              
              <div style={{ padding: '1rem 0' }}>
                <div className="marquee-container">
                  <div className={`marquee-content ${index % 2 === 0 ? "left" : "right"}`}>
                    {/* Render skills twice for seamless loop */}
                    {[...category.skills, ...category.skills, ...category.skills].map((skill, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.05, backgroundColor: 'var(--accent-color)', color: '#fff' }}
                        style={{
                          padding: '0.8rem 1.5rem',
                          margin: '0 0.8rem',
                          backgroundColor: '#FFFFFF',
                          border: '1px solid var(--border-color)',
                          borderRadius: '99px',
                          fontSize: '1.1rem',
                          fontWeight: 500,
                          color: 'var(--text-primary)',
                          cursor: 'default',
                          transition: 'all 0.2s ease',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
                        }}
                      >
                        {skill}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
