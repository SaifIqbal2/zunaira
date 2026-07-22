import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './index.css';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = document.querySelectorAll('section');
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          setActiveSection(section.getAttribute('id'));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div style={{ position: 'relative' }}>
      
      {/* Background Blobs */}
      <div className="hero-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Navigation */}
      <nav style={{
        position: 'fixed', top: 0, width: '100%', padding: isScrolled ? '0.7rem 5%' : '1rem 5%',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1000,
        background: isScrolled ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.2)',
        boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.05)' : 'none', transition: 'all 0.3s ease'
      }}>
        <div style={{ fontSize: '1.6rem', fontWeight: 800, cursor: 'pointer' }} onClick={() => window.scrollTo(0,0)}>
          <span className="gradient-text">ZJ.</span>
        </div>

        {/* Desktop Nav */}
        <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', alignItems: 'center', margin: 0 }} className="desktop-nav">
          {navLinks.map(link => (
            <li key={link.id}>
              <a href={`#${link.id}`} style={{
                color: activeSection === link.id ? 'var(--primary)' : 'var(--text-muted)',
                textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem',
                transition: 'all 0.3s ease'
              }}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} style={{
          display: 'none', background: 'white', border: '1px solid var(--bg-tertiary)',
          borderRadius: '10px', width: '40px', height: '40px', color: 'var(--text-main)',
          alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 1001,
          boxShadow: 'var(--shadow-sm)'
        }}>
          <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </button>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>

      {/* Hero Section */}
      <section id="home" className="section-padding" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '6rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center', width: '100%' }}>
          <motion.div initial="hidden" animate="visible" variants={fadeIn} style={{ flex: '1 1 500px' }}>
            <h3 style={{ color: 'var(--secondary)', fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Welcome to my portfolio
            </h3>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.2rem', color: 'var(--text-main)' }}>
              Hi, I'm Zunaira <br/><span className="gradient-text">Full Stack Developer</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '500px', lineHeight: 1.7 }}>
              BSCS Graduate specialized in creating beautiful, scalable, and user-centered digital experiences using modern web technologies.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary">
                View Projects <i className="fas fa-arrow-right"></i>
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} style={{ flex: '1 1 350px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div style={{
              width: '320px', height: '320px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
              animation: 'morph 8s ease-in-out infinite', boxShadow: 'var(--shadow-glow)'
            }}>
              <i className="fas fa-code" style={{ fontSize: '100px', color: 'white' }}></i>
            </div>
            
            <div className="glass-card" style={{
              position: 'absolute', top: '5%', right: '-20px', padding: '1rem 1.5rem', 
              display: 'flex', alignItems: 'center', gap: '0.8rem', animation: 'float 5s ease-in-out infinite'
            }}>
              <div style={{ background: 'var(--bg-main)', padding: '0.6rem', borderRadius: '50%', color: 'var(--primary)' }}>
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>BSCS</p>
                <p style={{ fontWeight: 800, color: 'var(--text-main)' }}>3.51 CGPA</p>
              </div>
            </div>

            <div className="glass-card" style={{
              position: 'absolute', bottom: '10%', left: '-20px', padding: '1rem 1.5rem', 
              display: 'flex', alignItems: 'center', gap: '0.8rem', animation: 'float 6s ease-in-out infinite', animationDelay: '1s'
            }}>
              <div style={{ background: 'var(--bg-main)', padding: '0.6rem', borderRadius: '50%', color: 'var(--accent)' }}>
                <i className="fas fa-certificate"></i>
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Corvit</p>
                <p style={{ fontWeight: 800, color: 'var(--text-main)' }}>Certified</p>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-header">
          <h2>About Me</h2>
          <p>Get to know more about my background, passion, and what drives me as a developer.</p>
        </motion.div>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} style={{ flex: '1 1 400px' }}>
             <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--text-main)', lineHeight: 1.3, fontWeight: 800 }}>Creative Problem Solver & Developer</h3>
             <p style={{ color: 'var(--text-muted)', marginBottom: '1.2rem', fontSize: '1rem', lineHeight: 1.8 }}>
              I am a dedicated Computer Science graduate (2025) with a strong foundation in software development and web technologies. My journey in tech is driven by a passion for creating seamless, scalable digital experiences.
             </p>
             <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.8 }}>
              I specialize in building responsive, user-friendly applications utilizing modern JavaScript frameworks, robust backend APIs, and efficient databases. I believe in writing clean, maintainable code and staying ahead with the latest industry trends.
             </p>
             
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1.5rem' }}>
                {[
                  { icon: 'fas fa-project-diagram', value: '10+', label: 'Projects Completed' },
                  { icon: 'fas fa-layer-group', value: '5+', label: 'Tech Stacks' },
                  { icon: 'fas fa-award', value: '100%', label: 'Dedication' }
                ].map(stat => (
                  <div key={stat.label} className="glass-card" style={{ padding: '1.5rem 1rem', textAlign: 'center' }}>
                    <i className={stat.icon} style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '0.8rem' }}></i>
                    <h4 style={{ fontSize: '1.5rem', color: 'var(--text-main)', fontWeight: 800 }}>{stat.value}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{stat.label}</p>
                  </div>
                ))}
             </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} style={{ flex: '1 1 350px', display: 'flex', justifyContent: 'center' }}>
             <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
                <div style={{ position: 'absolute', top: '10px', left: '10px', right: '-10px', bottom: '-10px', border: '3px solid var(--primary-light)', borderRadius: '24px', zIndex: -1 }}></div>
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="About coding" style={{ width: '100%', borderRadius: '24px', boxShadow: 'var(--shadow-md)', objectFit: 'cover', height: '450px' }}/>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding" style={{ background: 'var(--card-bg)' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-header">
          <h2>My Services</h2>
          <p>Providing high-quality solutions to help your business grow and thrive online.</p>
        </motion.div>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {[
            { icon: 'fas fa-desktop', title: 'Frontend Development', desc: 'Building responsive, performant, and interactive user interfaces using React, HTML5, CSS3, and modern CSS frameworks.' },
            { icon: 'fas fa-server', title: 'Backend Development', desc: 'Creating robust server-side applications, RESTful APIs, and database architecture using Node.js, Express, PHP, and MongoDB/MySQL.' },
            { icon: 'fas fa-mobile-alt', title: 'Responsive Design', desc: 'Ensuring your application looks and works flawlessly across all devices, from large desktop screens to mobile phones.' },
            { icon: 'fas fa-database', title: 'Database Management', desc: 'Designing efficient database schemas, writing complex queries, and ensuring data integrity and security.' },
          ].map((service, idx) => (
            <motion.div key={idx} className="glass-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: idx * 0.1 }} style={{ padding: '2.5rem 2rem' }}>
              <div style={{ 
                width: '60px', height: '60px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', 
                borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem',
                color: 'white', fontSize: '1.5rem', boxShadow: 'var(--shadow-sm)'
              }}>
                <i className={service.icon}></i>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-header">
          <h2>Technical Skills</h2>
          <p>The tools and technologies I use to bring ideas to life.</p>
        </motion.div>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { category: 'Frontend', icon: 'fas fa-layer-group', skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
            { category: 'Backend', icon: 'fas fa-server', skills: ['Node.js', 'Express.js', 'Python', 'PHP', 'REST APIs', 'MongoDB', 'MySQL'] },
            { category: 'Tools & Others', icon: 'fas fa-tools', skills: ['Git & GitHub', 'VS Code', 'Figma', 'WordPress', 'Agile', 'UI/UX Design'] }
          ].map((block, idx) => (
            <motion.div key={idx} className="glass-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: idx * 0.1 }} style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <i className={block.icon} style={{ fontSize: '1.5rem', color: 'var(--primary)' }}></i>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{block.category}</h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {block.skills.map(skill => (
                  <span key={skill} style={{ 
                    background: 'var(--bg-tertiary)', color: 'var(--text-main)', padding: '0.5rem 1rem', 
                    borderRadius: '25px', fontSize: '0.85rem', fontWeight: 500, transition: 'all 0.2s ease', cursor: 'default'
                  }} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <style>{`
          .skill-tag:hover { background: var(--primary) !important; color: white !important; transform: translateY(-2px); box-shadow: var(--shadow-sm); }
        `}</style>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-header">
          <h2>Featured Projects</h2>
          <p>A selection of my recent work showcasing my skills and creativity.</p>
        </motion.div>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {[
            { title: 'E-Commerce Website', desc: 'A fully functional e-commerce platform with product catalog, shopping cart, and secure checkout.', tags: ['HTML', 'CSS', 'JS', 'Node.js'], iconClass: 'fas fa-shopping-cart' },
            { title: 'Task Management App', desc: 'A responsive task management application with CRUD operations, authentication, and real-time updates.', tags: ['React', 'Node.js', 'MongoDB'], iconClass: 'fas fa-tasks' },
            { title: 'Weather Dashboard', desc: 'An interactive weather application that fetches real-time data from APIs and displays forecasts.', tags: ['JS', 'API', 'CSS3'], iconClass: 'fas fa-cloud-sun' },
            { title: 'Personal Blog Platform', desc: 'A content management system for blogging with rich text editor, categories, and a comment system.', tags: ['PHP', 'MySQL', 'Bootstrap'], iconClass: 'fas fa-blog' },
          ].map((project, idx) => (
            <motion.div key={project.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: idx * 0.1 }}
              className="glass-card" style={{ overflow: 'hidden' }}>
              <div style={{ height: '200px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', position: 'relative' }}>
                <i className={project.iconClass} style={{ fontSize: '4rem', opacity: 0.9 }}></i>
              </div>
              <div style={{ padding: '1.8rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.8rem', fontWeight: 800 }}>{project.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>{project.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{ background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600 }}>{tag}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '1.2rem' }}>
                  <a href="#" style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }} className="project-link"><i className="fas fa-external-link-alt"></i> Live Demo</a>
                  <a href="#" style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }} className="project-link"><i className="fab fa-github"></i> Source Code</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <style>{`
          .project-link:hover { color: var(--primary) !important; }
        `}</style>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-header">
          <h2>Get In Touch</h2>
          <p>Have a project in mind or want to collaborate? I'd love to hear from you!</p>
        </motion.div>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', fontWeight: 800 }}>Let's Work Together</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>
              I'm currently available for freelance projects, internships, and full-time opportunities. Feel free to reach out via email or phone.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { icon: 'fas fa-phone', label: 'Phone', value: '+92 328 1710468', link: 'tel:+923281710468' },
                { icon: 'fas fa-envelope', label: 'Email', value: 'zunairaameermoazzam@gmail.com', link: 'mailto:zunairaameermoazzam@gmail.com' },
                { icon: 'fas fa-map-marker-alt', label: 'Location', value: 'Pakistan', link: null }
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                  <div style={{ width: '50px', height: '50px', background: 'var(--bg-tertiary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontSize: '1.2rem' }}>
                    <i className={item.icon}></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: 600 }}>{item.label}</h4>
                    {item.link ? (
                      <a href={item.link} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 700, fontSize: '1.05rem' }} className="contact-link">{item.value}</a>
                    ) : (
                      <p style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '1.05rem' }}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="glass-card" style={{ padding: '2.5rem' }}>
            <form onSubmit={e => e.preventDefault()}>
              <div style={{ marginBottom: '1.2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Your Name</label>
                <input type="text" placeholder="Enter your name" style={{ width: '100%', padding: '1rem', border: '1px solid var(--bg-tertiary)', borderRadius: '12px', background: 'var(--bg-main)', fontFamily: 'inherit', fontSize: '0.95rem', outline: 'none' }} className="input-focus" />
              </div>
              <div style={{ marginBottom: '1.2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Your Email</label>
                <input type="email" placeholder="Enter your email" style={{ width: '100%', padding: '1rem', border: '1px solid var(--bg-tertiary)', borderRadius: '12px', background: 'var(--bg-main)', fontFamily: 'inherit', fontSize: '0.95rem', outline: 'none' }} className="input-focus" />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Message</label>
                <textarea placeholder="Write your message here..." style={{ width: '100%', padding: '1rem', border: '1px solid var(--bg-tertiary)', borderRadius: '12px', background: 'var(--bg-main)', fontFamily: 'inherit', fontSize: '0.95rem', minHeight: '120px', resize: 'vertical', outline: 'none' }} className="input-focus"></textarea>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Send Message <i className="fas fa-paper-plane"></i></button>
            </form>
          </motion.div>
        </div>
        <style>{`
          .contact-link:hover { color: var(--primary) !important; }
          .input-focus:focus { border-color: var(--primary) !important; box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1); }
        `}</style>
      </section>

      {/* WhatsApp Floating Button */}
      <a href="https://wa.me/923281710468" target="_blank" rel="noreferrer" style={{
        position: 'fixed', bottom: '30px', right: '30px', width: '60px', height: '60px',
        background: '#25D366', color: 'white', borderRadius: '50%', display: 'flex',
        alignItems: 'center', justifyContent: 'center', fontSize: '30px', zIndex: 9999,
        boxShadow: '0 4px 10px rgba(37, 211, 102, 0.4)', transition: 'all 0.3s ease'
      }} className="whatsapp-float">
        <i className="fab fa-whatsapp"></i>
      </a>

      {/* Footer */}
      <footer style={{ background: 'var(--bg-secondary)', padding: '3rem 5%', textAlign: 'center', borderTop: '1px solid var(--bg-tertiary)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.2rem', marginBottom: '1.5rem' }}>
          {[
            { iconClass: 'fab fa-github', url: '#' },
            { iconClass: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/zuni05' },
            { iconClass: 'fas fa-briefcase', url: 'https://www.fiverr.com/z_uni_am' }, // Fiverr
            { iconClass: 'fab fa-twitter', url: '#' }
          ].map((social, idx) => (
            <a key={idx} href={social.url} target="_blank" rel="noreferrer" style={{
              width: '45px', height: '45px', background: 'white', borderRadius: '50%', display: 'flex',
              alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', textDecoration: 'none',
              boxShadow: 'var(--shadow-sm)', transition: 'all 0.3s ease'
            }} className="social-icon">
              <i className={social.iconClass} style={{ fontSize: '1.2rem' }}></i>
            </a>
          ))}
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>© 2026 Zunaira Javed. All Rights Reserved. Crafted with React.</p>
        <style>{`
          .social-icon:hover { background: var(--primary) !important; color: white !important; transform: translateY(-4px); box-shadow: var(--shadow-md); }
          .whatsapp-float:hover { transform: scale(1.1); box-shadow: 0 6px 15px rgba(37, 211, 102, 0.5); }
        `}</style>
      </footer>
    </div>
  );
}
