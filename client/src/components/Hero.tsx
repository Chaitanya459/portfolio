import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Linkedin, Mail, ArrowRight, Code, Terminal, Cpu, Database, Server, Cloud, GitBranch, Layers } from 'lucide-react';

const Hero = () => {
  const ref = useRef(null);
  // Reduced parallax effect for better performance
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const socialLinks = [
    { icon: Linkedin, url: 'https://www.linkedin.com/in/ct459/', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:chaitanyatanneeru459@gmail.com', label: 'Email' }
  ];

  const words = ['Full-Stack Software Developer', 'AI Research Enthusiast', 'Distributed Systems Developer'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <section 
      id="home" 
      ref={ref}
      className="min-h-screen flex items-center justify-center pt-20 pb-16 bg-gradient-to-br from-background via-secondary/20 to-background relative overflow-hidden"
    >
      {/* Bottom fade transition - Optimized */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background via-background/70 to-transparent pointer-events-none z-10"
        style={{ willChange: 'opacity' }}
      />
      
      {/* Animated gradient orbs - Optimized */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        style={{ willChange: 'transform' }}
        animate={{
          x: [0, 50, 0],
          y: [0, 25, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
        style={{ willChange: 'transform' }}
        animate={{
          x: [0, -50, 0],
          y: [0, -25, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      <motion.div 
        style={{ y, opacity }}
        className="container max-w-6xl mx-auto relative z-10"
      >
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6 lg:gap-8 items-center">
          {/* Content Section */}
          <motion.div
            className="space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-sm text-primary font-medium">Available for opportunities</span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="block text-foreground">Hi, I'm</span>
              <motion.span
                className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto]"
                animate={{
                  backgroundPosition: ['0% center', '200% center', '0% center'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                Chaitanya Tanneeru
              </motion.span>
            </motion.h1>
            
            <motion.div
              className="text-2xl md:text-3xl font-semibold h-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.span
                key={currentWordIndex}
                className="text-foreground/80"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {words[currentWordIndex]}
              </motion.span>
            </motion.div>

            <motion.p
              className="text-lg text-foreground/70 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Building scalable systems and cloud-native solutions. Currently architecting microservices 
              at UC ITSC with 3+ years of experience in distributed data pipelines.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <motion.a
                href="#contact"
                className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.querySelector('#contact');
                  if (target) {
                    const offsetTop = (target as HTMLElement).offsetTop - 80;
                    window.scrollTo({ 
                      top: offsetTop, 
                      behavior: 'smooth' 
                    });
                  }
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get In Touch
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary to-accent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
              
            </motion.div>

            <motion.div
              className="flex gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-secondary/50 border border-border/50 flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary transition-all backdrop-blur-sm"
                    whileHover={{ scale: 1.1, rotate: 5, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Creative 3D Software Development Animations - Right Side */}
          <motion.div
            className="relative flex justify-center lg:justify-end items-center lg:pr-0"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <motion.div 
              className="relative hidden lg:block"
              style={{ 
                width: '450px', 
                height: '400px', 
                perspective: '1200px', 
                marginLeft: 'auto',
                transformStyle: 'preserve-3d'
              }}
              whileHover={{ 
                scale: 1.15,
                rotateY: 8,
                rotateX: 8,
                z: 50,
              }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 20
              }}
            >
              {/* Spherical Expansion Glow Effect - Only on Hover */}
              <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, hsl(var(--primary) / 0.3), hsl(var(--accent) / 0.2), transparent 70%)',
                  filter: 'blur(50px)',
                  zIndex: -1,
                  transform: 'translateZ(-100px)',
                }}
                initial={{ scale: 0.8, opacity: 0 }}
                whileHover={{ 
                  scale: 2.5, 
                  opacity: 1,
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, hsl(var(--accent) / 0.25), hsl(var(--primary) / 0.15), transparent 60%)',
                  filter: 'blur(60px)',
                  zIndex: -2,
                  transform: 'translateZ(-150px)',
                }}
                initial={{ scale: 0.8, opacity: 0 }}
                whileHover={{ 
                  scale: 3, 
                  opacity: 0.8,
                }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
              />
              
              {/* Spherical Particles on Hover */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    width: '6px',
                    height: '6px',
                    background: i % 2 === 0 
                      ? 'radial-gradient(circle, hsl(var(--primary) / 0.8), transparent)' 
                      : 'radial-gradient(circle, hsl(var(--accent) / 0.8), transparent)',
                    left: '50%',
                    top: '50%',
                    zIndex: 0,
                  }}
                  initial={{ 
                    scale: 0,
                    x: 0,
                    y: 0,
                    opacity: 0
                  }}
                  whileHover={{
                    scale: [0, 1, 0.8],
                    x: Math.cos((i * 45) * Math.PI / 180) * 180,
                    y: Math.sin((i * 45) * Math.PI / 180) * 180,
                    opacity: [0, 1, 0.7],
                  }}
                  transition={{
                    duration: 1.2,
                    delay: i * 0.08,
                    ease: "easeOut"
                  }}
                />
              ))}
              
              <div 
                className="relative w-full h-full" 
                style={{ 
                  transformStyle: 'preserve-3d',
                  position: 'relative'
                }}
              >
              {/* Center point for all animations */}
              <div 
                className="absolute"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '100%',
                  height: '100%'
                }}
              >
              {/* Animated Code Snippets - Floating - Centered */}
              <motion.div
                className="absolute top-32 left-32"
                animate={{
                  rotateY: [0, -10, 10, 0],
                  y: [0, 15, 0],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div style={{
                  background: 'linear-gradient(135deg, hsl(var(--background) / 0.95), hsl(var(--secondary) / 0.95))',
                  border: '2px solid hsl(var(--accent) / 0.5)',
                  borderRadius: '8px',
                  padding: '12px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 10px 40px hsl(var(--accent) / 0.3)',
                  transform: 'translateZ(50px) rotateY(-5deg)',
                  minWidth: '140px',
                }}>
                  <div className="text-[10px] font-mono space-y-1" style={{ lineHeight: '1.4' }}>
                    <div className="text-primary/70">const</div>
                    <div className="text-accent/80">  coffee</div>
                    <div className="text-foreground/60">  =</div>
                    <div className="text-primary/70">  'essential'</div>
                    <div className="text-accent/60">  // fuel</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-56 left-16"
                animate={{
                  rotateY: [0, 8, -8, 0],
                  y: [0, -12, 0],
                  opacity: [0.6, 0.9, 0.6],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div style={{
                  background: 'linear-gradient(135deg, hsl(var(--background) / 0.95), hsl(var(--secondary) / 0.95))',
                  border: '2px solid hsl(var(--primary) / 0.5)',
                  borderRadius: '8px',
                  padding: '10px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 10px 40px hsl(var(--primary) / 0.3)',
                  transform: 'translateZ(45px) rotateY(3deg)',
                  minWidth: '120px',
                }}>
                  <div className="text-[9px] font-mono space-y-0.5" style={{ lineHeight: '1.3' }}>
                    <div className="text-accent/70">if</div>
                    <div className="text-primary/80">  (bugs)</div>
                    <div className="text-foreground/60">  {'{'}</div>
                    <div className="text-accent/60 pl-2">  debug()</div>
                    <div className="text-foreground/50">  {'}'}</div>
                  </div>
                </div>
              </motion.div>

              {/* Large 3D Cube - Top Left */}
              <motion.div
                className="absolute top-0 left-0"
                animate={{
                  rotateX: [0, 360],
                  rotateY: [0, 360],
                  rotateZ: [0, 45, 0],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ transformStyle: 'preserve-3d', width: '80px', height: '80px' }}
              >
                <div style={{ 
                  position: 'relative',
                  width: '80px',
                  height: '80px',
                  transformStyle: 'preserve-3d'
                }}>
                  {/* Front face */}
                  <div style={{
                    position: 'absolute',
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.3), hsl(var(--primary) / 0.1))',
                    border: '2px solid hsl(var(--primary) / 0.5)',
                    transform: 'translateZ(40px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '8px'
                  }}>
                    <Code className="text-primary" size={40} />
                  </div>
                  {/* Back face */}
                  <div style={{
                    position: 'absolute',
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, hsl(var(--accent) / 0.3), hsl(var(--accent) / 0.1))',
                    border: '2px solid hsl(var(--accent) / 0.5)',
                    transform: 'translateZ(-40px) rotateY(180deg)',
                    borderRadius: '8px'
                  }} />
                  {/* Top face */}
                  <div style={{
                    position: 'absolute',
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.2), hsl(var(--accent) / 0.2))',
                    transform: 'rotateX(90deg) translateZ(40px)',
                    borderRadius: '8px'
                  }} />
                  {/* Bottom face */}
                  <div style={{
                    position: 'absolute',
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, hsl(var(--accent) / 0.2), hsl(var(--primary) / 0.2))',
                    transform: 'rotateX(-90deg) translateZ(40px)',
                    borderRadius: '8px'
                  }} />
                  {/* Right face */}
                  <div style={{
                    position: 'absolute',
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.25), hsl(var(--primary) / 0.15))',
                    transform: 'rotateY(90deg) translateZ(40px)',
                    borderRadius: '8px'
                  }} />
                  {/* Left face */}
                  <div style={{
                    position: 'absolute',
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, hsl(var(--accent) / 0.25), hsl(var(--accent) / 0.15))',
                    transform: 'rotateY(-90deg) translateZ(40px)',
                    borderRadius: '8px'
                  }} />
                </div>
              </motion.div>

              {/* Large 3D Hexagon with Terminal Icon - Center */}
              <motion.div
                className="absolute top-12 left-20"
                animate={{
                  rotateY: [0, 360],
                  rotateX: [0, 15, -15, 0],
                  y: [0, -30, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div style={{
                  width: '100px',
                  height: '100px',
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                }}>
                  <div style={{
                    position: 'absolute',
                    width: '100px',
                    height: '100px',
                    background: 'linear-gradient(135deg, hsl(var(--accent) / 0.4), hsl(var(--primary) / 0.4))',
                    clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
                    border: '3px solid hsl(var(--accent) / 0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: 'translateZ(20px)',
                    boxShadow: '0 0 30px hsl(var(--accent) / 0.3)'
                  }}>
                    <Terminal className="text-accent" size={50} />
                  </div>
                </div>
              </motion.div>

              {/* Large 3D Pyramid - Bottom Left */}
              <motion.div
                className="absolute top-36 left-2"
                animate={{
                  rotateY: [0, 360],
                  rotateX: [0, 20, -20, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                style={{ transformStyle: 'preserve-3d', width: '90px', height: '90px' }}
              >
                <div style={{
                  position: 'relative',
                  width: '90px',
                  height: '90px',
                  transformStyle: 'preserve-3d'
                }}>
                  {/* Base */}
                  <div style={{
                    position: 'absolute',
                    width: '90px',
                    height: '90px',
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.3), hsl(var(--accent) / 0.3))',
                    transform: 'rotateX(90deg) translateZ(-30px)',
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                  }} />
                  {/* Front face */}
                  <div style={{
                    position: 'absolute',
                    width: '90px',
                    height: '90px',
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.4), hsl(var(--primary) / 0.2))',
                    transform: 'rotateY(0deg) rotateX(35deg) translateZ(30px)',
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                    border: '2px solid hsl(var(--primary) / 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingTop: '10px'
                  }}>
                    <Cpu className="text-primary" size={35} />
                  </div>
                  {/* Left face */}
                  <div style={{
                    position: 'absolute',
                    width: '90px',
                    height: '90px',
                    background: 'linear-gradient(135deg, hsl(var(--accent) / 0.4), hsl(var(--accent) / 0.2))',
                    transform: 'rotateY(-120deg) rotateX(35deg) translateZ(30px)',
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                    border: '2px solid hsl(var(--accent) / 0.5)',
                  }} />
                  {/* Right face */}
                  <div style={{
                    position: 'absolute',
                    width: '90px',
                    height: '90px',
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.3), hsl(var(--accent) / 0.3))',
                    transform: 'rotateY(120deg) rotateX(35deg) translateZ(30px)',
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                    border: '2px solid hsl(var(--primary) / 0.4)',
                  }} />
                </div>
              </motion.div>

              {/* Large Floating Code Brackets - Top Right */}
              <motion.div
                className="absolute top-2 left-44"
                animate={{
                  rotateY: [0, 360],
                  rotateX: [0, 25, 0],
                  y: [0, -40, 0],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
              >
                <div className="text-8xl text-primary/50 font-bold" style={{ 
                  transform: 'rotateY(25deg) translateZ(60px)',
                  textShadow: '0 0 20px hsl(var(--primary) / 0.5)',
                  filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))'
                }}>
                  {'{'}
                </div>
              </motion.div>

              <motion.div
                className="absolute top-18 left-52"
                animate={{
                  rotateY: [360, 0],
                  rotateX: [0, -25, 0],
                  y: [0, 40, 0],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="text-8xl text-accent/50 font-bold" style={{ 
                  transform: 'rotateY(-25deg) translateZ(60px)',
                  textShadow: '0 0 20px hsl(var(--accent) / 0.5)',
                  filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))'
                }}>
                  {'}'}
                </div>
              </motion.div>

              {/* Large 3D Database Icon - Bottom Center */}
              <motion.div
                className="absolute top-44 left-28"
                animate={{
                  rotateZ: [0, 360],
                  rotateY: [0, 180, 360],
                  scale: [1, 1.4, 1],
                  x: [0, 20, 0],
                  y: [0, -25, 0],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div style={{
                  width: '70px',
                  height: '70px',
                  background: 'linear-gradient(135deg, hsl(var(--accent) / 0.5), hsl(var(--primary) / 0.5))',
                  borderRadius: '12px',
                  border: '3px solid hsl(var(--accent) / 0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: 'translateZ(50px) rotateX(15deg)',
                  boxShadow: '0 10px 40px hsl(var(--accent) / 0.4)',
                }}>
                  <Database className="text-accent" size={45} />
                </div>
              </motion.div>

              {/* Additional 3D Elements to Fill Space */}
              
              {/* 3D Octahedron - Top Center */}
              <motion.div
                className="absolute top-6 left-32"
                animate={{
                  rotateY: [0, 360],
                  rotateX: [0, 180, 360],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ transformStyle: 'preserve-3d', width: '60px', height: '60px' }}
              >
                <div style={{
                  position: 'relative',
                  width: '60px',
                  height: '60px',
                  transformStyle: 'preserve-3d'
                }}>
                  <div style={{
                    position: 'absolute',
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.5), hsl(var(--accent) / 0.5))',
                    clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                    border: '2px solid hsl(var(--primary) / 0.6)',
                    transform: 'rotateX(45deg) translateZ(20px)',
                    boxShadow: '0 0 25px hsl(var(--primary) / 0.4)'
                  }} />
                  <div style={{
                    position: 'absolute',
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, hsl(var(--accent) / 0.5), hsl(var(--primary) / 0.5))',
                    clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                    border: '2px solid hsl(var(--accent) / 0.6)',
                    transform: 'rotateX(-45deg) translateZ(20px)',
                    boxShadow: '0 0 25px hsl(var(--accent) / 0.4)'
                  }} />
                </div>
              </motion.div>

              {/* 3D Sphere with Code Symbol - Middle Right */}
              <motion.div
                className="absolute top-22 left-40"
                animate={{
                  rotateY: [0, 360],
                  rotateX: [0, 360],
                  scale: [1, 1.2, 1],
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div style={{
                  width: '55px',
                  height: '55px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 30% 30%, hsl(var(--primary) / 0.6), hsl(var(--accent) / 0.4))',
                  border: '3px solid hsl(var(--primary) / 0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: 'translateZ(30px)',
                  boxShadow: '0 0 30px hsl(var(--primary) / 0.5), inset 0 0 20px hsl(var(--accent) / 0.3)'
                }}>
                  <Code className="text-primary" size={30} />
                </div>
              </motion.div>

              {/* 3D Cylinder - Bottom Right */}
              <motion.div
                className="absolute top-52 left-36"
                animate={{
                  rotateZ: [0, 360],
                  rotateY: [0, 180, 360],
                  scale: [1, 1.25, 1],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.7
                }}
                style={{ transformStyle: 'preserve-3d', width: '50px', height: '50px' }}
              >
                <div style={{
                  position: 'relative',
                  width: '50px',
                  height: '50px',
                  transformStyle: 'preserve-3d'
                }}>
                  {/* Top circle */}
                  <div style={{
                    position: 'absolute',
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, hsl(var(--accent) / 0.5), hsl(var(--primary) / 0.5))',
                    border: '2px solid hsl(var(--accent) / 0.7)',
                    transform: 'translateZ(25px)',
                    boxShadow: '0 0 20px hsl(var(--accent) / 0.4)'
                  }} />
                  {/* Bottom circle */}
                  <div style={{
                    position: 'absolute',
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.4), hsl(var(--accent) / 0.4))',
                    border: '2px solid hsl(var(--primary) / 0.6)',
                    transform: 'translateZ(-25px)',
                  }} />
                  {/* Side */}
                  <div style={{
                    position: 'absolute',
                    width: '50px',
                    height: '50px',
                    background: 'linear-gradient(180deg, hsl(var(--accent) / 0.4), hsl(var(--primary) / 0.4))',
                    border: '1px solid hsl(var(--accent) / 0.5)',
                    transform: 'rotateY(90deg) translateZ(25px)',
                    borderRadius: '25px'
                  }} />
                </div>
              </motion.div>

              {/* Floating Tech Symbols - Scattered */}
              <motion.div
                className="absolute top-10 left-10"
                animate={{
                  rotateZ: [0, 360],
                  scale: [1, 1.4, 1],
                  x: [0, 15, 0],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="text-4xl font-bold text-primary/40" style={{ 
                  transform: 'rotateY(30deg) translateZ(20px)',
                  textShadow: '0 0 15px hsl(var(--primary) / 0.5)'
                }}>
                  {'</>'}
                </div>
              </motion.div>

              <motion.div
                className="absolute top-32 left-18"
                animate={{
                  rotateZ: [360, 0],
                  scale: [1, 1.3, 1],
                  x: [0, -12, 0],
                  y: [0, 18, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="text-3xl font-bold text-accent/40" style={{ 
                  transform: 'rotateY(-30deg) translateZ(15px)',
                  textShadow: '0 0 15px hsl(var(--accent) / 0.5)'
                }}>
                  {'{}'}
                </div>
              </motion.div>

              {/* 3D Ring/Torus - Center */}
              <motion.div
                className="absolute top-26 left-24"
                animate={{
                  rotateY: [0, 360],
                  rotateX: [0, 360],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ transformStyle: 'preserve-3d', width: '45px', height: '45px' }}
              >
                <div style={{
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  border: '4px solid hsl(var(--primary) / 0.6)',
                  borderTopColor: 'hsl(var(--accent) / 0.8)',
                  borderRightColor: 'hsl(var(--accent) / 0.6)',
                  transform: 'translateZ(20px) rotateX(60deg)',
                  boxShadow: '0 0 25px hsl(var(--primary) / 0.4)'
                }} />
              </motion.div>

              {/* Floating Code Blocks - Modern Design - Enhanced */}
              <motion.div
                className="absolute top-2 left-48"
                animate={{
                  rotateY: [0, 15, -15, 0],
                  rotateX: [0, 10, 0],
                  y: [0, -25, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div style={{
                  background: 'linear-gradient(135deg, hsl(var(--background) / 0.95), hsl(var(--secondary) / 0.95))',
                  border: '2px solid hsl(var(--primary) / 0.5)',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 32px hsl(var(--primary) / 0.3)',
                  transform: 'translateZ(40px) rotateY(10deg)',
                  minWidth: '130px',
                }}>
                  <div className="text-[10px] font-mono text-primary/80" style={{ lineHeight: '1.4' }}>
                    <div className="text-accent/60">const</div>
                    <div className="text-foreground/70"> life</div>
                    <div className="text-primary/80"> = {'{'}</div>
                    <div className="text-accent/60 pl-2">  balance:</div>
                    <div className="text-primary/70 pl-4">  null</div>
                    <div className="text-foreground/50">  {'}'}</div>
                  </div>
                </div>
              </motion.div>

              {/* 3D Technology Stack Icons - Rotating Carousel */}
              <motion.div
                className="absolute top-28 left-48"
                animate={{
                  rotateY: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ transformStyle: 'preserve-3d', width: '60px', height: '60px' }}
              >
                {['React', 'Node', 'Python', 'TS'].map((tech, i) => (
                  <motion.div
                    key={tech}
                    style={{
                      position: 'absolute',
                      width: '50px',
                      height: '50px',
                      background: 'linear-gradient(135deg, hsl(var(--primary) / 0.4), hsl(var(--accent) / 0.4))',
                      borderRadius: '10px',
                      border: '2px solid hsl(var(--primary) / 0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: `rotateY(${i * 90}deg) translateZ(40px)`,
                      boxShadow: '0 4px 20px hsl(var(--primary) / 0.3)',
                    }}
                  >
                    <div className="text-xs font-bold text-primary/80">{tech}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* 3D Wireframe Grid - Background Effect - Filled */}
              <motion.div
                className="absolute top-0 left-0 w-full h-full opacity-20"
                animate={{
                  rotateZ: [0, 360],
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <svg width="450" height="400" style={{ position: 'absolute', transform: 'translateZ(-100px)' }}>
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </motion.div>

              {/* Additional Connecting Lines - Fill Gaps */}
              <svg width="450" height="400" className="absolute top-0 left-0 opacity-30" style={{ pointerEvents: 'none', zIndex: 0 }}>
                {[
                  { x1: 40, y1: 50, x2: 120, y2: 80 },
                  { x1: 150, y1: 30, x2: 220, y2: 60 },
                  { x1: 80, y1: 150, x2: 160, y2: 180 },
                  { x1: 200, y1: 100, x2: 280, y2: 130 },
                  { x1: 60, y1: 200, x2: 140, y2: 230 },
                  { x1: 180, y1: 220, x2: 260, y2: 250 },
                ].map((line, i) => (
                  <motion.path
                    key={i}
                    d={`M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}`}
                    stroke="hsl(var(--primary) / 0.2)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: [0.2, 0.5, 0.2] }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      delay: i * 0.3
                    }}
                  />
                ))}
              </svg>

              {/* Floating Binary Code */}
              <motion.div
                className="absolute top-56 left-6"
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="text-xs font-mono text-primary/40 space-y-1" style={{ 
                  transform: 'rotateY(20deg) translateZ(30px)',
                  lineHeight: '1.2'
                }}>
                  <div>101010</div>
                  <div>110011</div>
                  <div>010101</div>
                </div>
              </motion.div>

              {/* 3D Network Nodes - Connected */}
              <motion.div
                className="absolute top-14 left-58"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <svg width="80" height="80" style={{ transform: 'translateZ(50px)' }}>
                  <circle cx="20" cy="20" r="6" fill="hsl(var(--primary) / 0.6)" />
                  <circle cx="60" cy="20" r="6" fill="hsl(var(--accent) / 0.6)" />
                  <circle cx="40" cy="60" r="6" fill="hsl(var(--primary) / 0.6)" />
                  <line x1="20" y1="20" x2="60" y2="20" stroke="hsl(var(--primary) / 0.4)" strokeWidth="2" />
                  <line x1="20" y1="20" x2="40" y2="60" stroke="hsl(var(--accent) / 0.4)" strokeWidth="2" />
                  <line x1="60" y1="20" x2="40" y2="60" stroke="hsl(var(--primary) / 0.4)" strokeWidth="2" />
                </svg>
              </motion.div>

              {/* Small Floating Particles - Enhanced - Better Distribution */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${10 + (i % 4) * 80}px`,
                    top: `${15 + Math.floor(i / 4) * 90}px`,
                    width: `${6 + (i % 3)}px`,
                    height: `${6 + (i % 3)}px`,
                    borderRadius: '50%',
                    background: i % 2 === 0 
                      ? 'radial-gradient(circle, hsl(var(--primary) / 0.8), hsl(var(--primary) / 0.3))' 
                      : 'radial-gradient(circle, hsl(var(--accent) / 0.8), hsl(var(--accent) / 0.3))',
                    boxShadow: `0 0 ${8 + i * 2}px ${i % 2 === 0 ? 'hsl(var(--primary) / 0.9)' : 'hsl(var(--accent) / 0.9)'}`
                  }}
                  animate={{
                    rotateZ: [0, 360],
                    scale: [1, 1.8, 1],
                    y: [0, -40 + i * 8, 0],
                    x: [0, 20 - i * 2, 0],
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.2
                  }}
                />
              ))}

              {/* 3D Floating Terminal Window */}
              <motion.div
                className="absolute top-40 left-52"
                animate={{
                  rotateY: [0, 5, -5, 0],
                  rotateX: [0, 3, 0],
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div style={{
                  background: 'linear-gradient(135deg, hsl(var(--background) / 0.9), hsl(var(--secondary) / 0.9))',
                  border: '2px solid hsl(var(--primary) / 0.5)',
                  borderRadius: '8px',
                  padding: '8px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 10px 40px hsl(var(--primary) / 0.2)',
                  transform: 'translateZ(60px) rotateY(5deg)',
                  minWidth: '80px',
                }}>
                  <div className="flex gap-1 mb-2">
                    <div className="w-2 h-2 rounded-full bg-red-500/60"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500/60"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500/60"></div>
                  </div>
                  <div className="text-[9px] font-mono text-accent/80 space-y-0.5">
                    <div>$ npm start</div>
                    <div className="text-primary/60">✓ Running...</div>
                    <div className="text-foreground/50">// TODO: Add coffee</div>
                    <div className="text-accent/60">✓ Caffeinated</div>
                  </div>
                </div>
              </motion.div>

              {/* 3D Laptop/Code Editor - Large Centerpiece */}
              <motion.div
                className="absolute top-18 left-24"
                animate={{
                  rotateY: [0, 10, -10, 0],
                  rotateX: [0, 5, 0],
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                style={{ transformStyle: 'preserve-3d', width: '100px', height: '70px' }}
              >
                <div style={{
                  position: 'relative',
                  width: '100px',
                  height: '70px',
                  transformStyle: 'preserve-3d'
                }}>
                  {/* Screen */}
                  <div style={{
                    position: 'absolute',
                    width: '100px',
                    height: '60px',
                    background: 'linear-gradient(135deg, hsl(var(--background) / 0.95), hsl(var(--secondary) / 0.95))',
                    border: '3px solid hsl(var(--primary) / 0.6)',
                    borderRadius: '6px 6px 2px 2px',
                    transform: 'translateZ(15px) rotateX(-15deg)',
                    boxShadow: '0 10px 30px hsl(var(--primary) / 0.3)',
                    overflow: 'hidden',
                  }}>
                    <div className="p-2">
                      <div className="flex gap-1 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500/70"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/70"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500/70"></div>
                      </div>
                      <div className="text-[8px] font-mono space-y-0.5" style={{ lineHeight: '1.2' }}>
                        <div className="text-primary/70">function</div>
                        <div className="text-accent/70">  makeMagic()</div>
                        <div className="text-primary/50">  {'{'}</div>
                        <div className="text-accent/60 pl-2">  return</div>
                        <div className="text-primary/60 pl-4">  code</div>
                        <div className="text-foreground/40">  {'}'}</div>
                      </div>
                    </div>
                  </div>
                  {/* Base/Keyboard */}
                  <div style={{
                    position: 'absolute',
                    width: '100px',
                    height: '15px',
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.3), hsl(var(--accent) / 0.3))',
                    border: '2px solid hsl(var(--primary) / 0.5)',
                    borderRadius: '0 0 8px 8px',
                    transform: 'translateZ(0px) rotateX(75deg) translateY(50px)',
                    boxShadow: '0 5px 15px hsl(var(--primary) / 0.2)',
                  }} />
                </div>
              </motion.div>

              {/* 3D Server Rack */}
              <motion.div
                className="absolute top-48 left-8"
                animate={{
                  rotateY: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ transformStyle: 'preserve-3d', width: '50px', height: '80px' }}
              >
                <div style={{
                  position: 'relative',
                  width: '50px',
                  height: '80px',
                  transformStyle: 'preserve-3d'
                }}>
                  {/* Front */}
                  <div style={{
                    position: 'absolute',
                    width: '50px',
                    height: '80px',
                    background: 'linear-gradient(180deg, hsl(var(--primary) / 0.4), hsl(var(--accent) / 0.4))',
                    border: '2px solid hsl(var(--primary) / 0.6)',
                    transform: 'translateZ(10px)',
                    borderRadius: '4px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    padding: '4px',
                  }}>
                    {[...Array(4)].map((_, i) => (
                      <div key={i} style={{
                        height: '12px',
                        background: 'hsl(var(--primary) / 0.3)',
                        borderRadius: '2px',
                        border: '1px solid hsl(var(--primary) / 0.5)',
                      }} />
                    ))}
                    <Server className="text-primary" size={20} style={{ margin: 'auto' }} />
                  </div>
                  {/* Side */}
                  <div style={{
                    position: 'absolute',
                    width: '10px',
                    height: '80px',
                    background: 'linear-gradient(180deg, hsl(var(--accent) / 0.3), hsl(var(--primary) / 0.3))',
                    transform: 'rotateY(90deg) translateZ(25px)',
                    borderRadius: '0 4px 4px 0',
                  }} />
                </div>
              </motion.div>

              {/* 3D Cloud Infrastructure */}
              <motion.div
                className="absolute top-6 left-66"
                animate={{
                  rotateY: [0, 15, -15, 0],
                  scale: [1, 1.15, 1],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div style={{
                  width: '70px',
                  height: '50px',
                  background: 'linear-gradient(135deg, hsl(var(--accent) / 0.3), hsl(var(--primary) / 0.3))',
                  borderRadius: '12px',
                  border: '2px solid hsl(var(--accent) / 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: 'translateZ(40px) rotateY(10deg)',
                  boxShadow: '0 8px 25px hsl(var(--accent) / 0.3)',
                  position: 'relative',
                }}>
                  <Cloud className="text-accent" size={35} />
                  <div style={{
                    position: 'absolute',
                    top: '-5px',
                    right: '-5px',
                    width: '12px',
                    height: '12px',
                    background: 'hsl(var(--accent) / 0.6)',
                    borderRadius: '50%',
                    border: '2px solid hsl(var(--accent))',
                    boxShadow: '0 0 10px hsl(var(--accent) / 0.8)',
                  }} />
                </div>
              </motion.div>

              {/* 3D Git Branch Visualization */}
              <motion.div
                className="absolute top-60 left-54"
                animate={{
                  rotateZ: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.2
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <svg width="60" height="60" style={{ transform: 'translateZ(35px)' }}>
                  <circle cx="15" cy="15" r="5" fill="hsl(var(--primary) / 0.7)" />
                  <circle cx="45" cy="15" r="5" fill="hsl(var(--accent) / 0.7)" />
                  <circle cx="30" cy="45" r="5" fill="hsl(var(--primary) / 0.7)" />
                  <path d="M 15 15 Q 30 10 45 15" stroke="hsl(var(--primary) / 0.5)" strokeWidth="2" fill="none" />
                  <path d="M 15 15 Q 22.5 30 30 45" stroke="hsl(var(--accent) / 0.5)" strokeWidth="2" fill="none" />
                  <path d="M 45 15 Q 37.5 30 30 45" stroke="hsl(var(--primary) / 0.5)" strokeWidth="2" fill="none" />
                  <GitBranch className="text-primary" size={20} style={{ transform: 'translate(20px, 20px)' }} />
                </svg>
              </motion.div>

              {/* 3D API Endpoints */}
              <motion.div
                className="absolute top-32 left-62"
                animate={{
                  rotateY: [0, 360],
                  rotateX: [0, 20, 0],
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6
                }}
                style={{ transformStyle: 'preserve-3d', width: '65px', height: '65px' }}
              >
                <div style={{
                  position: 'relative',
                  width: '65px',
                  height: '65px',
                  transformStyle: 'preserve-3d'
                }}>
                  {/* Center node */}
                  <div style={{
                    position: 'absolute',
                    width: '20px',
                    height: '20px',
                    background: 'radial-gradient(circle, hsl(var(--primary) / 0.8), hsl(var(--primary) / 0.4))',
                    borderRadius: '50%',
                    border: '2px solid hsl(var(--primary))',
                    transform: 'translate(22.5px, 22.5px) translateZ(30px)',
                    boxShadow: '0 0 20px hsl(var(--primary) / 0.6)',
                  }} />
                  {/* Connected nodes */}
                  {[0, 90, 180, 270].map((angle, i) => (
                    <motion.div
                      key={i}
                      style={{
                        position: 'absolute',
                        width: '12px',
                        height: '12px',
                        background: 'hsl(var(--accent) / 0.6)',
                        borderRadius: '50%',
                        border: '1px solid hsl(var(--accent))',
                        transform: `translate(${32.5 + 25 * Math.cos(angle * Math.PI / 180)}px, ${32.5 + 25 * Math.sin(angle * Math.PI / 180)}px) translateZ(20px)`,
                      }}
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.6, 1, 0.6],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* 3D Database Schema */}
              <motion.div
                className="absolute top-52 left-66"
                animate={{
                  rotateX: [0, 360],
                  rotateY: [0, 180, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ transformStyle: 'preserve-3d', width: '55px', height: '55px' }}
              >
                <div style={{
                  position: 'relative',
                  width: '55px',
                  height: '55px',
                  transformStyle: 'preserve-3d'
                }}>
                  {/* Table representation */}
                  <div style={{
                    position: 'absolute',
                    width: '55px',
                    height: '40px',
                    background: 'linear-gradient(135deg, hsl(var(--accent) / 0.4), hsl(var(--primary) / 0.4))',
                    border: '2px solid hsl(var(--accent) / 0.6)',
                    borderRadius: '6px',
                    transform: 'translateZ(15px)',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '4px',
                    gap: '2px',
                  }}>
                    <div style={{ height: '3px', background: 'hsl(var(--primary) / 0.5)', borderRadius: '2px' }} />
                    <div style={{ height: '3px', background: 'hsl(var(--accent) / 0.5)', borderRadius: '2px' }} />
                    <div style={{ height: '3px', background: 'hsl(var(--primary) / 0.5)', borderRadius: '2px' }} />
                    <Database className="text-accent" size={18} style={{ margin: 'auto', marginTop: '2px' }} />
                  </div>
                </div>
              </motion.div>

              {/* 3D Microservices Architecture */}
              <motion.div
                className="absolute top-10 left-14"
                animate={{
                  rotateZ: [0, 360],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <svg width="70" height="70" style={{ transform: 'translateZ(45px)' }}>
                  {/* Central service */}
                  <circle cx="35" cy="35" r="8" fill="hsl(var(--primary) / 0.6)" stroke="hsl(var(--primary))" strokeWidth="2" />
                  {/* Connected services */}
                  {[0, 72, 144, 216, 288].map((angle, i) => {
                    const x = 35 + 20 * Math.cos(angle * Math.PI / 180);
                    const y = 35 + 20 * Math.sin(angle * Math.PI / 180);
                    return (
                      <g key={i}>
                        <line x1="35" y1="35" x2={x} y2={y} stroke="hsl(var(--accent) / 0.4)" strokeWidth="1.5" />
                        <circle cx={x} cy={y} r="5" fill="hsl(var(--accent) / 0.6)" stroke="hsl(var(--accent))" strokeWidth="1.5" />
                      </g>
                    );
                  })}
                  <Layers className="text-primary" size={16} style={{ transform: 'translate(27px, 27px)' }} />
                </svg>
              </motion.div>
              </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
