'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Section,
  Container,
  SectionTitle,
  StepsContainer,
  Step,
  StepNumber,
  StepContent,
  StepTitle,
  StepDescription,
  Connector,
} from './HowToHire.styles'

const steps = [
  {
    number: '1',
    title: 'Diagnóstico',
    description:
      'Análise completa da sua operação para entender necessidades e desafios específicos.',
  },
  {
    number: '2',
    title: 'Proposta customizada',
    description:
      'Desenvolvemos uma solução sob medida para sua realidade e objetivos.',
  },
  {
    number: '3',
    title: 'Implantação e treinamento',
    description:
      'Configuração do sistema e capacitação completa da sua equipe.',
  },
  {
    number: '4',
    title: 'Acompanhamento contínuo',
    description:
      'Suporte dedicado e monitoramento constante para garantir os melhores resultados.',
  },
]

export default function HowToHire() {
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
          <SectionTitle>Como contratar</SectionTitle>
        </motion.div>

        <StepsContainer>
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Step>
                <StepNumber>{step.number}</StepNumber>
                <StepContent>
                  <StepTitle>{step.title}</StepTitle>
                  <StepDescription>{step.description}</StepDescription>
                </StepContent>
                {index < steps.length - 1 && <Connector />}
              </Step>
            </motion.div>
          ))}
        </StepsContainer>
      </Container>
    </Section>
  )
}
