'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  WhereWeAreSection,
  Container,
  Title,
  Content,
  MapWrapper,
  MapContainer,
  Marker,
  MarkerPulse,
  MarkerDot,
  Tooltip,
} from './WhereWeAre.styles'

const states = [
  { name: 'Rondônia', top: '280px', left: '27%' },
  { name: 'Goiás', top: '370px', left: '410px' },
  { name: 'Bahia', top: '42%', left: '72%' },
  { name: 'Espírito Santo', top: '398px', left: '547px' },
  { name: 'Rio de Janeiro', top: '68%', left: '73%' },
  { name: 'Paraná', top: '76%', left: '56%' },
]

export default function WhereWeAre() {
  const [hoveredState, setHoveredState] = useState<string | null>(null)

  return (
    <WhereWeAreSection id="onde-estamos">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Title>Onde Estamos</Title>
        </motion.div>

        <Content>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <MapWrapper>
              <MapContainer>
                <Image
                  src="/images/brazil-map.png"
                  alt="Mapa do Brasil"
                  width={800}
                  height={900}
                  style={{ width: '100%', height: 'auto' }}
                />
                
                {states.map((state, index) => (
                  <Marker
                    key={state.name}
                    $top={state.top}
                    $left={state.left}
                    $isHovered={hoveredState === state.name}
                    onMouseEnter={() => setHoveredState(state.name)}
                    onMouseLeave={() => setHoveredState(null)}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  >
                    <MarkerPulse $isHovered={hoveredState === state.name} />
                    <MarkerDot />
                    <Tooltip $isVisible={hoveredState === state.name}>
                      {state.name}
                    </Tooltip>
                  </Marker>
                ))}
              </MapContainer>
            </MapWrapper>
          </motion.div>
        </Content>
      </Container>
    </WhereWeAreSection>
  )
}
