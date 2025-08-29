import React, { useState } from 'react'
import styled from 'styled-components'

const ContactSection = styled.section`
  background: ${props => props.theme.colors.backgroundAlt};
`

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-top: 3rem;

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`

const ContactInfo = styled.div`
  h3 {
    margin-bottom: 1.5rem;
    color: ${props => props.theme.colors.text};
  }
`

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  color: ${props => props.theme.colors.textLight};
`

const ContactIcon = styled.div`
  font-size: 1.5rem;
  margin-right: 1rem;
  color: ${props => props.theme.colors.primary};
`

const ContactForm = styled.form`
  background: white;
  padding: 2rem;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.shadows.sm};
`

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: ${props => props.theme.colors.text};
  font-weight: 500;
`

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius};
  font-size: 1rem;
  transition: ${props => props.theme.transitions.default};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius};
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  transition: ${props => props.theme.transitions.default};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí iría la lógica para enviar el formulario
    console.log('Formulario enviado:', formData)
    alert('¡Mensaje enviado! Te contactaré pronto.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <ContactSection id="contact">
      <div className="container">
        <h2 className="section-title">Contacto</h2>
        <ContactGrid>
          <ContactInfo>
            <h3>¡Hablemos!</h3>
            <ContactItem>
              <ContactIcon>📧</ContactIcon>
              <span>samuelrojop01@gmail.com</span>
            </ContactItem>
            <ContactItem>
              <ContactIcon>📱</ContactIcon>
              <span>+57 310 490 5848</span>
            </ContactItem>
            <ContactItem>
              <ContactIcon>📍</ContactIcon>
              <span>Medellín, Colombia</span>
            </ContactItem>
          </ContactInfo>
          <ContactForm onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="name">Nombre</Label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="email">Email</Label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="message">Mensaje</Label>
              <TextArea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </FormGroup>
            <button type="submit" className="btn">Enviar Mensaje</button>
          </ContactForm>
        </ContactGrid>
      </div>
    </ContactSection>
  )
}

export default Contact