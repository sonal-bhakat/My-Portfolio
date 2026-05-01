import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'SkillSwap',
      description: 'A React Native mobile application for local skill exchange. Features Firebase authentication, Firestore real-time chat, and a swipe-based matching interface utilizing Reanimated.',
      tech: ['React Native', 'Expo', 'Firebase', 'Reanimated'],
      github: 'https://github.com/sonal-bhakat/skill-swap',
      link: '#'
    },
    {
      title: 'RepTrack',
      description: 'A fitness tracking application to monitor gym progress, workouts, and reps. Designed for a seamless and motivating user experience.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/sonal-bhakat/RepTrack',
      link: '#'
    },
    {
      title: 'E-commerce API',
      description: 'Robust backend REST API for an e-commerce platform. Handles user authentication, product management, and order processing with optimized database queries.',
      tech: ['Node.js', 'Express', 'MySQL', 'REST APIs'],
      github: 'https://github.com/sonal-bhakat/ecommerce-api',
      link: '#'
    },
    {
      title: 'Social Media App',
      description: 'A social networking application enabling users to connect, share posts, and interact in real-time. Focuses on scalable architecture and smooth UI.',
      tech: ['React', 'Node.js', 'Socket.io', 'Database Design'],
      github: 'https://github.com/sonal-bhakat/social-media',
      link: '#'
    }
  ];

  return (
    <section id="projects" style={{ backgroundColor: 'var(--section-bg-4)', position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Selected Projects.</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{
                backgroundColor: 'var(--card-bg)',
                padding: '2rem',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 500, color: 'var(--text-primary)' }}>{project.title}</h3>
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  {project.github !== '#' && (
                    <a href={project.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', opacity: 0.7, transition: 'opacity 0.3s' }} onMouseOver={(e) => e.currentTarget.style.opacity = '1'} onMouseOut={(e) => e.currentTarget.style.opacity = '0.7'}>
                      <FaGithub size={20} />
                    </a>
                  )}
                  {project.link !== '#' && (
                    <a href={project.link} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', opacity: 0.7, transition: 'opacity 0.3s' }} onMouseOver={(e) => e.currentTarget.style.opacity = '1'} onMouseOut={(e) => e.currentTarget.style.opacity = '0.7'}>
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>
                {project.description}
              </p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {project.tech.map((t, i) => (
                  <span key={i} style={{
                    fontSize: '0.8rem',
                    padding: '0.3rem 0.8rem',
                    backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-primary)',
                    borderRadius: '99px',
                    fontWeight: 500
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
