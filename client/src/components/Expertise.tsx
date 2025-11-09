import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Globe, Cloud, Database, Cpu, Zap } from 'lucide-react';

const Expertise = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const expertiseAreas = [
    {
      title: 'Software Development',
      subtitle: 'Backend & Systems',
      description: 'Experienced in building scalable backend systems: Node.js, TypeScript, Python, C++, Java. Specialized in microservices architecture, distributed systems, and high-performance computing.',
      icon: Code2
    },
    {
      title: 'Cloud & DevOps',
      subtitle: 'AWS, Azure, GCP',
      description: 'Proficient in cloud infrastructure, CI/CD pipelines, containerization with Docker/Kubernetes, and infrastructure as code. Experience with serverless architectures and cloud-native solutions.',
      icon: Cloud
    },
    {
      title: 'Database & Data Systems',
      subtitle: 'PostgreSQL, Redis, Kafka',
      description: 'Expert in database design, optimization, and data pipeline architecture. Experience with SQL and NoSQL databases, caching strategies, and real-time data streaming with Apache Kafka.',
      icon: Database
    },
    {
      title: 'Full-Stack Development',
      subtitle: 'React, Express, REST APIs',
      description: 'Building modern web applications with React, TypeScript, and Express.js. Focus on clean architecture, API design, and creating seamless user experiences.',
      icon: Globe
    },
    {
      title: 'AI & Machine Learning',
      subtitle: 'LLMs, RAG, ML Pipelines',
      description: 'Experience with AI/ML integration, building RAG systems, and ML classification pipelines. Worked with LangChain, GPT-4, and various ML frameworks for production systems.',
      icon: Cpu
    },
    {
      title: 'System Architecture',
      subtitle: 'Microservices, Distributed Systems',
      description: 'Designing and implementing scalable system architectures. Experience with message queues, event-driven architectures, and building systems that handle millions of operations.',
      icon: Zap
    }
  ];

  return (
    <section id="expertise" className="py-16 bg-background" ref={ref}>
      <div className="container max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-10 text-foreground"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          My Expertise
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={index}
                className="group relative bg-gradient-to-br from-secondary/40 to-secondary/20 border border-border/50 rounded-2xl p-6 overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  rotateY: 2,
                  transition: { duration: 0.3 }
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
                
                <div className="relative z-10">
                  <motion.div
                    className="flex items-start gap-4 mb-4"
                    whileHover={{ x: 5 }}
                  >
                    <motion.div
                      className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 group-hover:border-primary/60 transition-all"
                      whileHover={{ rotate: 5, scale: 1.1 }}
                    >
                      <Icon className="text-primary" size={28} />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{area.title}</h3>
                      <p className="text-sm text-foreground/60">{area.subtitle}</p>
                    </div>
                  </motion.div>
                  <motion.p
                    className="text-sm text-foreground/70 leading-relaxed"
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1 }}
                  >
                    {area.description}
                  </motion.p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Expertise;

