'use client'

import styled from 'styled-components'

export const Section = styled.section`
  background: #0a0a0a;
  padding: 120px 20px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 1px;
    background: linear-gradient(
      to right,
      transparent,
      #d4af37,
      transparent
    );
  }
`

export const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`

export const SectionTitle = styled.h2`
  font-size: 42px;
  font-weight: 700;
  color: #d4af37;
  text-align: center;
  margin: 0 0 80px;

  @media (max-width: 768px) {
    font-size: 32px;
    margin-bottom: 60px;
  }
`

export const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const StepCard = styled.div`
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 16px;
  padding: 32px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(to right, #d4af37, #f4d03f);
  }

  &:hover {
    transform: scale(1.02);
    border-color: #d4af37;
    box-shadow: 0 8px 32px rgba(212, 175, 55, 0.2);
  }
`

export const StepNumber = styled.div`
  font-size: 48px;
  font-weight: 700;
  color: rgba(212, 175, 55, 0.2);
  margin-bottom: 16px;
`

export const StepIcon = styled.div`
  color: #d4af37;
  margin-bottom: 24px;
`

export const StepTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 12px;
`

export const StepDescription = styled.p`
  font-size: 15px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
`
