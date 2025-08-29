// src/pages/home/Hobbies.jsx
import React from 'react';
import styled from 'styled-components';

const HobbiesSection = styled.section`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.accent} 100%);
  color: white;
`;

const HobbiesContainer = styled.div`
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
`;

const HobbiesTitle = styled.h2`
  color: white;
  margin-bottom: 2rem;
  
  &::after {
    background: white;
  }
`;

const HobbiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const HobbyItem = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const HobbyIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const HobbyName = styled.h3`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

const Hobbies = () => {
  const hobbies = [
    { name: "Diseño UI/UX", icon: "🎨" },
    { name: "Fotografía", icon: "📸" },
    { name: "Música", icon: "🎵" },
    { name: "Lectura", icon: "📚" },
    { name: "Deportes", icon: "⚽" },
    { name: "Viajes", icon: "✈️" }
  ];

  return (
    <HobbiesSection id="hobbies" className="section">
      <div className="container">
        <HobbiesContainer>
          <HobbiesTitle className="section-title">Nuestros Pasatiempos</HobbiesTitle>
          <p>Cuando no estamos codificando, nos gusta disfrutar de estas actividades que nos inspiran y recargan energías.</p>
          
          <HobbiesGrid>
            {hobbies.map((hobby, index) => (
              <HobbyItem key={index}>
                <HobbyIcon>{hobby.icon}</HobbyIcon>
                <HobbyName>{hobby.name}</HobbyName>
              </HobbyItem>
            ))}
          </HobbiesGrid>
        </HobbiesContainer>
      </div>
    </HobbiesSection>
  );
};

export default Hobbies;