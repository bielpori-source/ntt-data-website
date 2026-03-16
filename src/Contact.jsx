import React, { useState } from 'react';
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
  color: #333;
  font-family: 'Arial', sans-serif;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 25px;
  padding: 50px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 600px;
  width: 100%;
  animation: fadeIn 1s ease-in-out;
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const Title = styled.h1`
  font-size: 42px;
  margin-bottom: 20px;
  color: #4a4a4a;
  font-weight: bold;
`;

const Text = styled.p`
  font-size: 20px;
  margin-bottom: 30px;
  color: #666;
`;

const ContactInfo = styled.div`
  margin-bottom: 30px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  font-size: 18px;
  color: #555;
`;

const Icon = styled.span`
  font-size: 28px;
  margin-right: 15px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Input = styled.input`
  padding: 15px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  &:focus {
    border-color: #667eea;
    outline: none;
  }
`;

const TextArea = styled.textarea`
  padding: 15px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 16px;
  min-height: 120px;
  resize: vertical;
  transition: border-color 0.3s ease;
  &:focus {
    border-color: #667eea;
    outline: none;
  }
`;

const Button = styled.button`
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 18px 40px;
  border-radius: 50px;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  }
  &:active {
    transform: translateY(0);
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Gracias ${formData.name}! Tu mensaje ha sido enviado.`);
    setFormData({ name: '', email: '', message: '' });
  };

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
          <Form onSubmit={handleSubmit}>
            <Input
              type="text"
              name="name"
              placeholder="Tu Nombre"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <Input
              type="email"
              name="email"
              placeholder="Tu Correo Electrónico"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <TextArea
              name="message"
              placeholder="Tu Mensaje"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <Button type="submit">Enviar Mensaje</Button>
          </Form>
        </Card>
      </Container>
    </Page>
  );
};

export default Contact;