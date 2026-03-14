import { motion } from 'framer-motion'
import { FaJava, FaPython, FaDatabase, FaJs, FaReact, FaGitAlt, FaAws } from 'react-icons/fa'
import { SiOpenai, SiTableau } from 'react-icons/si'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', icon: FaJava, color: 'from-red-500 to-orange-500' },
        { name: 'Python', icon: FaPython, color: 'from-blue-500 to-yellow-500' },
        { name: 'SQL', icon: FaDatabase, color: 'from-green-500 to-blue-500' },
        { name: 'JavaScript', icon: FaJs, color: 'from-yellow-400 to-yellow-600' },
      ],
    },
    {
      title: 'Web Development',
      skills: [
        { name: 'React.js', icon: FaReact, color: 'from-cyan-400 to-blue-600' },
        { name: 'HTML/CSS', icon: null, color: 'from-orange-500 to-red-500' },
        { name: 'REST APIs', icon: null, color: 'from-purple-500 to-pink-500' },
      ],
    },
    {
      title: 'AI & Data',
      skills: [
        { name: 'Machine Learning', icon: SiOpenai, color: 'from-emerald-500 to-teal-500' },
        { name: 'NLP', icon: null, color: 'from-indigo-500 to-purple-500' },
        { name: 'Data Analysis', icon: SiTableau, color: 'from-rose-500 to-pink-500' },
      ],
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'GitHub', icon: FaGitAlt, color: 'from-gray-700 to-gray-900' },
        { name: 'AWS', icon: FaAws, color: 'from-orange-400 to-yellow-600' },
        { name: 'Postman', icon: null, color: 'from-orange-400 to-red-600' },
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="skills" className="py-20 px-4 bg-dark-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <div className="w-20 h-2 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              className="bg-dark-bg border border-accent/20 rounded-xl p-8 hover:border-accent/50 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-accent mb-6">{category.title}</h3>
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = skill.icon
                  return (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`bg-gradient-to-br ${skill.color} p-0.5 rounded-lg transition-all duration-300 cursor-pointer group`}
                    >
                      <div className="bg-dark-bg rounded-lg p-4 flex flex-col items-center justify-center h-full gap-2">
                        {Icon && (
                          <Icon className="text-2xl group-hover:scale-110 transition-transform duration-300" />
                        )}
                        <span className="text-sm font-semibold text-center text-gray-300 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 bg-dark-bg border border-accent/20 rounded-xl p-8 hover:border-accent/50 transition-all duration-300"
        >
          <h3 className="text-2xl font-bold text-accent mb-4">Additional Skills</h3>
          <div className="flex flex-wrap gap-3">
            {['Selenium', 'Tableau', 'Postman', 'Git', 'Agile', 'Problem Solving', 'UI/UX Design', 'Technical Writing'].map(
              (skill, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-accent/10 border border-accent/30 text-accent rounded-full text-sm font-medium hover:bg-accent/20 transition-all duration-300 cursor-pointer"
                >
                  {skill}
                </motion.span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
