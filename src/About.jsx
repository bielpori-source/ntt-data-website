import React from 'react';
import styled from 'styled-components';
import { Page, Toolbar } from 'react-onsenui';

const Container = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 600px;
`;

const Title = styled.h1`
  font-size: 48px;
  margin-bottom: 20px;
  background: linear-gradient(45deg, #005CA9, #00A3E0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Text = styled.p`
  font-size: 18px;
  margin-bottom: 20px;
  opacity: 0.9;
`;

const About = () => {
  return (
    <Page>
      <Toolbar>
        <div className="center">NTT Data - Acerca de</div>
      </Toolbar>
      <Container>
        <Card>
          <Title>Acerca de NTT Data</Title>
          <Text>
            NTT Data es una de las principales empresas de servicios de TI del mundo, parte del Grupo NTT.
            Brindamos soluciones innovadoras en transformación digital, consultoría, desarrollo de software y servicios en la nube.
          </Text>
          <Text>
            Con presencia global y más de 140,000 empleados, ayudamos a las empresas a acelerar su transformación digital y lograr el éxito en la era digital.
          </Text>
        </Card>
      </Container>
    </Page>
  );
};

export default About;