import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiArrowRight } from 'react-icons/fi'

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const fullText = 'Building intelligent software solutions'
  const roles = ['Software Developer', 'React Developer', 'AI Enthusiast', 'Freelance Web Creator']
  const [currentRole, setCurrentRole] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [roleText, setRoleText] = useState('')

  // Typing animation for main title
  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 30)
    return () => clearInterval(timer)
  }, [])

  // Typing animation for roles
  useEffect(() => {
    const currentRoleText = roles[currentRole]
    let timer

    if (!isDeleting) {
      timer = setTimeout(() => {
        if (roleText.length < currentRoleText.length) {
          setRoleText(currentRoleText.slice(0, roleText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 1500)
        }
      }, 100)
    } else {
      timer = setTimeout(() => {
        if (roleText.length > 0) {
          setRoleText(roleText.slice(0, roleText.length - 1))
        } else {
          setIsDeleting(false)
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }
      }, 50)
    }

    return () => clearTimeout(timer)
  }, [roleText, isDeleting, currentRole])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-4 bg-gradient-to-b from-dark-bg to-dark-card/50"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        {/* Left Content */}
        <div className="space-y-8">
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold leading-tight">
              <span className="gradient-text">Gayathri</span>
              <br />
              <span className="text-white">Thangaraj</span>
            </h1>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-2">
            <div className="h-20 flex items-center">
              <p className="text-2xl md:text-4xl text-accent-light font-bold">
                {roleText}
                <span className="animate-pulse">|</span>
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-dark-card/50 border border-accent/20 rounded-lg p-6">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              {displayText}
              <span className="animate-pulse">.</span>
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-accent hover:bg-accent-light text-dark-bg font-bold py-4 px-10 text-lg rounded-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              View Projects
              <FiArrowRight />
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-dark-bg font-bold py-4 px-10 text-lg rounded-lg flex items-center justify-center gap-2 transition-all duration-300"
            >
              <FiDownload />
              Download CV
            </motion.a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-accent/20 border border-accent/50 text-accent rounded-lg hover:bg-accent/30 transition-all duration-300 text-lg font-semibold"
            >
              Hire Me
            </motion.button>
          </motion.div>
        </div>

        {/* Right - Profile Image Placeholder */}
        <motion.div
          variants={itemVariants}
          className="relative h-96 md:h-full"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative w-72 h-72 md:w-96 md:h-96"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-light rounded-2xl opacity-20 blur-2xl"></div>
              <img
                src="/profile.jpg"
                alt="Gayathri Thangaraj"
                className="w-full h-full object-cover rounded-2xl border-2 border-accent/30"
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
