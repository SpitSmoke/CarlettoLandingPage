'use client'

import styled from 'styled-components'

export const HeroSection = styled.section`
  background: #000;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 80px 20px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 50%;
    height: 100%;
    background: radial-gradient(
      ellipse at top right,
      rgba(212, 175, 55, 0.1),
      transparent 70%
    );
    pointer-events: none;
  }
`

export const HeroContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
  position: relative;
  z-index: 1;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 60px;
  }
`

export const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`

export const HeroTitle = styled.h1`
  font-size: 56px;
  font-weight: 700;
  line-height: 1.2;
  color: #fff;
  margin: 0;

  span {
    color: #d4af37;
  }

  @media (max-width: 768px) {
    font-size: 40px;
  }
`

export const HeroSubtitle = styled.p`
  font-size: 20px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`

export const CTAGroup = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
`

export const PrimaryButton = styled.button`
  background: linear-gradient(135deg, #d4af37, #f4d03f);
  color: #000;
  font-size: 16px;
  font-weight: 600;
  padding: 16px 32px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(212, 175, 55, 0.4);
  }
`

export const SecondaryButton = styled.button`
  background: transparent;
  color: #d4af37;
  font-size: 16px;
  font-weight: 600;
  padding: 16px 32px;
  border: 2px solid #d4af37;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #d4af37;
    color: #000;
    transform: translateY(-2px);
  }
`

export const HeroVisual = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`

export const DashboardMock = styled.div`
  width: 100%;
  max-width: 500px;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(0, 0, 0, 0.9));
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 16px;
  padding: 24px;
  backdrop-filter: blur(10px);

  .header {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
  }

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #d4af37;
    opacity: 0.6;
  }

  .content {
    display: flex;
    gap: 16px;
    align-items: flex-end;
    height: 200px;
  }

  .chart-bar {
    flex: 1;
    background: linear-gradient(to top, #d4af37, rgba(212, 175, 55, 0.4));
    border-radius: 8px;
    transition: all 0.3s ease;

    &:hover {
      transform: scaleY(1.05);
    }
  }
`

export const BadgesContainer = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
`

export const Badge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 100px;
  padding: 10px 20px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(212, 175, 55, 0.2);
    border-color: rgba(212, 175, 55, 0.5);
  }
`

export const BadgeIcon = styled.div`
  color: #d4af37;
  display: flex;
  align-items: center;
`

export const BadgeText = styled.span`
  color: #fff;
  font-size: 14px;
  font-weight: 500;
`
