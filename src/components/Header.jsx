import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Heart, Zap } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Heart className={`w-8 h-8 ${isScrolled ? 'text-primary-600' : 'text-white'} fill-current`} />
                <Zap className={`w-4 h-4 ${isScrolled ? 'text-accent-500' : 'text-orange-300'} absolute -top-1 -right-1`} />
              </div>
              <h1 className={`text-2xl font-bold ${isScrolled ? 'text-gray-800' : 'text-white'} text-shadow`}>
                Nanda Muller
              </h1>
            </div>
          </motion.div>

          <nav className="hidden md:flex space-x-8">
            {['sobre', 'coaching', 'contato'].map((item) => (
              <motion.button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`font-medium capitalize transition-colors duration-200 ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-primary-600' 
                    : 'text-white hover:text-orange-300'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item === 'coaching' ? 'Método' : item}
              </motion.button>
            ))}
          </nav>

          <div className="hidden md:block">
            <motion.button
              className="btn-primary text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Quero Emagrecer Agora!
            </motion.button>
          </div>

          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white/95 backdrop-blur-md rounded-lg mt-2 py-4 shadow-lg"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="flex flex-col space-y-4 px-4">
              {['sobre', 'coaching', 'contato'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-700 hover:text-primary-600 font-medium capitalize py-2 text-left"
                  whileTap={{ scale: 0.95 }}
                >
                  {item === 'coaching' ? 'Método' : item}
                </motion.button>
              ))}
              <motion.button
                className="btn-primary text-sm mt-4"
                whileTap={{ scale: 0.95 }}
              >
                Quero Emagrecer Agora!
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}