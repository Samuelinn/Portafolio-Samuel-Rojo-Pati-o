// src/components/Header.jsx
import React, { useState } from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 1.5rem 0;
  background: rgba(248, 249, 252, 0.95);
  backdrop-filter: blur(10px);
  z-index: 1000;
  transition: all 0.3s ease;
  
  &.scrolled {
    padding: 1rem 0;
    box-shadow: 0 5px 20px rgba(0,0,0,0.1);
  }
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-family: ${props => props.theme.fonts.heading};
  font-weight: 700;
  font-size: 1.8rem;
  color: ${props => props.theme.colors.primary};
  
  span {
    color: ${props => props.theme.colors.secondary};
  }
`;

const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  gap: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    position: fixed;
    top: 0;
    right: ${props => props.isOpen ? '0' : '-100%'};
    width: 70%;
    height: 100vh;
    background: ${props => props.theme.colors.light};
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transition: right 0.3s ease;
    box-shadow: -5px 0 15px rgba(0,0,0,0.1);
  }
`;

const NavLink = styled.li`
  a {
    color: ${props => props.theme.colors.dark};
    font-weight: 500;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 0;
      height: 2px;
      background: ${props => props.theme.colors.primary};
      transition: width 0.3s ease;
    }
    
    &:hover::after {
      width: 100%;
    }
  }
`;

const Hamburger = styled.div`
  display: none;
  flex-direction: column;
  cursor: pointer;
  
  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: flex;
  }
  
  span {
    width: 25px;
    height: 3px;
    background: ${props => props.theme.colors.dark};
    margin: 2px 0;
    transition: all 0.3s ease;
    
    &:nth-child(1) {
      transform: ${props => props.isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'};
    }
    
    &:nth-child(2) {
      opacity: ${props => props.isOpen ? '0' : '1'};
    }
    
    &:nth-child(3) {
      transform: ${props => props.isOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'};
    }
  }
`;

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <HeaderContainer className={scrolled ? 'scrolled' : ''}>
      <div className="container">
        <Nav>
          <Logo>Semillero<span>M</span></Logo>
          
          <NavLinks isOpen={isOpen}>
            <NavLink><a href="#home" onClick={() => setIsOpen(false)}>Inicio</a></NavLink>
            <NavLink><a href="#skills" onClick={() => setIsOpen(false)}>Habilidades</a></NavLink>
            <NavLink><a href="#hobbies" onClick={() => setIsOpen(false)}>Pasatiempos</a></NavLink>
            <NavLink><a href="#projects" onClick={() => setIsOpen(false)}>Proyectos</a></NavLink>
            <NavLink><a href="#contact" onClick={() => setIsOpen(false)}>Contacto</a></NavLink>
          </NavLinks>
          
          <Hamburger isOpen={isOpen} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </Hamburger>
        </Nav>
      </div>
    </HeaderContainer>
  );
};

export default Header;