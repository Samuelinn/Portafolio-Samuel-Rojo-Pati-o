import React from 'react'
import styled from 'styled-components'

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, ${props => props.theme.colors.background} 0%, ${props => props.theme.colors.backgroundAlt} 100%);
  padding-top: 80px;
`

const HeroContent = styled.div`
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.accent} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: 2.5rem;
  }
`

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.theme.colors.textLight};
  margin-bottom: 2rem;
  line-height: 1.6;
`

const HeroButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`

const Hero = () => {
  return (
    <HeroSection id="home">
      <div className="container">
        <HeroContent>
          <HeroTitle>Transformando ideas en experiencias digitales</HeroTitle>
          <HeroSubtitle>
            Soy un desarrollador apasionado por crear interfaces modernas, 
            accesibles y centradas en el usuario. Bienvenido a mi portafolio.
          </HeroSubtitle>
          <HeroButtons>
            <a href="#projects" className="btn">Ver Proyectos</a>
            <a href="#contact" className="btn btn-outline">Contactar</a>
          </HeroButtons>
        </HeroContent>
      </div>
    </HeroSection>
  )
}

export default Hero