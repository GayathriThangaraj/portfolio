import { motion } from 'framer-motion'

const About = () => {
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="about" className="py-20 px-4 bg-dark-bg">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-2 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="bg-dark-card/50 border border-accent/20 rounded-xl p-8 hover:border-accent/50 transition-all duration-300">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6">
              I'm a passionate Computer Science Engineering student and freelance developer dedicated to
              building intelligent software solutions and helping businesses create modern digital products.
            </p>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              My expertise spans across multiple domains of technology, and I'm particularly driven by challenges
              that combine software development with AI applications, data analysis, and creating impactful user experiences.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="bg-dark-card/50 border border-accent/20 rounded-xl p-6 hover:border-accent/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-accent mb-4">Education</h3>
              <p className="text-lg text-gray-300">
                Computer Science Engineering student with a strong foundation in software development,
                data structures, and algorithms.
              </p>
            </div>

            <div className="bg-dark-card/50 border border-accent/20 rounded-xl p-6 hover:border-accent/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-accent mb-4">Experience</h3>
              <p className="text-lg text-gray-300">
                Building real-world applications and offering freelance services in web development,
                presentation design, and technical content writing.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-dark-card/50 border border-accent/20 rounded-xl p-8 hover:border-accent/50 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-accent mb-4">What I Do</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl mb-3">🤖</div>
                <h4 className="font-semibold text-white mb-2">AI & ML</h4>
                <p className="text-gray-400">Building intelligent applications with machine learning and AI technologies</p>
              </div>
              <div>
                <div className="text-3xl mb-3">⚛️</div>
                <h4 className="font-semibold text-white mb-2">Full-Stack Dev</h4>
                <p className="text-gray-400">Creating complete web solutions from frontend to backend</p>
              </div>
              <div>
                <div className="text-3xl mb-3">📊</div>
                <h4 className="font-semibold text-white mb-2">Data Analysis</h4>
                <p className="text-gray-400">Extracting insights from data and creating visualizations</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
