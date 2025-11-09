import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { skillCategories, softSkills } from '../data/portfolioData';
import { Code2, TrendingUp } from 'lucide-react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="skills" className="py-24 bg-background relative overflow-hidden" ref={ref}>
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            x: [0, -80, 0],
            y: [0, -60, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container relative z-10">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Code2 className="text-primary" size={20} />
            <span className="text-sm font-medium text-primary">Technical Expertise</span>
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Skills
          </motion.h2>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
          >
              <div className="space-y-6">
                {skillCategories.map((category, index) => (
                  <motion.div
                    key={index}
                    className="group relative"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/5 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative bg-secondary/30 backdrop-blur-sm border border-border/50 rounded-xl p-5 hover:border-primary/40 transition-all">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                        <h4 className="text-lg font-bold text-foreground">{category.category}</h4>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skillIndex}
                            className="relative group/skill"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ 
                              duration: 0.4, 
                              delay: 0.6 + index * 0.1 + skillIndex * 0.03,
                              type: "spring",
                              stiffness: 300
                            }}
                          >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/40 to-primary/10 rounded-lg blur opacity-0 group-hover/skill:opacity-100 transition-opacity"></div>
                            <span className="relative px-4 py-2 text-sm font-medium rounded-lg bg-background/80 border border-border/40 text-foreground/90 group-hover/skill:text-primary group-hover/skill:border-primary/60 transition-all block">
                              {skill}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                <motion.div
                  className="relative group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.1 }}
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-accent/30 to-primary/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative bg-gradient-to-br from-accent/10 via-primary/5 to-secondary/20 border border-accent/30 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingUp className="text-accent" size={20} />
                      <h4 className="text-lg font-bold text-foreground">Soft Skills</h4>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {softSkills.map((skill, index) => (
                        <motion.span
                          key={index}
                          className="px-4 py-2 text-sm font-medium rounded-lg bg-background/60 border border-accent/30 text-foreground/90 hover:bg-accent/20 hover:border-accent/50 hover:text-accent transition-all"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ 
                            duration: 0.4, 
                            delay: 1.2 + index * 0.05,
                            type: "spring"
                          }}
                          whileHover={{ scale: 1.05, y: -2 }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
