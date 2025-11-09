import { Experience, Education, Project } from '../types';

export const experiences: Experience[] = [
  {
    title: 'Full-Stack Software Developer Co-Op',
    company: 'University of Cincinnati — ITSC',
    dateRange: 'Oct 2024 - Present',
    location: 'Cincinnati, OH',
    description: '',
    bullets: [
      'Built a microservices-based assessment platform from the ground up, replacing a legacy FileMaker system that couldn\'t handle concurrent users. Designed the architecture with Node.js and TypeScript, implementing Redis caching and PostgreSQL connection pooling to handle the increased load.',
      'Created a secure API layer with JWT authentication and Zod schema validation. Implemented rate limiting to protect against abuse while maintaining sub-100ms response times even during peak usage periods.',
      'Set up a complete CI/CD pipeline using GitHub Actions that automatically builds Docker containers and deploys to Azure Container Instances. Integrated Liquibase for database migrations, allowing schema updates without service downtime.',
      'Developed an asynchronous job processing system using BullMQ and Redis queues. This eliminated the need for manual data imports and allowed the team to process district data in the background while continuing other work.'
    ]
  },
  {
    title: 'Research Assistant',
    company: 'University of Cincinnati',
    dateRange: 'Aug 2024 - Oct 2024',
    location: 'Ohio, USA',
    description: '',
    bullets: [
      'Built a distributed system for AI content generation using FastAPI and LangChain, designed to handle multiple concurrent research requests. The architecture used Azure Functions for serverless processing, allowing the system to scale based on demand.',
      'Developed a machine learning pipeline that could identify AI-generated academic submissions. Experimented with different models including XGBoost and BERT embeddings, fine-tuning the approach to improve detection accuracy for educational content.',
      'Created comprehensive security documentation and deployment guides for Azure cloud infrastructure. This included setting up proper IAM roles, implementing key rotation policies, and configuring network isolation to meet university security requirements.'
    ]
  },
  {
    title: 'Associate Software Engineer, R&D',
    company: 'Informatica',
    dateRange: 'June 2021 - Aug 2024',
    location: 'Bengaluru, India',
    description: '',
    bullets: [
      'Designed and built a distributed data ingestion system that processed messages from multiple sources and reliably delivered them to cloud storage. Used C++ for high-performance processing, Apache Kafka for message queuing, and integrated with Azure Data Lake Storage to handle enterprise-scale data volumes.',
      'Refactored the JMS connector to support both ActiveMQ and IBM MQ message brokers. The redesign used asynchronous I/O patterns instead of synchronous blocking calls, significantly improving the system\'s ability to handle high-throughput scenarios.',
      'Optimized the Google BigQuery connector by implementing connection pooling and intelligent retry mechanisms with exponential backoff. Added circuit breaker patterns to prevent cascading failures, which improved both performance and cost efficiency.',
      'Built diagnostic tools in C++ that helped the team quickly identify issues with TLS/SSL connections, proxy configurations, and performance bottlenecks. These tools became essential for debugging production issues and reduced troubleshooting time significantly.',
      'Integrated OpenTelemetry and Prometheus to provide real-time visibility into system health across all distributed connectors. This observability layer helped the team identify and resolve issues before they impacted customers.'
    ]
  }
];

export const education: Education[] = [
  {
    degree: 'Master of Science in Information Technology',
    institution: 'University of Cincinnati',
    dateRange: 'Expected Dec 2025',
    description: 'GPA: 3.98. Advanced studies in Information Technology with focus on software development, cloud technologies, distributed systems, and emerging technologies like AI and LLMs.'
  },
  {
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'CVR College of Engineering',
    dateRange: '2017 - 2021',
    description: 'Solid foundation in Computer Science with comprehensive coursework in software engineering, data structures, algorithms, database systems, and software development methodologies.'
  }
];

export const skillCategories: { category: string; skills: string[] }[] = [
  {
    category: 'Programming Languages',
    skills: ['C++', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Java']
  },
  {
    category: 'Frameworks/Libraries',
    skills: ['Node.js', 'Express.js', 'React.js', 'FastAPI', 'LangChain', 'Tailwind CSS']
  },
  {
    category: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Snowflake', 'Redis']
  },
  {
    category: 'Messaging/Caching',
    skills: ['Apache Kafka', 'Redis', 'BullMQ']
  },
  {
    category: 'DevOps/Tools',
    skills: ['Git', 'CI/CD (GitHub/GitLab Actions)', 'Docker', 'Liquibase', 'Kubernetes', 'Jenkins']
  },
  {
    category: 'Cloud Platforms',
    skills: ['AWS (EC2, S3, RDS)', 'Azure (Container Instances, Data Factory)', 'GCP (BigQuery)']
  },
  {
    category: 'Frameworks/Concepts',
    skills: ['REST APIs', 'OAuth2/JWT', 'Microservices', 'Clean Architecture', 'Distributed Systems', 'LLM Integration']
  }
];

export const softSkills: string[] = [
  'Leadership', 'Communication', 'Problem Solving', 'Teamwork', 'Time Management'
];

export const projects: Project[] = [
  {
    title: 'OCAT Project (UC ITSC)',
    description: 'Developed a full-stack assessment platform with React UI, secure Bcrypt authentication, and REST APIs on Express/PostgreSQL, implementing Clean Architecture principles that improved maintainability and reduced onboarding time by 50%.',
    technologies: ['React', 'Express', 'PostgreSQL', 'Sequelize', 'Bcrypt'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80',
    githubUrl: '#',
    liveUrl: '#'
  },
  {
    title: 'PosturePro: AI Fitness Coach',
    description: 'Built an AI-driven posture correction system using pose estimation with 33 key body landmarks, delivering real-time feedback under 0.3s latency and improving exercise form accuracy by 40%.',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'React', 'Firebase'],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80',
    githubUrl: '#',
    liveUrl: '#'
  },
  {
    title: 'AI-Powered Knowledge Retrieval (RAG) System',
    description: 'Built a full-stack RAG system with caching and observability, reducing query latency by 50% and supporting scalable multi-user access.',
    technologies: ['LangChain', 'GPT-4', 'Spring Boot', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop&q=80',
    githubUrl: '#',
    liveUrl: '#'
  }
];

export const aboutText = `I'm a Full-Stack Software Developer with a passion for building scalable, high-performance systems. Currently working as a Co-op at University of Cincinnati ITSC, where I architect microservices, optimize database performance, and deploy containerized solutions on Azure.

Previously, I spent over 3 years at Informatica as an Associate Software Engineer in R&D, where I designed distributed data ingestion pipelines handling 1M+ messages/hour, optimized cloud connectors, and enhanced system observability. My experience spans from C++ multithreading and Kafka-based event systems to modern TypeScript microservices with Redis caching.

I'm pursuing my Master's in Information Technology at UC with a 3.98 GPA, focusing on distributed systems, cloud architecture, and AI/LLM integration. I'm passionate about clean code, performance optimization, and building systems that scale.`;

export const stats = {
  experience: '4+',
  connections: '500+',
  followers: '1,139'
};

