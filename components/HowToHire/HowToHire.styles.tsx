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
  max-width: 900px;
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

export const StepsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`

export const Step = styled.div`
  display: flex;
  gap: 24px;
  position: relative;
  padding-bottom: 40px;

  &:last-child {
    padding-bottom: 0;
  }
`

export const StepNumber = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #d4af37, #f4d03f);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  color: #000;
  flex-shrink: 0;
  z-index: 1;
`

export const StepContent = styled.div`
  flex: 1;
  padding-top: 8px;
`

export const StepTitle = styled.h3`
  font-size: 24px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 12px;
`

export const StepDescription = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
`

export const Connector = styled.div`
  position: absolute;
  left: 29px;
  top: 60px;
  width: 2px;
  height: calc(100% - 20px);
  background: linear-gradient(to bottom, #d4af37, rgba(212, 175, 55, 0.2));
`
