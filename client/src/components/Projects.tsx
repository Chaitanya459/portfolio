import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { 
  Code, 
  Database, 
  Lock, 
  Brain, 
  Camera, 
  Cloud, 
  Container,
  FileCode,
  Server
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { Project } from '../types';

// Technology icon mapping
const getTechIcon = (tech: string) => {
  const techLower = tech.toLowerCase();
  if (techLower.includes('react')) return Code;
  if (techLower.includes('express') || techLower.includes('node')) return Server;
  if (techLower.includes('postgresql') || techLower.includes('database') || techLower.includes('sequelize')) return Database;
  if (techLower.includes('bcrypt') || techLower.includes('auth')) return Lock;
  if (techLower.includes('python') || techLower.includes('tensorflow') || techLower.includes('ai') || techLower.includes('gpt') || techLower.includes('langchain')) return Brain;
  if (techLower.includes('opencv') || techLower.includes('camera')) return Camera;
  if (techLower.includes('firebase') || techLower.includes('redis') || techLower.includes('cloud')) return Cloud;
  if (techLower.includes('docker') || techLower.includes('container')) return Container;
  if (techLower.includes('spring') || techLower.includes('typescript')) return FileCode;
  return Code; // Default icon
};

// Project Card Component
const ProjectCard = ({ project, index, isInView, getTechIcon }: { 
  project: Project; 
  index: number; 
  isInView: boolean;
  getTechIcon: (tech: string) => typeof Code;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
      className="group relative overflow-hidden rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300 bg-gradient-to-br from-secondary/30 to-secondary/10 cursor-pointer"
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        y: -12, 
        scale: 1.02,
        rotateY: mousePosition.x > 0 ? (mousePosition.x / 10) : 0,
        rotateX: mousePosition.y > 0 ? -(mousePosition.y / 20) : 0,
      }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.15), transparent 50%)`
        }}
      />
      <motion.div
        className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-accent/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={false}
      />
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden bg-secondary">
        {project.image ? (
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.5 }}
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 via-primary/10 to-secondary flex items-center justify-center">
            <div className="text-foreground/40 text-sm">Project Image</div>
          </div>
        )}
        
        {/* Gradient overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"
          initial={{ opacity: 0.7 }}
          whileHover={{ opacity: 0.3 }}
        />
      </div>
      
      {/* Content section */}
      <div className="relative z-10 p-6 space-y-4">
        {/* Title */}
        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        {/* Description */}
        <div className="space-y-2">
          <p className="text-foreground/70 text-sm leading-relaxed">
            {project.description}
          </p>
        </div>
        
        {/* Tech Stack with Icons */}
        <div className="pt-4 border-t border-border/50">
          <p className="text-xs font-semibold text-foreground/60 mb-3 uppercase tracking-wide">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech: string, techIndex: number) => {
              const Icon = getTechIcon(tech);
              return (
                <motion.div
                  key={techIndex}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-secondary border border-border/50 text-xs text-foreground/80 hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-all"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.3 + techIndex * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Icon size={14} className="flex-shrink-0" />
                  <span>{tech}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const categories = ['All', 'Web Development', 'AI/ML', 'Full-Stack'];

  // Helper function to count projects for each category
  const getProjectCount = (category: string) => {
    if (category === 'All') return projects.length;
    
    return projects.filter(p => {
      if (category === 'Web Development') {
        // Projects with React, Express, or Node.js
        return p.technologies.some(t => {
          const tech = t.toLowerCase();
          return tech.includes('react') || tech.includes('express') || tech.includes('node');
        });
      }
      if (category === 'AI/ML') {
        // Projects with AI/ML technologies
        return p.technologies.some(t => {
          const tech = t.toLowerCase();
          return tech.includes('python') || tech.includes('gpt') || tech.includes('tensorflow') || 
                 tech.includes('langchain') || tech.includes('xgboot') || tech.includes('bert') ||
                 tech.includes('opencv');
        });
      }
      if (category === 'Full-Stack') {
        // Projects with both frontend (React/Express/Node) and backend (DB/Server) technologies
        const hasFrontend = p.technologies.some(t => {
          const tech = t.toLowerCase();
          return tech.includes('react') || tech.includes('express') || tech.includes('node');
        });
        const hasBackend = p.technologies.some(t => {
          const tech = t.toLowerCase();
          return tech.includes('postgresql') || tech.includes('sequelize') || tech.includes('redis') ||
                 tech.includes('spring') || tech.includes('firebase') || tech.includes('express') || 
                 tech.includes('node');
        });
        return hasFrontend && hasBackend && p.technologies.length >= 4;
      }
      return true;
    }).length;
  };

  const filteredProjects = selectedFilter === 'All' 
    ? projects 
    : projects.filter(p => {
        if (selectedFilter === 'Web Development') {
          return p.technologies.some(t => {
            const tech = t.toLowerCase();
            return tech.includes('react') || tech.includes('express') || tech.includes('node');
          });
        }
        if (selectedFilter === 'AI/ML') {
          return p.technologies.some(t => {
            const tech = t.toLowerCase();
            return tech.includes('python') || tech.includes('gpt') || tech.includes('tensorflow') || 
                   tech.includes('langchain') || tech.includes('xgboot') || tech.includes('bert') ||
                   tech.includes('opencv');
          });
        }
        if (selectedFilter === 'Full-Stack') {
          const hasFrontend = p.technologies.some(t => {
            const tech = t.toLowerCase();
            return tech.includes('react') || tech.includes('express') || tech.includes('node');
          });
          const hasBackend = p.technologies.some(t => {
            const tech = t.toLowerCase();
            return tech.includes('postgresql') || tech.includes('sequelize') || tech.includes('redis') ||
                   tech.includes('spring') || tech.includes('firebase') || tech.includes('express') || 
                   tech.includes('node');
          });
          return hasFrontend && hasBackend && p.technologies.length >= 4;
        }
        return true;
      });

  return (
    <section id="work" className="py-16 bg-background" ref={ref}>
      <div className="container max-w-6xl mx-auto">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
        </motion.div>

        {/* Filter */}
        <motion.div
          className="flex flex-wrap items-center gap-3 mb-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span className="text-sm font-medium text-foreground/70 mr-2">Filter by:</span>
          {categories.map((category) => {
            const count = getProjectCount(category);
            
            return (
              <button
                key={category}
                onClick={() => setSelectedFilter(category)}
                className={`text-sm px-5 py-2.5 rounded-full border transition-all font-medium ${
                  selectedFilter === category
                    ? 'bg-primary/10 border-primary/50 text-primary shadow-sm'
                    : 'bg-background border-border/50 text-foreground/70 hover:border-primary/30 hover:bg-secondary/30'
                }`}
              >
                {category} {category !== 'All' && <span className="text-foreground/50">({count})</span>}
              </button>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            return (
              <ProjectCard 
                key={project.title}
                project={project}
                index={index}
                isInView={isInView}
                getTechIcon={getTechIcon}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
