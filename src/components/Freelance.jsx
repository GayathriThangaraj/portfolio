import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

const Freelance = () => {
  const services = [
    {
      id: 1,
      title: 'Website Development',
      icon: '🌐',
      description: 'Create stunning, responsive websites that convert visitors into customers.',
      features: ['Landing pages', 'Business websites', 'Portfolio websites', 'Responsive design'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'PowerPoint Presentation Design',
      icon: '📊',
      description: 'Professional, visually appealing presentations that captivate your audience.',
      features: ['Pitch decks', 'Business presentations', 'Academic presentations', 'Interactive designs'],
      color: 'from-orange-500 to-red-500',
    },
    {
      id: 3,
      title: 'Content Writing',
      icon: '✍️',
      description: 'Engaging, SEO-optimized content that drives traffic and builds authority.',
      features: ['Blog writing', 'Website content', 'Technical writing', 'Copywriting'],
      color: 'from-green-500 to-emerald-500',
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
    <section id="freelance" className="py-20 px-4 bg-dark-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            Freelance <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            I offer professional services to help businesses and individuals achieve their digital goals
          </p>
          <div className="w-20 h-2 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto mt-6"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-xl border border-accent/20 hover:border-accent/50 transition-all duration-300"
            >
              {/* Animated Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>

              {/* Content */}
              <div className="relative p-8 h-full flex flex-col bg-dark-bg/50 backdrop-blur-sm">
                {/* Icon */}
                <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 mb-6 flex-grow">
                  {service.description}
                </p>

                {/* Features */}
                <div className="mb-8">
                  <p className="text-sm text-gray-400 uppercase tracking-wider mb-3 font-semibold">What's Included</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-300">
                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full px-4 py-3 bg-gradient-to-r ${service.color} text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 group/btn`}
                >
                  Get Started
                  <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-accent/10 to-accent-light/10 border border-accent/30 rounded-xl p-12"
        >
          <h3 className="text-3xl font-bold text-white mb-4">Ready to work together?</h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and bring your ideas to life. I'm available for freelance projects starting immediately.
          </p>
          <button className="px-10 py-4 bg-accent hover:bg-accent-light text-dark-bg font-bold text-lg rounded-lg transition-all duration-300 hover:scale-105">
            Hire Me Now
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Freelance
