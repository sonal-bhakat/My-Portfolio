import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" style={{ backgroundColor: 'var(--section-bg-2)', paddingBottom: '4rem' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            textAlign: 'center',
            padding: '4rem 2rem',
            backgroundColor: 'var(--card-bg)',
            borderRadius: '24px',
            border: '1px solid var(--border-color)'
          }}
        >
          <h2 style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>Let's Connect.</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
            Whether it's a product role, a tech discussion, or a new opportunity, my inbox is always open. Let's build something amazing together.
          </p>
          
          <a href="mailto:sonalbhakat10@gmail.com" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem', marginBottom: '3rem' }}>
            <Mail size={20} /> Say Hello
          </a>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
            <a href="https://www.linkedin.com/in/sonal-bhakat-b60710294/" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <FaLinkedin size={24} />
            </a>
            <a href="https://github.com/sonal-bhakat" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <FaGithub size={24} />
            </a>
          </div>
        </motion.div>
        
        <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <p>Designed & Built by Sonal Bhakat</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
