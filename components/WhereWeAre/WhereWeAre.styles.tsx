'use client'

import styled from 'styled-components'
import { motion } from 'framer-motion'

export const WhereWeAreSection = styled.section`
  padding: 120px 20px;
  background: #000000;
  position: relative;

  @media (max-width: 768px) {
    padding: 80px 20px;
  }
`

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`

export const Title = styled.h2`
  font-size: 3rem;
  font-weight: 300;
  text-align: center;
  margin-bottom: 80px;
  color: #fffff;
  letter-spacing: 2px;

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 60px;
  }
`

export const Content = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`

export const MapWrapper = styled.div`
  max-width: 700px;
  width: 100%;
  filter: drop-shadow(0 0 30px rgba(212, 175, 55, 0.3));
  transition: filter 0.3s ease;

  &:hover {
    filter: drop-shadow(0 0 40px rgba(212, 175, 55, 0.5));
  }

  @media (max-width: 768px) {
    max-width: 500px;
  }
`

export const MapContainer = styled.div`
  position: relative;
  width: 100%;
`

export const Marker = styled(motion.div)<{ $top: string; $left: string; $isHovered: boolean }>`
  position: absolute;
  top: ${(props) => props.$top};
  left: ${(props) => props.$left};
  transform: translate(-50%, -50%);
  cursor: pointer;
  z-index: ${(props) => (props.$isHovered ? 10 : 1)};
`

export const MarkerPulse = styled.div<{ $isHovered: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  background: rgba(212, 175, 55, 0.3);
  border-radius: 50%;
  animation: ${(props) => (props.$isHovered ? 'pulse 1s ease-out infinite' : 'pulse 2s ease-out infinite')};

  @keyframes pulse {
    0% {
      transform: translate(-50%, -50%) scale(0.5);
      opacity: 1;
    }
    100% {
      transform: translate(-50%, -50%) scale(2);
      opacity: 0;
    }
  }
`

export const MarkerDot = styled.div`
  position: relative;
  width: 20px;
  height: 20px;
  background: linear-gradient(135deg, #D4AF37 0%, #FFD700 100%);
  border: 3px solid #ffffff;
  border-radius: 50%;
  box-shadow: 0 0 20px rgba(212, 175, 55, 0.8), 0 0 40px rgba(212, 175, 55, 0.4);
  transition: all 0.3s ease;

  ${Marker}:hover & {
    transform: scale(1.3);
    box-shadow: 0 0 30px rgba(212, 175, 55, 1), 0 0 60px rgba(212, 175, 55, 0.6);
  }
`

export const Tooltip = styled.div<{ $isVisible: boolean }>`
  position: absolute;
  top: -45px;
  left: 50%;
  transform: translateX(-50%);
  padding: 8px 16px;
  background: rgba(0, 0, 0, 0.95);
  border: 1px solid #D4AF37;
  border-radius: 6px;
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 300;
  letter-spacing: 1px;
  white-space: nowrap;
  pointer-events: none;
  opacity: ${(props) => (props.$isVisible ? 1 : 0)};
  visibility: ${(props) => (props.$isVisible ? 'visible' : 'hidden')};
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(212, 175, 55, 0.3);

  &::after {
    content: '';
    position: absolute;
    bottom: -6px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-top: 6px solid #D4AF37;
  }
`
