import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" style={{ backgroundColor: 'var(--section-bg-2)', position: 'relative' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <h2 className="section-title">About Me.</h2>
          
          <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p>
              I am a pre-final year B.Tech Computer Science undergraduate with hands-on experience building full-stack applications, backend systems, and structured data workflows. I have a strong foundation in data structures, algorithms, and software engineering principles.
            </p>
            <p>
              Comfortable working in high-ambiguity environments, I thrive on taking ownership, learning fast, and ensuring structured execution. My dual passion for development and product management drives me to build solutions that are not only technically sound but also deliver real user value.
            </p>
            <div style={{
              padding: '2rem',
              backgroundColor: 'rgba(255, 255, 255, 0.5)',
              borderRadius: '16px',
              border: '1px solid var(--border-color)',
              marginTop: '1rem'
            }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '1rem', fontWeight: 500 }}>Quality & Testing Focus</h3>
              <p style={{ fontSize: '1rem' }}>
                Beyond coding, I have hands-on experience in manual testing, API validation, and end-to-end workflow testing. I focus heavily on identifying edge cases, validating system behavior, and writing structured, reproducible bug reports. I am highly experienced in authentication testing, REST APIs, and database validation.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
