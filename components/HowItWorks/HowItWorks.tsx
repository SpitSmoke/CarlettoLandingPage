'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { UserPlus, ClipboardList, Network, FileBarChart } from 'lucide-react'
import {
  Section,
  Container,
  SectionTitle,
  StepsGrid,
  StepCard,
  StepNumber,
  StepIcon,
  StepTitle,
  StepDescription,
} from './HowItWorks.styles'

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Cadastro da frota',
    description:
      'Cadastre todos os veículos e equipamentos com informações completas para gestão eficiente.',
  },
  {
    number: '02',
    icon: ClipboardList,
    title: 'Abertura de Ordens de Serviço',
    description:
      'Crie ordens de serviço de forma simples e rápida, com controle de aprovação e alçadas.',
  },
  {
    number: '03',
    icon: Network,
    title: 'Rede credenciada',
    description:
      'Acesso à nossa ampla rede de oficinas e fornecedores credenciados em todo o país.',
  },
  {
    number: '04',
    icon: FileBarChart,
    title: 'Relatórios e auditoria',
    description:
      'Relatórios detalhados e sistema de auditoria para total transparência e controle.',
  },
]

export default function HowItWorks() {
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
          <SectionTitle>Como funciona o sistema</SectionTitle>
        </motion.div>

        <StepsGrid>
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <StepCard>
                <StepNumber>{step.number}</StepNumber>
                <StepIcon>
                  <step.icon size={40} />
                </StepIcon>
                <StepTitle>{step.title}</StepTitle>
                <StepDescription>{step.description}</StepDescription>
              </StepCard>
            </motion.div>
          ))}
        </StepsGrid>
      </Container>
    </Section>
  )
}
