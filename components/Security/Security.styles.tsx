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
  max-width: 1000px;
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

export const Content = styled.div`
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.05), rgba(0, 0, 0, 0.5));
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 16px;
  padding: 60px 40px;

  @media (max-width: 768px) {
    padding: 40px 24px;
  }
`

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`

export const ListItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
`

export const Icon = styled.div`
  color: #d4af37;
  flex-shrink: 0;
  margin-top: 2px;
`

export const Text = styled.p`
  font-size: 18px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
`
