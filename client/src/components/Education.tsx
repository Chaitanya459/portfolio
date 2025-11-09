import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolioData';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="education" className="py-24 bg-background" ref={ref}>
      <div className="container">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-12 text-gradient-primary"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full text-center border-border/50 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <CardContent className="p-6">
                  <motion.div
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary/30 flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <GraduationCap size={40} className="text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">{edu.degree}</h3>
                  <p className="text-primary font-semibold mb-3">{edu.institution}</p>
                  <span className="inline-block px-4 py-1.5 text-sm rounded-full bg-secondary text-foreground/60 mb-4">
                    {edu.dateRange}
                  </span>
                  <p className="text-foreground/70 leading-relaxed">{edu.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
