import { motion } from 'framer-motion'
import { FiAward, FiCheckCircle } from 'react-icons/fi'

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: '1st Prize – Women Safety Ideathon',
      year: '2024',
      description:
        'Won first prize for an innovative AI-powered women safety application that helps prevent crimes and emergencies.',
      category: 'Award',
      icon: FiAward,
    },
    {
      id: 2,
      title: 'Finalist – Smart India Hackathon',
      year: '2023',
      description:
        'Selected as a finalist in one of India\'s largest hackathons with a real-time problem-solving project.',
      category: 'Achievement',
      icon: FiCheckCircle,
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="achievements" className="py-20 px-4 bg-dark-bg">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            Achievements & <span className="gradient-text">Awards</span>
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
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={achievement.id}
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="group relative overflow-hidden rounded-xl border border-accent/20 hover:border-accent/50 transition-all duration-300"
              >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-accent-light/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative p-8 bg-dark-card/50 backdrop-blur-sm flex items-start gap-6">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="flex-shrink-0"
                  >
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-white text-2xl">
                      <Icon />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="flex-grow">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                        {achievement.title}
                      </h3>
                      <span className="px-3 py-1 bg-accent/10 border border-accent/30 text-accent text-xs font-semibold rounded-full whitespace-nowrap">
                        {achievement.year}
                      </span>
                    </div>

                    <p className="text-sm text-accent mb-3 uppercase tracking-wider font-semibold">
                      {achievement.category}
                    </p>

                    <p className="text-gray-300 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Additional Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { number: '15+', label: 'Projects Completed' },
            { number: '10+', label: 'Happy Clients' },
            { number: '2+', label: 'Years Experience' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="text-center p-6 bg-dark-card/50 border border-accent/20 rounded-xl hover:border-accent/50 transition-all duration-300"
            >
              <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.number}</p>
              <p className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements
