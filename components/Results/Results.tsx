'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Section,
  Container,
  SectionTitle,
  ResultsGrid,
  ResultCard,
  Number,
  Label,
} from './Results.styles'

const results = [
  {
    number: '30%',
    label: 'Redução no custo de manutenção',
  },
  {
    number: '45%',
    label: 'Menos veículos parados',
  },
  {
    number: '95%',
    label: 'Mais previsibilidade orçamentária',
  },
]

export default function Results() {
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
          <SectionTitle>Resultados em números</SectionTitle>
        </motion.div>

        <ResultsGrid>
          {results.map((result, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <ResultCard>
                <Number>{result.number}</Number>
                <Label>{result.label}</Label>
              </ResultCard>
            </motion.div>
          ))}
        </ResultsGrid>
      </Container>
    </Section>
  )
}
