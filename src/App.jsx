import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Code, Briefcase, Award, GraduationCap, ChevronDown, Sparkles, Rocket } from 'lucide-react';

const Portfolio = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [cursorType, setCursorType] = useState('default'); // 'default', 'hover', 'skill', 'click'
  const [terminalText, setTerminalText] = useState('');
  const [showTerminal, setShowTerminal] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [konami, setKonami] = useState([]);
  const [easterEgg, setEasterEgg] = useState(false);
  const [projectFlipped, setProjectFlipped] = useState(new Set());
  const [typingText, setTypingText] = useState('');
  const [visibleSections, setVisibleSections] = useState(new Set());
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);

  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

  useEffect(() => {
    let animationFrameId;
    let rafId;
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Check what element we're hovering over
      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (target) {
        if (target.tagName === 'A' || target.closest('a') || target.classList.contains('cursor-pointer')) {
          setCursorType('hover');
        } else if (target.closest('[data-skill]') || target.hasAttribute('data-skill')) {
          setCursorType('skill');
        } else {
          setCursorType('default');
        }
      }
      
      // Smooth cursor following with easing
      const updateCursor = () => {
        setCursorPosition(prev => {
          const dx = e.clientX - prev.x;
          const dy = e.clientY - prev.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 0.5) {
            return { x: e.clientX, y: e.clientY };
          }
          
          return {
            x: prev.x + dx * 0.15,
            y: prev.y + dy * 0.15
          };
        });
        rafId = requestAnimationFrame(updateCursor);
      };
      updateCursor();
    };
    
    const handleKeyDown = (e) => {
      setKonami(prev => {
        const newKonami = [...prev, e.key].slice(-10);
        if (newKonami.join(',') === konamiCode.join(',')) {
          setEasterEgg(true);
          setTimeout(() => setEasterEgg(false), 5000);
        }
        return newKonami;
      });
    };

    const handleMouseDown = () => {
      setCursorType('click');
    };

    const handleMouseUp = () => {
      // Will be updated by mousemove handler
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particleArray = [];
    const particleCount = 50;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particleArray.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particleArray.length; i++) {
        particleArray[i].update();
        particleArray[i].draw();
        
        for (let j = i + 1; j < particleArray.length; j++) {
          const dx = particleArray[i].x - particleArray[j].x;
          const dy = particleArray[i].y - particleArray[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.2 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particleArray[i].x, particleArray[i].y);
            ctx.lineTo(particleArray[j].x, particleArray[j].y);
            ctx.stroke();
          }
        }
      }
      
      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Terminal animation
  useEffect(() => {
    if (showTerminal) {
      const text = '> Loading Aadit\'s Portfolio...\n> Initializing awesome features...\n> Ready! 🚀';
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setTerminalText(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 30);
      return () => clearInterval(interval);
    }
  }, [showTerminal]);

  const createClickEffect = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('div');
    ripple.className = 'absolute rounded-full bg-blue-400 opacity-50 pointer-events-none';
    ripple.style.width = ripple.style.height = '20px';
    ripple.style.left = `${x - 10}px`;
    ripple.style.top = `${y - 10}px`;
    ripple.style.animation = 'ripple 0.6s ease-out';
    
    e.currentTarget.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  // Magnetic effect for interactive elements
  const handleMagneticMove = (e) => {
    const element = e.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const moveX = x * 0.15;
    const moveY = y * 0.15;
    
    element.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
  };

  const handleMagneticLeave = (e) => {
    e.currentTarget.style.transform = 'translate(0, 0) scale(1)';
  };

  // Typing effect for hero section
  useEffect(() => {
    const texts = [
      'Aspiring Software Engineer',
      'Full-Stack Developer',
      'ML Enthusiast',
      'Problem Solver'
    ];
    let currentTextIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
      const currentText = texts[currentTextIndex];
      
      if (isDeleting) {
        setTypingText(currentText.substring(0, charIndex - 1));
        charIndex--;
      } else {
        setTypingText(currentText.substring(0, charIndex + 1));
        charIndex++;
      }

      if (!isDeleting && charIndex === currentText.length) {
        timeoutId = setTimeout(() => { isDeleting = true; }, 2000);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % texts.length;
      }

      timeoutId = setTimeout(type, isDeleting ? 50 : 100);
    };

    type();
    
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // Scroll-triggered animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          setVisibleSections(prev => new Set([...prev, entry.target.id]));
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach((section, idx) => {
      section.id = `section-${idx}`;
      observer.observe(section);
    });

    return () => {
      sections.forEach(section => observer.unobserve(section));
    };
  }, []);

  const toggleProjectFlip = (idx) => {
    setProjectFlipped(prev => {
      const newSet = new Set(prev);
      if (newSet.has(idx)) {
        newSet.delete(idx);
      } else {
        newSet.add(idx);
      }
      return newSet;
    });
  };

  const experiences = [
    {
      title: "Software Developer Intern",
      company: "Braathe Enterprises",
      location: "Remote, NY",
      period: "Sep 2024 - Jan 2025",
      highlights: [
        "Co-developed full-stack budgeting platform with Next.js, TypeScript, and PostgreSQL",
        "Built personalized financial insights system for 50+ users and businesses",
        "Achieved 99.9% uptime with robust API integrations on Vercel"
      ],
      color: "blue"
    },
    {
      title: "Software Lead and Instructor",
      company: "CPSS Programming Club",
      location: "Brampton, ON",
      period: "June 2023 - June 2025",
      highlights: [
        "Led a team of 8 to organize 150+ participant hackathon, securing $1250+ in sponsorships",
        "Delivered 16 Python and Java workshops for 100+ students",
        "Covered AI and data science topics (PyTorch, Scikit-Learn, NumPy, Pandas)"
      ],
      color: "purple"
    },
    {
      title: "Software Developer",
      company: "Central Peel Model United Nations",
      location: "Brampton, ON",
      period: "April 2023 - June 2024",
      highlights: [
        "Developed user-friendly website serving 1.3k+ visitors, sponsors, or other interested parties",
        "Facilitated 100+ registrations during multiple conferences with zero downtime",
        "Resolved front-end issues (i.e unresposive pages, form glitches) for seamless user experience"
      ],
      color: "green"
    }
  ];

  const projects = [
    {
      name: "Robo Stock  Advisor",
      tech: "TensorFlow, PyTorch, Pandas, NumPy",
      description: "LSTM model for stock price prediction with Monte Carlo portfolio optimization",
      achievements: [
        "Historical performance backtesting and visualization",
        "Multi-currency (USD/CAD) trading automation",
        "Market-matching performance against S&P 500 and TSX Composite"
      ],
      funFact: "This bot could have made you rich... or broke. Past performance doesn't guarantee future results! 📈"
    },
    {
      name: "Chess Application",
      tech: "Java, JFrame, Lichess API, Chesspresso",
      description: "Full-featured chess game with PvP functionality and post-game analysis",
      achievements: [
        "Complete adherence to official chess rules",
        "Integrated FEN/PGN parsing for game analysis",
        "Enhanced gameplay for 100+ players"
      ],
      funFact: "Checkmate in code! Fun fact: The number of possible chess games is greater than atoms in the universe 🌌"
    },
    {
      name: "Astraeus I",
      tech: "Python, MySQL",
      description: "Led a team of 12 to build space habitat structures and resource management system",
      achievements: [
        "Top 5 @ NSS Gerard K. O'Neill",
        "1st place @ Living in a Healthy Space",
        "Led team of 12, beat 29k+ competitors"
      ],
      funFact: "To infinity and beyond! This project literally aimed for the stars 🚀✨"
    }
  ];

  const skills = {
    "Languages": ["Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML/CSS"],
    "Frameworks": ["React", "Node.js", "Next.js", "Tailwind", "Flask", "Vercel"],
    "Tools": ["Git", "Figma", "PostgreSQL", "Excel"],
    "ML/AI": ["TensorFlow", "PyTorch", "Scikit-Learn", "NumPy", "Pandas"]
  };

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden relative">
      <style>{`
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.8); }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        section:not(:first-child) {
          opacity: 0;
        }
        section:first-child {
          opacity: 1;
        }
        * {
          cursor: none !important;
        }
        .custom-cursor {
          position: fixed;
          width: 20px;
          height: 20px;
          border: 2px solid rgba(59, 130, 246, 0.8);
          border-radius: 50%;
          pointer-events: none;
          transform: translate(-50%, -50%);
          transition: width 0.3s, height 0.3s, border-color 0.3s, background 0.3s;
          z-index: 9999;
          mix-blend-mode: difference;
        }
        .custom-cursor.hover {
          width: 40px;
          height: 40px;
          border-color: rgba(59, 130, 246, 1);
          background: rgba(59, 130, 246, 0.1);
        }
        .custom-cursor.skill {
          width: 30px;
          height: 30px;
          border-color: rgba(34, 197, 94, 1);
          background: rgba(34, 197, 94, 0.1);
        }
        .custom-cursor.click {
          width: 15px;
          height: 15px;
          border-color: rgba(168, 85, 247, 1);
          background: rgba(168, 85, 247, 0.3);
        }
        .cursor-dot {
          position: fixed;
          width: 6px;
          height: 6px;
          background: rgba(59, 130, 246, 1);
          border-radius: 50%;
          pointer-events: none;
          transform: translate(-50%, -50%);
          z-index: 10000;
          mix-blend-mode: difference;
        }
      `}</style>

      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />

      <div 
        className="fixed inset-0 opacity-30 pointer-events-none z-0 transition-all duration-300"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.2), transparent 80%)`
        }}
      />

      {/* Custom Cursor */}
      <div 
        ref={cursorRef}
        className={`custom-cursor ${cursorType}`}
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`,
        }}
      />
      <div 
        className="cursor-dot"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />

      {easterEgg && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="text-6xl font-bold animate-pulse">
            🎉 KONAMI CODE ACTIVATED! 🎮
          </div>
        </div>
      )}

      <section className="min-h-screen flex items-center justify-center relative px-6 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 overflow-hidden">
            <h1 
              className="text-7xl md:text-9xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent transition-all hover:scale-110"
              onClick={(e) => {
                createClickEffect(e);
                setShowTerminal(!showTerminal);
              }}
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
              style={{ animation: 'glow 2s ease-in-out infinite' }}
            >
              Aadit Gupta
            </h1>
          </div>
          
          {showTerminal && (
            <div className="bg-black border-2 border-green-500 rounded-lg p-4 mb-8 text-left font-mono text-green-400 max-w-xl mx-auto">
              {terminalText}
              <span className="animate-pulse">|</span>
            </div>
          )}

          <div className="overflow-hidden float-animation">
            <p className="text-2xl md:text-3xl text-gray-300 mb-8 flex items-center justify-center gap-2 min-h-[3rem]">
              <Rocket className="animate-bounce" />
              <span className="relative">
                {typingText}
                <span className="animate-pulse">|</span>
              </span>
              <Sparkles className="animate-spin" style={{ animationDuration: '3s' }} />
            </p>
          </div>
          
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Computing and Financial Management @ University of Waterloo | Building innovative solutions with modern web technologies and machine learning
          </p>
          
          <div className="flex gap-6 justify-center mb-12">
            <a 
              href="mailto:aaditgupta003@gmail.com" 
              className="p-4 bg-blue-600 hover:bg-blue-700 rounded-full transition-all relative group"
              onClick={createClickEffect}
              onMouseMove={(e) => {
                handleMagneticMove(e);
                setCursorType('hover');
              }}
              onMouseLeave={(e) => {
                handleMagneticLeave(e);
                setCursorType('default');
              }}
              style={{ transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)' }}
            >
              <Mail size={28} />
              <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Email Me!
              </span>
            </a>
            <a 
              href="https://linkedin.com/in/aaditgupta" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 bg-blue-600 hover:bg-blue-700 rounded-full transition-all relative group"
              onClick={createClickEffect}
              onMouseMove={(e) => {
                handleMagneticMove(e);
                setCursorType('hover');
              }}
              onMouseLeave={(e) => {
                handleMagneticLeave(e);
                setCursorType('default');
              }}
              style={{ transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)' }}
            >
              <Linkedin size={28} />
              <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Connect!
              </span>
            </a>
            <a 
              href="https://github.com/Aad1t" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 bg-blue-600 hover:bg-blue-700 rounded-full transition-all relative group"
              onClick={createClickEffect}
              onMouseMove={(e) => {
                handleMagneticMove(e);
                setCursorType('hover');
              }}
              onMouseLeave={(e) => {
                handleMagneticLeave(e);
                setCursorType('default');
              }}
              style={{ transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)' }}
            >
              <Github size={28} />
              <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Code!
              </span>
            </a>
          </div>
          
          <ChevronDown 
            className="animate-bounce mx-auto hover:scale-150 transition-transform" 
            size={40}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          />
          <p className="text-sm text-gray-500 mt-4">Scroll Down Below</p>
        </div>
      </section>

      <section className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            <Briefcase className="inline-block mr-4 mb-2" size={48} />
            Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div 
                key={idx}
                className="bg-gray-900 border-2 border-gray-800 rounded-lg p-8 transition-all duration-500 hover:scale-105 cursor-pointer relative overflow-hidden group"
                onClick={createClickEffect}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = exp.color === 'blue' ? '#3b82f6' : exp.color === 'purple' ? '#a855f7' : '#22c55e';
                  e.currentTarget.style.transform = 'scale(1.05) rotate(1deg)';
                  setCursorType('hover');
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#1f2937';
                  e.currentTarget.style.transform = 'scale(1)';
                  setCursorType('default');
                }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-500" />
                
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 relative z-10">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-400 group-hover:text-purple-400 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-xl text-gray-300">{exp.company}</p>
                  </div>
                  <div className="text-gray-400 mt-2 md:mt-0">
                    <p>{exp.period}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>
                <ul className="space-y-2 relative z-10">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="text-gray-400 flex items-start group/item">
                      <span className="text-blue-500 mr-2 group-hover/item:animate-pulse">▹</span>
                      <span className="group-hover/item:text-white transition-colors">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-900/50 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            <Code className="inline-block mr-4 mb-2" size={48} />
            Projects
            <span className="block text-sm text-gray-400 mt-2">Click cards to reveal fun facts!</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div 
                key={idx}
                className="relative h-80 cursor-pointer group"
                style={{ perspective: '1000px' }}
                onClick={() => toggleProjectFlip(idx)}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                <div 
                  className="relative w-full h-full transition-transform duration-700"
                  style={{ 
                    transformStyle: 'preserve-3d',
                    transform: projectFlipped.has(idx) ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  <div 
                    className="absolute w-full h-full bg-black border-2 border-gray-800 rounded-lg p-6 hover:border-purple-500 transition-all group-hover:shadow-2xl group-hover:shadow-purple-500/20"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <h3 className="text-2xl font-bold text-purple-400 mb-3 group-hover:text-pink-400 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-blue-400 mb-4 font-mono">{project.tech}</p>
                    <p className="text-gray-400 mb-4">{project.description}</p>
                    <ul className="space-y-2">
                      {project.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-gray-500 flex items-start">
                          <span className="text-purple-500 mr-2">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                    <p className="absolute bottom-4 right-4 text-xs text-gray-600 animate-pulse">
                      Click to flip! 🔄
                    </p>
                  </div>
                  
                  <div 
                    className="absolute w-full h-full bg-gradient-to-br from-purple-900 to-pink-900 border-2 border-purple-500 rounded-lg p-6 flex items-center justify-center text-center"
                    style={{ 
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    <div>
                      <Sparkles className="mx-auto mb-4 animate-spin" size={40} style={{ animationDuration: '3s' }} />
                      <p className="text-lg font-semibold text-white">
                        {project.funFact}
                      </p>
                      <p className="text-xs text-gray-300 mt-4 animate-pulse">
                        Click again to flip back!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            <Award className="inline-block mr-4 mb-2" size={48} />
            Skills
          </h2>
          <p className="text-center text-gray-400 mb-12">Hover over skills to see them come alive! ✨</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skills).map(([category, items], idx) => (
              <div 
                key={idx}
                className="bg-gray-900 border-2 border-gray-800 rounded-lg p-6 hover:border-green-500 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-green-400 mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <span 
                      key={i}
                      data-skill
                      onMouseEnter={() => {
                        setHoveredSkill(skill);
                        setCursorType('skill');
                      }}
                      onMouseLeave={() => {
                        setHoveredSkill(null);
                        setCursorType('default');
                      }}
                      className="px-3 py-1 rounded-full text-sm transition-all transform hover:scale-125 hover:rotate-3 bg-gray-800 text-gray-300 hover:bg-gradient-to-r hover:from-green-500 hover:to-blue-500 hover:text-white hover:shadow-lg hover:shadow-green-500/50 relative group"
                      style={{
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        zIndex: hoveredSkill === skill ? 10 : 1
                      }}
                    >
                      {skill}
                      {hoveredSkill === skill && (
                        <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                          {skill}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-900/50 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            <GraduationCap className="inline-block mr-4 mb-2" size={48} />
            Education & Achievements
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div 
              className="bg-black border-2 border-gray-800 rounded-lg p-8 hover:border-yellow-500 transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden group"
              onClick={createClickEffect}
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-2xl font-bold text-yellow-400 mb-4 relative z-10">Education</h3>
              <p className="text-xl text-gray-300 mb-2 relative z-10">University of Waterloo</p>
              <p className="text-lg text-blue-400 mb-2 relative z-10">Bachelor of Computing and Financial Management</p>
              <p className="text-gray-400 mb-4 relative z-10">September 2025 - April 2030</p>
              <p className="text-gray-500 relative z-10">UW Reality Labs - Developing hand gestures for VR headsets</p>
            </div>
            <div 
              className="bg-black border-2 border-gray-800 rounded-lg p-8 hover:border-orange-500 transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden group"
              onClick={createClickEffect}
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-2xl font-bold text-orange-400 mb-4 relative z-10">Awards & Recognition</h3>
              <ul className="space-y-2 text-gray-400 relative z-10">
                <li className="flex items-start group/award hover:text-white transition-colors">
                  <span className="text-orange-500 mr-2 text-xl group-hover/award:scale-125 transition-transform inline-block">🏆</span>
                  5+ Finance and Hackathon Wins
                </li>
                <li className="flex items-start group/award hover:text-white transition-colors">
                  <span className="text-orange-500 mr-2 text-xl group-hover/award:scale-125 transition-transform inline-block">🏆</span>
                  6+ Regional Debate/MUN Awards
                </li>
                <li className="flex items-start group/award hover:text-white transition-colors">
                  <span className="text-orange-500 mr-2 text-xl group-hover/award:scale-125 transition-transform inline-block">🏆</span>
                  3+ Math Contest Distinctions
                </li>
                <li className="flex items-start group/award hover:text-white transition-colors">
                  <span className="text-orange-500 mr-2 text-xl group-hover/award:scale-125 transition-transform inline-block">🏆</span>
                  Top 5 @ NSS Gerard K. O'Neill Space Settlement Competition
                </li>
                <li className="flex items-start group/award hover:text-white transition-colors">
                  <span className="text-orange-500 mr-2 text-xl group-hover/award:scale-125 transition-transform inline-block">🏆</span>
                  1st Place @ Living in a Healthy Space Design Competition
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-gray-800 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 mb-4 text-xl">Let's build something amazing together 🚀</p>
          <div className="flex gap-6 justify-center mb-6 flex-wrap">
            <a 
              href="mailto:aaditgupta003@gmail.com" 
              className="text-gray-400 hover:text-blue-400 transition-all hover:scale-110"
            >
              aaditgupta003@gmail.com
            </a>
            <span className="text-gray-600">|</span>
            <a 
              href="tel:647-550-2928" 
              className="text-gray-400 hover:text-blue-400 transition-all hover:scale-110"
            >
              647-550-2928
            </a>
          </div>
          <p className="text-gray-600 text-sm">© 2024 Aadit Gupta. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;