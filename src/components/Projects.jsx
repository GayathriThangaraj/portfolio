import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { FaPython, FaReact, FaJava } from 'react-icons/fa'
import { SiSpringboot, SiMysql } from 'react-icons/si'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'AI Proctoring Face Detection System',
      description:
        'Real-time face detection system used for monitoring online exams and detecting suspicious activities. Built with cutting-edge computer vision techniques.',
      tech: ['Python', 'Flask', 'OpenCV'],
      techIcons: [FaPython, null, null],
      image: '🤖',
      github: '#',
      demo: '#',
    },
    {
      id: 2,
      title: 'Full Stack Real Estate Management',
      description:
        'A comprehensive property listing and management platform with authentication, admin dashboard, advanced filtering, and complete CRUD operations.',
      tech: ['React.js', 'Spring Boot', 'MySQL'],
      techIcons: [FaReact, SiSpringboot, SiMysql],
      image: '🏢',
      github: '#',
      demo: '#',
    },
    {
      id: 3,
      title: 'E-Commerce Platform',
      description:
        'Full-stack e-commerce solution with product catalog, shopping cart, payment integration, and order management system.',
      tech: ['React', 'Node.js', 'MongoDB'],
      techIcons: [FaReact, null, null],
      image: '🛒',
      github: '#',
      demo: '#',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="projects" className="py-20 px-4 bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-2 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-xl border border-accent/20 hover:border-accent/50 transition-all duration-300 card-hover"
            >
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent-light/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="relative p-6 h-full flex flex-col bg-dark-card/50 backdrop-blur-sm">
                {/* Project Image Placeholder */}
                <div className="mb-6 h-32 flex items-center justify-center bg-gradient-to-br from-accent/10 to-accent-light/10 rounded-lg text-5xl">
                  {project.image}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-sm mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-3 font-semibold">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-accent/10 border border-accent/30 text-accent text-xs rounded-full hover:bg-accent/20 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 text-accent rounded-lg hover:bg-accent/20 transition-all duration-300 text-sm font-semibold"
                  >
                    <FiGithub /> GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 text-accent rounded-lg hover:bg-accent/20 transition-all duration-300 text-sm font-semibold"
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 bg-accent text-dark-bg font-bold rounded-lg hover:bg-accent-light transition-all duration-300 hover:scale-105">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
