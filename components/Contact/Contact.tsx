'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useForm } from 'react-hook-form'
import {
  Section,
  Container,
  Content,
  TextContent,
  Title,
  Subtitle,
  FormContainer,
  Form,
  InputGroup,
  Label,
  Input,
  TextArea,
  Select,
  SubmitButton,
  Row,
} from './Contact.styles'

interface FormData {
  name: string
  email: string
  phone: string
  company: string
  fleetSize: string
  message: string
}

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { register, handleSubmit } = useForm<FormData>()

  const onSubmit = (data: FormData) => {
    console.log(data)
    // Handle form submission
  }

  return (
    <Section ref={ref}>
      <Container>
        <Content>
          <TextContent>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <Title>Pronto para otimizar sua gestão de frotas?</Title>
              <Subtitle>
                Preencha o formulário e nossa equipe entrará em contato para
                apresentar a melhor solução para o seu negócio.
              </Subtitle>
            </motion.div>
          </TextContent>

          <FormContainer>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Form onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                  <Label>Nome completo</Label>
                  <Input {...register('name')} placeholder="Seu nome" required />
                </InputGroup>

                <Row>
                  <InputGroup>
                    <Label>E-mail</Label>
                    <Input
                      {...register('email')}
                      type="email"
                      placeholder="seu@email.com"
                      required
                    />
                  </InputGroup>

                  <InputGroup>
                    <Label>Telefone</Label>
                    <Input
                      {...register('phone')}
                      type="tel"
                      placeholder="(00) 00000-0000"
                      required
                    />
                  </InputGroup>
                </Row>

                <Row>
                  <InputGroup>
                    <Label>Órgão / Empresa</Label>
                    <Input
                      {...register('company')}
                      placeholder="Nome da organização"
                      required
                    />
                  </InputGroup>

                  <InputGroup>
                    <Label>Tamanho da frota</Label>
                    <Select {...register('fleetSize')} required>
                      <option value="">Selecione</option>
                      <option value="1-10">1-10 veículos</option>
                      <option value="11-50">11-50 veículos</option>
                      <option value="51-200">51-200 veículos</option>
                      <option value="200+">Mais de 200 veículos</option>
                    </Select>
                  </InputGroup>
                </Row>

                <InputGroup>
                  <Label>Mensagem</Label>
                  <TextArea
                    {...register('message')}
                    placeholder="Conte-nos sobre suas necessidades"
                    rows={5}
                  />
                </InputGroup>

                <SubmitButton type="submit">
                  Solicitar contato
                </SubmitButton>
              </Form>
            </motion.div>
          </FormContainer>
        </Content>
      </Container>
    </Section>
  )
}
