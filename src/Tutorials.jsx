import React from 'react';
import styled from 'styled-components';
import { Page, Toolbar } from 'react-onsenui';

const Container = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
  min-height: 100vh;
  color: #333;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 30px;
  margin-bottom: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  font-size: 36px;
  margin-bottom: 30px;
  text-align: center;
  color: #005CA9;
`;

const TutorialItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 15px;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Icon = styled.div`
  font-size: 40px;
  margin-right: 20px;
`;

const Content = styled.div`
  flex: 1;
`;

const TutorialTitle = styled.h3`
  margin: 0 0 10px 0;
  color: #333;
`;

const Description = styled.p`
  margin: 0;
  color: #666;
`;

const Tutorials = () => {
  const tutorials = [
    { icon: '☁️', title: 'Servicios en la Nube', desc: 'Migración y gestión de infraestructuras cloud.' },
    { icon: '🔒', title: 'Ciberseguridad', desc: 'Protección avanzada contra amenazas digitales.' },
    { icon: '🤖', title: 'Inteligencia Artificial', desc: 'Soluciones de IA para optimizar procesos.' },
    { icon: '📊', title: 'Big Data & Analytics', desc: 'Análisis de datos para toma de decisiones.' },
  ];

  return (
    <Page>
      <Toolbar>
        <div className="center">NTT Data - Servicios</div>
      </Toolbar>
      <Container>
        <Card>
          <Title>Servicios de NTT Data</Title>
          {tutorials.map((tut, index) => (
            <TutorialItem key={index}>
              <Icon>{tut.icon}</Icon>
              <Content>
                <TutorialTitle>{tut.title}</TutorialTitle>
                <Description>{tut.desc}</Description>
              </Content>
            </TutorialItem>
          ))}
        </Card>
      </Container>
    </Page>
  );
};

export default Tutorials;