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
  max-width: 1200px;
  margin: 0 auto;
`

export const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 60px;
  align-items: start;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`

export const TextContent = styled.div`
  position: sticky;
  top: 100px;

  @media (max-width: 968px) {
    position: static;
  }
`

export const Title = styled.h2`
  font-size: 42px;
  font-weight: 700;
  color: #d4af37;
  margin: 0 0 24px;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`

export const Subtitle = styled.p`
  font-size: 18px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
`

export const FormContainer = styled.div`
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.05), rgba(0, 0, 0, 0.5));
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 16px;
  padding: 48px;

  @media (max-width: 768px) {
    padding: 32px 24px;
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #d4af37;
`

export const Input = styled.input`
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 8px;
  padding: 14px 16px;
  font-size: 16px;
  color: #fff;
  transition: all 0.3s ease;

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  &:focus {
    outline: none;
    border-color: #d4af37;
    background: rgba(0, 0, 0, 0.7);
  }
`

export const Select = styled.select`
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 8px;
  padding: 14px 16px;
  font-size: 16px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #d4af37;
    background: rgba(0, 0, 0, 0.7);
  }

  option {
    background: #000;
    color: #fff;
  }
`

export const TextArea = styled.textarea`
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 8px;
  padding: 14px 16px;
  font-size: 16px;
  color: #fff;
  font-family: inherit;
  resize: vertical;
  transition: all 0.3s ease;

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  &:focus {
    outline: none;
    border-color: #d4af37;
    background: rgba(0, 0, 0, 0.7);
  }
`

export const SubmitButton = styled.button`
  background: linear-gradient(135deg, #d4af37, #f4d03f);
  color: #000;
  font-size: 18px;
  font-weight: 600;
  padding: 18px 40px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 8px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 32px rgba(212, 175, 55, 0.5);
  }
`
