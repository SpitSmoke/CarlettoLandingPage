'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Building2, Briefcase, Cog } from 'lucide-react'
import {
  Section,
  Container,
  SectionTitle,
  CardsGrid,
  Card,
  CardIcon,
  CardTitle,
  CardDescription,
} from './ForWho.styles'

const cards = [
  {
    icon: Building2,
    title: 'Prefeituras e órgãos públicos',
    description:
      'Gestão transparente e auditável para frotas do setor público, com prestação de contas automatizada e controle total.',
  },
  {
    icon: Briefcase,
    title: 'Secretarias e autarquias',
    description:
      'Soluções completas para órgãos da administração pública, com auditoria, controle de frota e transparência total.',
  },
  {
    icon: Cog,
    title: 'Máquinas e equipamentos',
    description:
      'Gestão especializada para equipamentos pesados e maquinário, com manutenção preventiva e controle de utilização.',
  },
]

export default function ForWho() {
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
          <SectionTitle>Para quem é nossa solução</SectionTitle>
        </motion.div>

        <CardsGrid>
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card>
                <CardIcon>
                  <card.icon size={32} />
                </CardIcon>
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </Card>
            </motion.div>
          ))}
        </CardsGrid>
      </Container>
    </Section>
  )
}
