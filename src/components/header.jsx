import React, { useState } from 'react'
import styled from 'styled-components'

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  width: 100%;
  background: ${props => props.scrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent'};
  backdrop-filter: ${props => props.scrolled ? 'blur(10px)' : 'none'};
  z-index: 1000;
  transition: ${props => props.theme.transitions.default};
  padding: 1rem 0;
  box-shadow: ${props => props.scrolled ? props.theme.shadows.md : 'none'};
`

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
`

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
`

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: white;
    flex-direction: column;
    padding: 1rem;
    box-shadow: ${props => props.theme.shadows.md};
  }
`

const NavLink = styled.a`
  color: ${props => props.theme.colors.text};
  font-weight: 500;
  transition: ${props => props.theme.transitions.default};

  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`

const MenuToggle = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: ${props => props.theme.colors.text};

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    display: block;
  }
`

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <HeaderContainer scrolled={scrolled}>
      <Nav>
        <Logo>Portfolio</Logo>
        <NavLinks isOpen={isOpen}>
          <NavLink href="#home" onClick={() => setIsOpen(false)}>Inicio</NavLink>
          <NavLink href="#skills" onClick={() => setIsOpen(false)}>Habilidades</NavLink>
          <NavLink href="#projects" onClick={() => setIsOpen(false)}>Proyectos</NavLink>
          <NavLink href="#contact" onClick={() => setIsOpen(false)}>Contacto</NavLink>
        </NavLinks>
        <MenuToggle onClick={() => setIsOpen(!isOpen)}>
          ☰
        </MenuToggle>
      </Nav>
    </HeaderContainer>
  )
}

export default Header