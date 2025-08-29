import React from 'react'
import styled from 'styled-components'

const SkillsSection = styled.section`
  background: ${props => props.theme.colors.backgroundAlt};
`

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`

const SkillCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: ${props => props.theme.borderRadius};
  text-align: center;
  box-shadow: ${props => props.theme.shadows.sm};
  transition: ${props => props.theme.transitions.default};

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
`

const SkillIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
  color: ${props => props.theme.colors.primary};
`

const SkillTitle = styled.h3`
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: ${props => props.theme.colors.text};
`

const SkillDescription = styled.p`
  color: ${props => props.theme.colors.textLight};
`

const Skills = () => {
  const skills = [
    {
      icon: '⚛️',
      title: 'Manejo de bases de datos',
      description: 'Experiencia en la gestión y diseño de bases de datos relacionales.'
    },
    {
      icon: '🎨',
      title: 'Manejo de HTML',
      description: 'Conocimiento en la estructura y desarrollo de páginas web utilizando HTML'
    },
    {
      icon: '🚀',
      title: 'Manejo de CSS',
      description: 'Capacidad para diseñar y dar estilo a páginas web mediante CSS'
    },
    {
      icon: '📱',
      title: 'Manejo de PHP',
      description: 'Experiencia en el desarrollo de aplicaciones dinámicas con PHP'
    }
  ]

  return (
    <SkillsSection id="skills">
      <div className="container">
        <h2 className="section-title">Mis Habilidades</h2>
        <SkillsGrid>
          {skills.map((skill, index) => (
            <SkillCard key={index}>
              <SkillIcon>{skill.icon}</SkillIcon>
              <SkillTitle>{skill.title}</SkillTitle>
              <SkillDescription>{skill.description}</SkillDescription>
            </SkillCard>
          ))}
        </SkillsGrid>
      </div>
    </SkillsSection>
  )
}

export default Skills