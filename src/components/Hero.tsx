import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section 
      style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'relative',
        paddingTop: '5rem'
      }}
    >
      {/* Decorative background blurs */}
      <div style={{
        position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px',
        background: 'rgba(214, 203, 183, 0.4)', borderRadius: '50%', filter: 'blur(80px)', zIndex: -1
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '15%', width: '250px', height: '250px',
        background: 'rgba(234, 230, 223, 0.6)', borderRadius: '50%', filter: 'blur(60px)', zIndex: -1
      }} />

      <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-secondary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Portfolio 2026
          </span>
          <h1 style={{ 
            fontSize: 'clamp(3rem, 8vw, 6rem)', 
            fontWeight: 400, 
            letterSpacing: '-0.03em', 
            margin: '1rem 0',
            lineHeight: 1.1
          }}>
            Sonal Bhakat
          </h1>
          <h2 style={{
            fontSize: 'clamp(1.2rem, 3vw, 2rem)',
            fontWeight: 300,
            color: 'var(--text-secondary)',
            marginBottom: '3rem'
          }}>
            Software Developer & <br/> Aspiring Product Owner
          </h2>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={18} />
            </a>
            <a href="#" className="btn btn-outline" onClick={(e) => e.preventDefault()}>
              Resume <Download size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
