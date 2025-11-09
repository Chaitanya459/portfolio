import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Linkedin, Download } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="contact" className="py-16 bg-gradient-to-b from-secondary/10 to-background relative overflow-hidden" ref={ref}>
      <div className="container max-w-4xl mx-auto relative z-10">
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Profile Picture */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-primary/40 shadow-2xl shadow-primary/30"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src="/profile.jpg"
                alt="Chaitanya Tanneeru"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
            </motion.div>
          </motion.div>

          {/* Name */}
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Chaitanya Tanneeru
          </motion.h2>

          {/* Title/Description */}
          <motion.p
            className="text-lg text-foreground/70 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Full-Stack Developer | Ex-Informatica | AI Research Enthusiast | Expertise in Distributed Systems, Microservices, and Cloud Architecture
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <motion.a
              href="/resume.pdf"
              download="Chaitanya_Tanneeru_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={18} />
              Resume
            </motion.a>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.a
              href="mailto:chaitanyatanneeru459@gmail.com"
              className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Mail size={18} />
              <span>chaitanyatanneeru459@gmail.com</span>
            </motion.a>
            
            <motion.a
              href="https://www.linkedin.com/in/ct459/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </motion.a>
            
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
