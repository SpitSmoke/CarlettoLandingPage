'use client'

import styled from 'styled-components'

export const Section = styled.section`
  background: #000;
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

export const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`

export const Card = styled.div`
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.05), rgba(0, 0, 0, 0.5));
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 16px;
  padding: 40px;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.02);
    border-color: rgba(212, 175, 55, 0.5);
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(0, 0, 0, 0.5));
  }
`

export const CardIcon = styled.div`
  color: #d4af37;
  margin-bottom: 24px;
`

export const CardTitle = styled.h3`
  font-size: 24px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 16px;
`

export const CardDescription = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
`
