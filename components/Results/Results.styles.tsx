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

export const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`

export const ResultCard = styled.div`
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(0, 0, 0, 0.5));
  border: 2px solid rgba(212, 175, 55, 0.3);
  border-radius: 16px;
  padding: 48px 32px;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    border-color: #d4af37;
    box-shadow: 0 12px 48px rgba(212, 175, 55, 0.3);
  }
`

export const Number = styled.div`
  font-size: 64px;
  font-weight: 700;
  color: #d4af37;
  margin-bottom: 16px;
  line-height: 1;

  @media (max-width: 768px) {
    font-size: 48px;
  }
`

export const Label = styled.p`
  font-size: 18px;
  color: #fff;
  margin: 0;
  font-weight: 500;
`
