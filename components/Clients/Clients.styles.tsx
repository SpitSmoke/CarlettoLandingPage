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

export const LogosGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 24px;
  margin-bottom: 80px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

export const LogoPlaceholder = styled.div`
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(212, 175, 55, 0.5);
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(212, 175, 55, 0.15);
    border-color: #d4af37;
    transform: scale(1.05);
  }
`

export const TestimonialsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`

export const Testimonial = styled.div`
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.05), rgba(0, 0, 0, 0.5));
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 16px;
  padding: 40px;
  transition: all 0.3s ease;

  &:hover {
    border-color: #d4af37;
    transform: translateY(-4px);
  }
`

export const Quote = styled.p`
  font-size: 18px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.9);
  margin: 0 0 24px;
  font-style: italic;
`

export const Author = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #d4af37;
  margin: 0 0 4px;
`

export const AuthorRole = styled.div`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
`
