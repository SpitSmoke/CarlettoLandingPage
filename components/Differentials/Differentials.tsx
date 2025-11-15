'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Shield, Settings, Users, TrendingDown, CheckCircle } from 'lucide-react'
import {
  Section,
  Container,
  SectionTitle,
  Grid,
  DifferentialCard,
  IconWrapper,
  Title,
  Description,
} from './Differentials.styles'

const differentials = [
  {
    icon: Award,
    title: '+15 anos de experiência',
    description: 'Expertise consolidada em gestão de frotas de todos os portes',
  },
  {
    icon: Shield,
    title: 'Sistema antifraude',
    description: 'Tecnologia avançada para prevenir irregularidades e garantir segurança',
  },
  {
    icon: Settings,
    title: 'Solução customizada',
    description: 'Adaptamos o sistema às necessidades específicas do seu negócio',
  },
  {
    icon: Users,
    title: 'Rede de parceiros',
    description: 'Ampla rede credenciada de oficinas e fornecedores qualificados',
  },
  {
    icon: TrendingDown,
    title: 'Redução de custos',
    description: 'Economia comprovada em manutenção e operação da frota',
  },
  {
    icon: CheckCircle,
    title: 'Suporte dedicado',
    description: 'Equipe especializada disponível para atender suas demandas',
  },
]

export default function Differentials() {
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
          <SectionTitle>Diferenciais da Carletto</SectionTitle>
        </motion.div>

        <Grid>
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <DifferentialCard>
                <IconWrapper>
                  <item.icon size={32} />
                </IconWrapper>
                <Title>{item.title}</Title>
                <Description>{item.description}</Description>
              </DifferentialCard>
            </motion.div>
          ))}
        </Grid>
      </Container>
    </Section>
  )
}
