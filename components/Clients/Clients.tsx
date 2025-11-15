'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Section,
  Container,
  SectionTitle,
  LogosGrid,
  LogoPlaceholder,
  TestimonialsContainer,
  Testimonial,
  Quote,
  Author,
  AuthorRole,
} from './Clients.styles'

const testimonials = [
  {
    quote:
      'A Carletto transformou nossa gestão de frota. Reduzimos custos em 35% no primeiro ano e ganhamos transparência total nos processos.',
    author: 'Maria Silva',
    role: 'Secretária de Administração - Prefeitura Municipal',
  },
  {
    quote:
      'Excelente sistema de controle e prestação de contas. A rede credenciada atende todas as nossas necessidades com qualidade.',
    author: 'João Santos',
    role: 'Diretor de Operações - Empresa de Logística',
  },
]

export default function Clients() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <Section ref={ref}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Quem confia na Carletto</SectionTitle>
        </motion.div>

        <LogosGrid>
          {[1, 2, 3, 4, 5, 6].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <LogoPlaceholder>Cliente {item}</LogoPlaceholder>
            </motion.div>
          ))}
        </LogosGrid>

        <TestimonialsContainer>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
            >
              <Testimonial>
                <Quote>&ldquo;{testimonial.quote}&rdquo;</Quote>
                <Author>{testimonial.author}</Author>
                <AuthorRole>{testimonial.role}</AuthorRole>
              </Testimonial>
            </motion.div>
          ))}
        </TestimonialsContainer>
      </Container>
    </Section>
  )
}
