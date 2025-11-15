'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle } from 'lucide-react'
import {
  Section,
  Container,
  SectionTitle,
  Content,
  List,
  ListItem,
  Icon,
  Text,
} from './Security.styles'

const items = [
  'Sistema completo de auditoria com rastreabilidade total',
  'Prestação de contas automatizada e transparente',
  'Histórico detalhado de todas as operações',
  'Controle de alçadas por usuário e hierarquia',
  'Alertas automáticos de irregularidades',
  'Relatórios customizados para gestores',
]

export default function Security() {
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
          <SectionTitle>Segurança e transparência</SectionTitle>
        </motion.div>

        <Content>
          <List>
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ListItem>
                  <Icon>
                    <CheckCircle size={24} />
                  </Icon>
                  <Text>{item}</Text>
                </ListItem>
              </motion.div>
            ))}
          </List>
        </Content>
      </Container>
    </Section>
  )
}
