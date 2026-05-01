import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';

const Hero = () => {
  // Staggered text animation variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVars: import('framer-motion').Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  };

  return (
    <section 
      style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'relative',
        paddingTop: '5rem',
        overflow: 'hidden'
      }}
    >
      {/* Animated background blurs */}
      <motion.div 
        animate={{ 
          x: [0, 50, -30, 0], 
          y: [0, -50, 20, 0],
          scale: [1, 1.1, 0.9, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'absolute', top: '15%', left: '5%', width: '400px', height: '400px',
          background: 'rgba(249, 168, 186, 0.3)', borderRadius: '50%', filter: 'blur(80px)', zIndex: -1
        }} 
      />
      <motion.div 
        animate={{ 
          x: [0, -60, 40, 0], 
          y: [0, 40, -30, 0],
          scale: [1, 1.2, 0.8, 1]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{
          position: 'absolute', bottom: '5%', right: '10%', width: '350px', height: '350px',
          background: 'rgba(255, 236, 241, 0.7)', borderRadius: '50%', filter: 'blur(60px)', zIndex: -1
        }} 
      />

      <div className="container" style={{ textAlign: 'center', maxWidth: '800px', zIndex: 1 }}>
        <motion.div
          variants={containerVars}
          initial="hidden"
          animate="show"
        >
          <motion.span variants={itemVars} style={{ display: 'inline-block', fontSize: '1.1rem', fontWeight: 600, color: 'var(--accent-color)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Portfolio 2026
          </motion.span>
          
          <motion.h1 variants={itemVars} style={{ 
            fontSize: 'clamp(3.5rem, 8vw, 7rem)', 
            fontWeight: 500, 
            letterSpacing: '-0.04em', 
            margin: '0 0 1.5rem 0',
            lineHeight: 1
          }}>
            Sonal Bhakat
          </motion.h1>
          
          <motion.h2 variants={itemVars} style={{
            fontSize: 'clamp(1.2rem, 3vw, 2.2rem)',
            fontWeight: 300,
            color: 'var(--text-secondary)',
            marginBottom: '3rem',
            lineHeight: 1.4
          }}>
            Software Developer & <br/> Aspiring Product Owner
          </motion.h2>
          
          <motion.div variants={itemVars} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={18} />
            </a>
            <a href="#" className="btn btn-outline" onClick={(e) => e.preventDefault()}>
              Resume <Download size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
