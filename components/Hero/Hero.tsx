'use client'

import { motion } from 'framer-motion'
import { Truck, Shield, Award } from 'lucide-react'
import {
  HeroSection,
  HeroContainer,
  HeroContent,
  HeroTitle,
  HeroSubtitle,
  CTAGroup,
  PrimaryButton,
  SecondaryButton,
  HeroVisual,
  DashboardMock,
  BadgesContainer,
  Badge,
  BadgeIcon,
  BadgeText,
} from './Hero.styles'

export default function Hero() {
  return (
    <HeroSection>
      <HeroContainer>
        <HeroContent>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <HeroTitle>
              Gestão inteligente de frotas para quem busca{' '}
              <span>excelência e controle</span>
            </HeroTitle>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <HeroSubtitle>
              Reduza custos, aumente eficiência e tenha total transparência na
              gestão da sua frota com mais de 6 anos de expertise.
            </HeroSubtitle>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <CTAGroup>
              <PrimaryButton>Falar com um especialista</PrimaryButton>
              <SecondaryButton>Agendar demonstração</SecondaryButton>
            </CTAGroup>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <BadgesContainer>
              <Badge>
                <BadgeIcon>
                  <Award size={20} />
                </BadgeIcon>
                <BadgeText>+6 anos de experiência</BadgeText>
              </Badge>
              <Badge>
                <BadgeIcon>
                  <Shield size={20} />
                </BadgeIcon>
                <BadgeText>Sistema antifraude</BadgeText>
              </Badge>
              <Badge>
                <BadgeIcon>
                  <Truck size={20} />
                </BadgeIcon>
                <BadgeText>Soluções personalizadas</BadgeText>
              </Badge>
            </BadgesContainer>
          </motion.div>
        </HeroContent>

        <HeroVisual>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <DashboardMock>
              <div className="header">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
              </div>
              <div className="content">
                <div className="chart-bar" style={{ height: '60%' }}></div>
                <div className="chart-bar" style={{ height: '85%' }}></div>
                <div className="chart-bar" style={{ height: '45%' }}></div>
                <div className="chart-bar" style={{ height: '90%' }}></div>
              </div>
            </DashboardMock>
          </motion.div>
        </HeroVisual>
      </HeroContainer>
    </HeroSection>
  )
}
