import React from 'react'
import styled from 'styled-components'

const ProjectsSection = styled.section`
  background: white;
`

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`

const ProjectCard = styled.div`
  background: white;
  border-radius: ${props => props.theme.borderRadius};
  overflow: hidden;
  box-shadow: ${props => props.theme.shadows.sm};
  transition: ${props => props.theme.transitions.default};

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
`

const ProjectImage = styled.div`
  height: 200px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.accent} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
`

const ProjectContent = styled.div`
  padding: 1.5rem;
`

const ProjectTitle = styled.h3`
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: ${props => props.theme.colors.text};
`

const ProjectDescription = styled.p`
  color: ${props => props.theme.colors.textLight};
  margin-bottom: 1rem;
`

const ProjectTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`

const Tag = styled.span`
  background: ${props => props.theme.colors.backgroundAlt};
  color: ${props => props.theme.colors.text};
  padding: 0.25rem 0.5rem;
  border-radius: 20px;
  font-size: 0.875rem;
`

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
`

const Projects = () => {
  const projects = [
    {
      title: 'Tienda de ropa online',
      description: 'Página web para la venta de ropa, con catálogo de productos organizados por categorías, opción de búsqueda, carrito de compras y un apartado de contacto.',
      tags: ['VS code', 'XAMPP', 'MYSQL'],
      icon: '🛒'
    },
    {
      title: 'Sistema de Registro y Login de Usuarios',
      description: 'Plataforma que permite a los usuarios registrarse, iniciar sesión y actualizar su perfil de manera segura con contraseñas cifradas.',
      tags: ['VS code', 'XAMPP', 'MYSQL'],
      icon: '✅'
    },
    {
      title: 'Portafolio Personal',
      description: 'Sitio web responsive para mostrar habilidades, proyectos y un formulario de contacto funcional que guarda la información o la envía por correo.',
      tags: ['React', 'Styled Components', 'Vite'],
      icon: '🌟'
    }
  ]

  return (
    <ProjectsSection id="projects">
      <div className="container">
        <h2 className="section-title">Proyectos Destacados</h2>
        <ProjectsGrid>
          {projects.map((project, index) => (
            <ProjectCard key={index}>
              <ProjectImage>{project.icon}</ProjectImage>
              <ProjectContent>
                <ProjectTitle>{project.title}</ProjectTitle>
                <ProjectDescription>{project.description}</ProjectDescription>
                <ProjectTags>
                  {project.tags.map((tag, i) => (
                    <Tag key={i}>{tag}</Tag>
                  ))}
                </ProjectTags>
                <ProjectLinks>
                  <a href="#" className="btn">Ver Demo</a>
                  <a href="#" className="btn btn-outline">Código</a>
                </ProjectLinks>
              </ProjectContent>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </div>
    </ProjectsSection>
  )
}

export default Projects