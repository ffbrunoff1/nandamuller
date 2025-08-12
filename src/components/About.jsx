import React from 'react'
import { motion } from 'framer-motion'
import { Award, Users, Target, Heart, CheckCircle, Star } from 'lucide-react'

export default function About() {
  const stats = [
    { number: '1.500+', label: 'Pessoas Transformadas', icon: Users },
    { number: '98%', label: 'Taxa de Sucesso', icon: Target },
    { number: '5+', label: 'Anos de Experiência', icon: Award },
    { number: '4.9/5', label: 'Avaliação dos Clientes', icon: Star }
  ]

  const benefits = [
    'Método 100% personalizado para seu perfil',
    'Reeducação alimentar sem sofrimento',
    'Acompanhamento psicológico incluso',
    'Receitas práticas e saborosas',
    'Suporte 24h via WhatsApp',
    'Garantia de resultados em 30 dias'
  ]

  return (
    <section id="sobre" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold gradient-text mb-6"
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            Por Que Escolher o Método Nanda Muller?
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <strong>"Emagrecer é mais do que perder peso, é ganhar vida!"</strong>
            <br />
            Descubra como milhares de pessoas já transformaram suas vidas com nosso método exclusivo.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Nanda Muller</h3>
                  <p className="text-primary-600 font-semibold">Nutricionista Especialista</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Como nutricionista especializada em emagrecimento, desenvolvi um método único que combina 
                ciência nutricional, psicologia alimentar e acompanhamento personalizado. Minha missão é 
                ajudar você a conquistar não apenas o peso ideal, mas uma relação saudável com a comida 
                e com seu corpo.
              </p>
              
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3"
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
              
              <motion.button
                className="btn-primary mt-8 w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Quero Conhecer o Método
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <motion.div
                    key={index}
                    className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                    whileInView={{ opacity: 1, y: 0 }}
                    initial={{ opacity: 0, y: 30 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-800 mb-2">{stat.number}</h4>
                    <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  </motion.div>
                )
              })}
            </div>

            <motion.div
              className="mt-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-6 text-white text-center"
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-xl font-bold mb-2">🎯 Resultado Garantido</h4>
              <p className="text-orange-100">
                Se você não ver resultados em 30 dias seguindo nosso método, 
                devolvemos 100% do seu investimento!
              </p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="text-center"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 shadow-lg border border-green-100">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Pronta para Sua Transformação?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Não deixe mais um dia passar sonhando com o corpo que você merece. 
              Comece hoje mesmo sua jornada rumo a uma versão mais saudável e feliz de você!
            </p>
            <motion.button
              className="btn-primary text-lg px-12"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Sim, Quero Me Transformar!
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}