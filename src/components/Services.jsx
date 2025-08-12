import React from 'react'
import { motion } from 'framer-motion'
import { Clock, Users, Calendar, MessageCircle, Target, Award, Gift, Zap } from 'lucide-react'

export default function Services() {
  const packages = [
    {
      name: 'Coaching Intensivo',
      duration: '3 meses',
      price: 'R$ 997',
      originalPrice: 'R$ 1.497',
      icon: Zap,
      popular: true,
      features: [
        'Avaliação nutricional completa',
        'Plano alimentar personalizado',
        'Acompanhamento semanal individual',
        'Suporte 24h via WhatsApp',
        'Receitas exclusivas',
        'Grupo VIP no Telegram',
        'E-book de receitas fit',
        'Planilha de exercícios',
        'Garantia de 30 dias'
      ],
      bonus: [
        'BÔNUS: Curso de Mindset Emagrecedor',
        'BÔNUS: Lista de compras inteligente',
        'BÔNUS: 50 receitas detox'
      ]
    },
    {
      name: 'Transformação Completa',
      duration: '6 meses',
      price: 'R$ 1.597',
      originalPrice: 'R$ 2.997',
      icon: Target,
      premium: true,
      features: [
        'Tudo do plano anterior',
        'Acompanhamento bi-semanal',
        'Consultoria nutricional mensal',
        'Planejamento de refeições',
        'Análise de exames laboratoriais',
        'Orientação para atividade física',
        'Suporte psicológico incluso',
        'Mentoria de hábitos saudáveis',
        'Acesso vitalício ao material'
      ],
      bonus: [
        'BÔNUS: Programa de Exercícios em Casa',
        'BÔNUS: Masterclass de Preparação Mental',
        'BÔNUS: Kit de Suplementação Básica'
      ]
    }
  ]

  const testimonials = [
    {
      name: 'Maria Silva',
      result: 'Perdeu 18kg em 4 meses',
      text: 'Nunca pensei que fosse possível emagrecer sem passar fome. O método da Nanda me ensinou a me alimentar de forma saudável e prazerosa.',
      rating: 5
    },
    {
      name: 'Ana Costa',
      result: 'Perdeu 12kg em 3 meses',
      text: 'Além de perder peso, ganhei autoestima e disposição. O acompanhamento é incrível, me sinto apoiada o tempo todo.',
      rating: 5
    },
    {
      name: 'Carla Oliveira',
      result: 'Perdeu 25kg em 6 meses',
      text: 'Transformação completa! Não só do corpo, mas da mente. Hoje tenho uma relação saudável com a comida.',
      rating: 5
    }
  ]

  const faq = [
    {
      question: 'O método funciona para qualquer idade?',
      answer: 'Sim! O método é adaptado para cada faixa etária e condição de saúde, sempre com acompanhamento personalizado.'
    },
    {
      question: 'Preciso fazer dietas restritivas?',
      answer: 'Não! Nossa abordagem foca na reeducação alimentar, ensinando você a fazer escolhas saudáveis sem privações extremas.'
    },
    {
      question: 'E se eu não conseguir seguir o plano?',
      answer: 'Oferecemos suporte constante e ajustamos o plano sempre que necessário. Nosso foco é no seu sucesso!'
    },
    {
      question: 'Os resultados são duradouros?',
      answer: 'Sim! Como trabalhamos com mudança de hábitos e não dietas temporárias, os resultados são sustentáveis a longo prazo.'
    },
    {
      question: 'Existe garantia?',
      answer: 'Oferecemos garantia de 30 dias. Se não ver resultados seguindo nosso método, devolvemos seu investimento.'
    }
  ]

  return (
    <section id="coaching" className="section-padding bg-gradient-to-br from-white via-gray-50 to-primary-50">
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
            Escolha Sua Transformação
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Nossos programas são desenhados para diferentes objetivos e ritmos de vida. 
            Escolha o que melhor se adapta ao seu perfil e comece sua jornada hoje!
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {packages.map((pkg, index) => {
            const IconComponent = pkg.icon
            return (
              <motion.div
                key={index}
                className={`relative bg-white rounded-3xl p-8 shadow-2xl border-2 ${
                  pkg.popular ? 'border-primary-500' : pkg.premium ? 'border-accent-500' : 'border-gray-200'
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-500 text-white px-6 py-2 rounded-full font-bold text-sm">
                      MAIS POPULAR
                    </span>
                  </div>
                )}
                
                {pkg.premium && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent-500 text-white px-6 py-2 rounded-full font-bold text-sm">
                      MELHOR CUSTO-BENEFÍCIO
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                    pkg.popular ? 'bg-primary-500' : pkg.premium ? 'bg-accent-500' : 'bg-gray-500'
                  }`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-4">{pkg.duration} de acompanhamento</p>
                  
                  <div className="mb-6">
                    <span className="text-gray-400 line-through text-lg">{pkg.originalPrice}</span>
                    <div className="text-4xl font-bold text-gray-800 mb-2">{pkg.price}</div>
                    <p className="text-sm text-gray-600">ou 12x de R$ {Math.round(parseInt(pkg.price.replace('R$ ', '').replace('.', '')) / 12)}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, fIndex) => (
                    <motion.div
                      key={fIndex}
                      className="flex items-center space-x-3"
                      whileInView={{ opacity: 1, x: 0 }}
                      initial={{ opacity: 0, x: -20 }}
                      transition={{ delay: fIndex * 0.05 }}
                    >
                      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-6 mb-8">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                    <Gift className="w-5 h-5 text-accent-500 mr-2" />
                    Bônus Exclusivos:
                  </h4>
                  <div className="space-y-2">
                    {pkg.bonus.map((bonus, bIndex) => (
                      <motion.div
                        key={bIndex}
                        className="text-accent-600 font-medium text-sm"
                        whileInView={{ opacity: 1, x: 0 }}
                        initial={{ opacity: 0, x: -20 }}
                        transition={{ delay: bIndex * 0.1 }}
                      >
                        {bonus}
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl ${
                    pkg.popular 
                      ? 'bg-primary-500 hover:bg-primary-600 text-white' 
                      : pkg.premium 
                      ? 'bg-accent-500 hover:bg-accent-600 text-white'
                      : 'bg-gray-800 hover:bg-gray-900 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Garantir Minha Vaga Agora!
                </motion.a>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Veja os Resultados de Quem Já Se Transformou
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                
                <h4 className="font-bold text-gray-800 mb-2">{testimonial.name}</h4>
                <p className="text-primary-600 font-semibold mb-3">{testimonial.result}</p>
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Perguntas Frequentes
          </h3>
          
          <div className="space-y-6">
            {faq.map((item, index) => (
              <motion.div
                key={index}
                className="border-b border-gray-200 pb-6"
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <h4 className="font-bold text-gray-800 mb-3 text-lg">{item.question}</h4>
                <p className="text-gray-600">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="text-center mt-16"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">
              ⚡ Oferta por Tempo Limitado!
            </h3>
            <p className="text-xl mb-6 text-orange-100">
              Últimas vagas com desconto especial. Não perca a chance de transformar sua vida!
            </p>
            <motion.a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary-600 font-bold py-4 px-12 rounded-full hover:bg-orange-50 transition-colors duration-300 shadow-xl inline-block text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Garantir Desconto Agora!
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}