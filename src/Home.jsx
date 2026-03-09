import React from 'react';
import styled from 'styled-components';
import { Page, Toolbar } from 'react-onsenui';

const Container = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
`;

const HeroCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 600px;
  margin-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 48px;
  margin-bottom: 20px;
  background: linear-gradient(45deg, #005CA9, #00A3E0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 18px;
  margin-bottom: 30px;
  opacity: 0.9;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
`;

const ModernButton = styled.button`
  background: ${props => props.primary ? 'linear-gradient(45deg, #ff6b6b, #4ecdc4)' : 'rgba(255, 255, 255, 0.2)'};
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 50px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }
`;

const FeaturesCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  max-width: 600px;
`;

const FeaturesTitle = styled.h2`
  font-size: 32px;
  margin-bottom: 20px;
  text-align: center;
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  font-size: 16px;

  &::before {
    content: '✨';
    margin-right: 10px;
    font-size: 20px;
  }
`;

const Home = () => {
  return (
    <Page>
      <Toolbar>
        <div className="center">NTT Data Academy</div>
      </Toolbar>
      <Container>
        <HeroCard>
          <Title>¡Bienvenido a NTT Data!</Title>
          <Subtitle>
            Descubre los servicios líderes en TI de NTT Data. Innovamos en transformación digital, cloud computing y soluciones empresariales.
          </Subtitle>
          <ButtonGroup>
            <ModernButton primary onClick={() => window.location.href = '/about'}>
              🏢 Sobre NTT Data
            </ModernButton>
            <ModernButton onClick={() => window.location.href = '/tutorials'}>
              📚 Servicios
            </ModernButton>
            <ModernButton onClick={() => window.location.href = '/projects'}>
              🚀 Proyectos
            </ModernButton>
            <ModernButton onClick={() => window.location.href = '/contact'}>
              📞 Contacto
            </ModernButton>
          </ButtonGroup>
        </HeroCard>
        <FeaturesCard>
          <FeaturesTitle>Características</FeaturesTitle>
          <FeaturesList>
            <FeatureItem>Soluciones de transformación digital</FeatureItem>
            <FeatureItem>Servicios en la nube y DevOps</FeatureItem>
            <FeatureItem>Consultoría en ciberseguridad</FeatureItem>
            <FeatureItem>Innovación con IA y Big Data</FeatureItem>
          </FeaturesList>
        </FeaturesCard>
      </Container>
    </Page>
  );
};

export default Home;