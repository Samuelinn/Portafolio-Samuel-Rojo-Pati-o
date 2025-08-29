import React from 'react'
import styled from 'styled-components'

const FooterContainer = styled.footer`
  background: ${props => props.theme.colors.text};
  color: white;
  padding: 3rem 0 1rem;
  text-align: center;
`

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
`

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
`

const SocialLink = styled.a`
  color: white;
  font-size: 1.5rem;
  transition: ${props => props.theme.transitions.default};

  &:hover {
    color: ${props => props.theme.colors.accent};
    transform: translateY(-2px);
  }
`

const Copyright = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.875rem;
`

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <SocialLinks>
          <SocialLink href="#" aria-label="GitHub">🐙</SocialLink>
          <SocialLink href="#" aria-label="LinkedIn">💼</SocialLink>
          <SocialLink href="#" aria-label="Twitter">🐦</SocialLink>
          <SocialLink href="#" aria-label="Instagram">📷</SocialLink>
        </SocialLinks>
        <Copyright>
          © 2025 Semillero M Portfolio. Todos los derechos reservados.
        </Copyright>
      </FooterContent>
    </FooterContainer>
  )
}

export default Footer