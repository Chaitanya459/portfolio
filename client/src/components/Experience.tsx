import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { experiences, skillCategories, softSkills } from '../data/portfolioData';
import type { Experience } from '../types';
import { 
  MapPin, Calendar, ExternalLink, Code2, Rocket,
  Zap, MessageSquare, Brain, Network, Activity
} from 'lucide-react';
import * as SimpleIcons from 'react-icons/si';

// Experience Card Component
const ExperienceCard = ({ 
  exp, 
  index, 
  isInView, 
  getCompanyUrl, 
  isLast 
}: {
  exp: Experience;
  index: number;
  isInView: boolean;
  getCompanyUrl: (company: string) => string;
  isLast: boolean;
}) => {
  const companyUrl = getCompanyUrl(exp.company);

  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
    >
      {/* Connecting line between cards (except last) */}
      {!isLast && (
        <div className="absolute left-6 top-full w-0.5 h-6 bg-gradient-to-b from-primary/30 to-transparent hidden lg:block" />
      )}
      
      {/* Experience Card */}
      <motion.div
        className="relative"
        whileHover={{ y: -3 }}
        transition={{ duration: 0.3 }}
      >
        {/* Left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/60 to-accent rounded-full opacity-60 group-hover:opacity-100 transition-opacity" />
        
        <div className="relative bg-gradient-to-br from-secondary/40 to-secondary/20 border border-border/50 rounded-2xl p-6 pl-8 hover:border-primary/50 transition-all backdrop-blur-sm ml-4">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
            initial={false}
          />
          <motion.div
            className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={false}
          />
          
          <div className="relative z-10 space-y-4">
            {/* Title & Company */}
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {exp.title}
              </h3>
              <div className="flex items-center gap-3 flex-wrap mb-3">
                <a
                  href={companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
                >
                  {exp.company}
                  <ExternalLink size={14} />
                </a>
                <div className="flex items-center gap-2 text-sm text-foreground/60">
                  <Calendar className="text-primary/60" size={14} />
                  <span>{exp.dateRange}</span>
                </div>
              </div>
              {exp.location && (
                <div className="flex items-center gap-2 text-sm text-foreground/60 mb-2">
                  <MapPin size={14} />
                  <span>{exp.location}</span>
                </div>
              )}
            </div>
            
            {/* Bullet Points */}
            {exp.bullets && exp.bullets.length > 0 && (
              <ul className="space-y-3 pt-2">
                {exp.bullets.map((bullet, bulletIndex) => (
                  <motion.li
                    key={bulletIndex}
                    className="flex items-start gap-3 text-sm text-foreground/70 leading-relaxed"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.2, delay: index * 0.05 + bulletIndex * 0.02 }}
                  >
                    <span className="text-primary mt-1.5 flex-shrink-0 font-bold">▸</span>
                    <span>{bullet}</span>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });


  const getCompanyUrl = (company: string) => {
    const urlMap: { [key: string]: string } = {
      'University of Cincinnati — ITSC': 'https://www.uc.edu',
      'University of Cincinnati': 'https://www.uc.edu',
      'Informatica': 'https://www.informatica.com'
    };
    return urlMap[company] || '#';
  };




  // Brand colors for technology icons
  const getSkillColor = (skill: string): string => {
    const skillLower = skill.toLowerCase();
    
    // Programming Languages
    if (skillLower.includes('c++')) return '#00599C';
    if (skillLower.includes('python')) return '#3776AB';
    if (skillLower.includes('javascript') || skillLower === 'js') return '#F7DF1E';
    if (skillLower.includes('typescript') || skillLower === 'ts') return '#3178C6';
    if (skillLower.includes('sql')) return '#336791';
    if (skillLower.includes('java')) return '#ED8B00';
    
    // Frameworks/Libraries
    if (skillLower.includes('node')) return '#339933';
    if (skillLower.includes('express')) return '#000000';
    if (skillLower.includes('react')) return '#61DAFB';
    if (skillLower.includes('fastapi')) return '#009688';
    if (skillLower.includes('langchain')) return '#412991';
    if (skillLower.includes('tailwind')) return '#06B6D4';
    
    // Database
    if (skillLower.includes('postgresql') || skillLower.includes('postgres')) return '#336791';
    if (skillLower.includes('mysql')) return '#4479A1';
    if (skillLower.includes('mongodb') || skillLower.includes('mongo')) return '#47A248';
    if (skillLower.includes('snowflake')) return '#29B5E8';
    if (skillLower.includes('redis')) return '#DC382D';
    
    // Messaging/Caching
    if (skillLower.includes('kafka')) return '#231F20';
    if (skillLower.includes('bullmq')) return '#DC382D';
    
    // DevOps/Tools
    if (skillLower.includes('git')) return '#F05032';
    if (skillLower.includes('github')) return '#181717';
    if (skillLower.includes('gitlab')) return '#FC6D26';
    if (skillLower.includes('ci/cd')) return '#2088FF';
    if (skillLower.includes('docker')) return '#2496ED';
    if (skillLower.includes('kubernetes') || skillLower.includes('k8s')) return '#326CE5';
    if (skillLower.includes('liquibase')) return '#336791';
    if (skillLower.includes('jenkins')) return '#D24939';
    
    // Cloud Platforms
    if (skillLower.includes('aws')) return '#FF9900';
    if (skillLower.includes('azure')) return '#0078D4';
    if (skillLower.includes('gcp') || skillLower.includes('google cloud')) return '#4285F4';
    if (skillLower.includes('ec2') || skillLower.includes('s3') || skillLower.includes('rds')) return '#FF9900';
    if (skillLower.includes('bigquery')) return '#4285F4';
    
    // Frameworks/Concepts
    if (skillLower.includes('rest') || skillLower.includes('api')) return '#009688';
    if (skillLower.includes('oauth')) return '#EB5424';
    if (skillLower.includes('jwt')) return '#000000';
    if (skillLower.includes('microservice')) return '#2496ED';
    if (skillLower.includes('architecture')) return '#0078D4';
    if (skillLower.includes('distributed')) return '#231F20';
    if (skillLower.includes('llm') || skillLower.includes('ai')) return '#412991';
    
    // Default
    return '#6B7280';
  };

  // Comprehensive icon mapping for skills using Simple Icons
  const getSkillIcon = (skill: string): React.ComponentType<{ size?: number; className?: string; color?: string }> => {
    const skillLower = skill.toLowerCase();
    
    // Programming Languages
    if (skillLower.includes('c++') || skillLower === 'c++') return SimpleIcons.SiCplusplus;
    if (skillLower.includes('python')) return SimpleIcons.SiPython;
    if (skillLower.includes('javascript') || skillLower === 'js') return SimpleIcons.SiJavascript;
    if (skillLower.includes('typescript') || skillLower === 'ts') return SimpleIcons.SiTypescript;
    if (skillLower.includes('sql')) return SimpleIcons.SiPostgresql; // Generic SQL icon
    if (skillLower.includes('java')) return SimpleIcons.SiOpenjdk; // Java icon alternative
    
    // Frameworks/Libraries
    if (skillLower.includes('node')) return SimpleIcons.SiNodedotjs;
    if (skillLower.includes('express')) return SimpleIcons.SiExpress;
    if (skillLower.includes('react')) return SimpleIcons.SiReact;
    if (skillLower.includes('fastapi')) return SimpleIcons.SiFastapi;
    if (skillLower.includes('langchain')) return SimpleIcons.SiOpenai; // Closest match
    if (skillLower.includes('tailwind')) return SimpleIcons.SiTailwindcss;
    
    // Database
    if (skillLower.includes('postgresql') || skillLower.includes('postgres')) return SimpleIcons.SiPostgresql;
    if (skillLower.includes('mysql')) return SimpleIcons.SiMysql;
    if (skillLower.includes('mongodb') || skillLower.includes('mongo')) return SimpleIcons.SiMongodb;
    if (skillLower.includes('snowflake')) return SimpleIcons.SiSnowflake;
    if (skillLower.includes('redis')) return SimpleIcons.SiRedis;
    
    // Messaging/Caching
    if (skillLower.includes('kafka')) return SimpleIcons.SiApachekafka;
    if (skillLower.includes('bullmq')) return SimpleIcons.SiRedis; // Closest match
    
    // DevOps/Tools
    if (skillLower.includes('git')) return SimpleIcons.SiGit;
    if (skillLower.includes('github')) return SimpleIcons.SiGithub;
    if (skillLower.includes('gitlab')) return SimpleIcons.SiGitlab;
    if (skillLower.includes('ci/cd')) return SimpleIcons.SiGithubactions;
    if (skillLower.includes('docker')) return SimpleIcons.SiDocker;
    if (skillLower.includes('kubernetes') || skillLower.includes('k8s')) return SimpleIcons.SiKubernetes;
    if (skillLower.includes('liquibase')) return SimpleIcons.SiPostgresql; // Closest match
    if (skillLower.includes('jenkins')) return SimpleIcons.SiJenkins;
    
    // Cloud Platforms
    if (skillLower.includes('aws')) return SimpleIcons.SiAmazonaws;
    if (skillLower.includes('azure')) return SimpleIcons.SiMicrosoftazure;
    if (skillLower.includes('gcp') || skillLower.includes('google cloud')) return SimpleIcons.SiGooglecloud;
    if (skillLower.includes('ec2')) return SimpleIcons.SiAmazonaws;
    if (skillLower.includes('s3')) return SimpleIcons.SiAmazonaws;
    if (skillLower.includes('rds')) return SimpleIcons.SiAmazonaws;
    if (skillLower.includes('bigquery')) return SimpleIcons.SiGooglecloud;
    
    // Frameworks/Concepts - Use generic icons for concepts
    if (skillLower.includes('rest') || skillLower.includes('api')) return SimpleIcons.SiFastapi;
    if (skillLower.includes('oauth')) return SimpleIcons.SiAuth0; // Closest match
    if (skillLower.includes('jwt')) return SimpleIcons.SiJsonwebtokens;
    if (skillLower.includes('microservice')) return SimpleIcons.SiDocker;
    if (skillLower.includes('architecture')) return SimpleIcons.SiMicrosoftazure;
    if (skillLower.includes('distributed')) return SimpleIcons.SiApachekafka;
    if (skillLower.includes('llm') || skillLower.includes('ai')) return SimpleIcons.SiOpenai;
    
    // Default fallback
    return SimpleIcons.SiCodeforces; // Using Codeforces as fallback
  };

  return (
    <section 
      id="experience" 
      className="py-16 bg-gradient-to-b from-background via-secondary/5 to-secondary/10 relative overflow-hidden" 
      ref={ref}
    >
      {/* Smooth transition gradient from Hero - Optimized */}
      <div
        className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-background via-background/70 to-transparent pointer-events-none z-10"
        style={{ willChange: 'opacity' }}
      />
      
      {/* Decorative accent line - Simplified */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-primary/50 via-accent/30 to-transparent pointer-events-none z-10"
      />
      
      <div className="container max-w-7xl mx-auto relative z-20">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-6 text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            Skills & Experience
          </motion.h2>
        </motion.div>
        
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-12">
          {/* Skills Section - Left Side */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <div className="sticky top-24 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <Code2 className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Technical Skills</h3>
                  <p className="text-sm text-foreground/60">Technologies I work with</p>
                </div>
              </div>

              <div className="space-y-5">
                {skillCategories.map((category, index) => (
                     <motion.div
                       key={index}
                       className="group"
                       initial={{ opacity: 0, y: 10 }}
                       animate={isInView ? { opacity: 1, y: 0 } : {}}
                       transition={{ duration: 0.2, delay: 0.15 + index * 0.02 }}
                     >
                    <div className="bg-gradient-to-br from-secondary/40 to-secondary/20 border border-border/50 rounded-xl p-5 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                          <Code2 className="text-primary" size={16} />
                        </div>
                        <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                          {category.category}
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {category.skills.map((skill, skillIndex) => {
                          const SkillIcon = getSkillIcon(skill);
                          return (
                            <motion.div
                              key={skillIndex}
                              className="group/skill relative"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={isInView ? { opacity: 1, scale: 1 } : {}}
                              transition={{ duration: 0.2, delay: 0.3 + index * 0.03 + skillIndex * 0.01 }}
                              whileHover={{ scale: 1.05, y: -2 }}
                            >
                              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-accent/20 rounded-lg blur opacity-0 group-hover/skill:opacity-100 transition-opacity" />
                              <span className="relative flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg bg-background/60 border border-primary/20 text-foreground/80 hover:bg-primary/10 hover:border-primary/40 hover:text-primary transition-all">
                                <div 
                                  className="skill-icon-wrapper flex-shrink-0 w-5 h-5 flex items-center justify-center"
                                  style={{ color: getSkillColor(skill) }}
                                >
                                  <SkillIcon size={20} />
                                </div>
                                {skill}
                              </span>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                ))}

                     <motion.div
                       className="bg-gradient-to-br from-accent/10 via-primary/5 to-secondary/20 border border-accent/30 rounded-xl p-4"
                       initial={{ opacity: 0, y: 10 }}
                       animate={isInView ? { opacity: 1, y: 0 } : {}}
                       transition={{ duration: 0.2, delay: 0.25 }}
                     >
                  <div className="flex items-center gap-2 mb-3">
                    <Rocket className="text-accent" size={18} />
                    <h4 className="text-sm font-bold text-foreground">Soft Skills</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {softSkills.map((skill, index) => {
                      const softSkillIcons: { [key: string]: typeof Rocket } = {
                        'Leadership': Zap,
                        'Communication': MessageSquare,
                        'Problem Solving': Brain,
                        'Teamwork': Network,
                        'Time Management': Activity
                      };
                      const SkillIcon = softSkillIcons[skill] || Rocket;
                      
                      return (
                        <motion.div
                          key={index}
                          className="group/skill relative"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ duration: 0.2, delay: 0.45 + index * 0.02 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                        >
                          <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/30 to-primary/20 rounded-lg blur opacity-0 group-hover/skill:opacity-100 transition-opacity" />
                          <span className="relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-background/60 border border-accent/30 text-foreground/80 hover:bg-accent/20 hover:border-accent/50 hover:text-accent transition-all">
                            <SkillIcon size={14} className="flex-shrink-0" />
                            {skill}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Experience Section - Right Side */}
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <ExperienceCard
                key={index}
                exp={exp}
                index={index}
                isInView={isInView}
                getCompanyUrl={getCompanyUrl}
                isLast={index === experiences.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
