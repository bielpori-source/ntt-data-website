import React from 'react';
import styled from 'styled-components';
import { Page, Toolbar } from 'react-onsenui';

const Container = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  color: white;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 30px;
  margin-bottom: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  font-size: 36px;
  margin-bottom: 30px;
  text-align: center;
  background: linear-gradient(45deg, #005CA9, #00A3E0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
`;

const ProjectCard = styled.div`
  background: rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 20px;
  text-align: center;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ProjectIcon = styled.div`
  font-size: 50px;
  margin-bottom: 15px;
`;

const ProjectTitle = styled.h3`
  margin: 0 0 10px 0;
`;

const ProjectDesc = styled.p`
  margin: 0;
  opacity: 0.9;
`;

const Projects = () => {
  const projects = [
    { icon: '🏦', title: 'Transformación Bancaria', desc: 'Modernización de sistemas para un banco líder.' },
    { icon: '🏥', title: 'Salud Digital', desc: 'Plataforma de telemedicina para atención remota.' },
    { icon: '🚗', title: 'Movilidad Inteligente', desc: 'Sistemas de gestión para transporte urbano.' },
    { icon: '🏭', title: 'Industria 4.0', desc: 'Automatización y IoT para manufactura.' },
  ];

  return (
    <Page>
      <Toolbar>
        <div className="center">NTT Data - Proyectos</div>
      </Toolbar>
      <Container>
        <Card>
          <Title>Proyectos Destacados de NTT Data</Title>
          <ProjectGrid>
            {projects.map((proj, index) => (
              <ProjectCard key={index}>
                <ProjectIcon>{proj.icon}</ProjectIcon>
                <ProjectTitle>{proj.title}</ProjectTitle>
                <ProjectDesc>{proj.desc}</ProjectDesc>
              </ProjectCard>
            ))}
          </ProjectGrid>
        </Card>
      </Container>
    </Page>
  );
};

export default Projects;