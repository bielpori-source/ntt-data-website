import React from 'react';
import styled from 'styled-components';
import { Page, Toolbar } from 'react-onsenui';

const Container = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #333;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 500px;
`;

const Title = styled.h1`
  font-size: 36px;
  margin-bottom: 20px;
  color: #005CA9;
`;

const Text = styled.p`
  font-size: 18px;
  margin-bottom: 20px;
`;

const ContactInfo = styled.div`
  margin-bottom: 20px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  font-size: 16px;
`;

const Icon = styled.span`
  font-size: 24px;
  margin-right: 10px;
`;

const Button = styled.button`
  background: linear-gradient(45deg, #005CA9, #00A3E0);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 50px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }
`;

const Contact = () => {
  return (
    <Page>
      <Toolbar>
        <div className="center">NTT Data - Contacto</div>
      </Toolbar>
      <Container>
        <Card>
          <Title>Contáctanos</Title>
          <Text>
            ¿Tienes preguntas o sugerencias? ¡Estamos aquí para ayudarte!
          </Text>
          <ContactInfo>
            <ContactItem>
              <Icon>📧</Icon>
              academy@nttdata.com
            </ContactItem>
            <ContactItem>
              <Icon>📱</Icon>
              +1 (800) NTT-DATA
            </ContactItem>
            <ContactItem>
              <Icon>🏢</Icon>
              NTT Data Corporation, Headquarters
            </ContactItem>
          </ContactInfo>
          <Button onClick={() => alert('¡Gracias por contactarnos!')}>
            Enviar Mensaje
          </Button>
        </Card>
      </Container>
    </Page>
  );
};

export default Contact;