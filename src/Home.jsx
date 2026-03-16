import React from 'react';
import styled from 'styled-components';
import { Page, Toolbar } from 'react-onsenui';

const PageWrapper = styled.div`
  background: radial-gradient(circle at 20% 20%, #0f172a, #111827 30%, #0b1120 70%, #030712 100%);
  min-height: 100vh;
  color: #f8fafc;
  padding: 12px 16px 36px;
`;

const Main = styled.main`
  max-width: 1020px;
  margin: 0 auto;
`;

const Nav = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding: 8px 0;
`;

const Logo = styled.div`
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: 0.4px;
  color: #38bdf8;
  text-shadow: 0 2px 10px rgba(56, 189, 248, 0.25);
`;

const Badge = styled.span`
  display: inline-block;
  margin-bottom: 14px;
  background: linear-gradient(90deg, #22c55e, #0ea5e9);
  color: #0f172a;
  font-weight: 700;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 0.75rem;
`;

const Hero = styled.section`
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 16px;
  background: rgba(15, 23, 42, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 14px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.35);
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const HeroTitle = styled.h1`
  margin: 0;
  font-size: clamp(2rem, 6vw, 3rem);
  line-height: 1.15;
  color: #f8fafc;
`;

const HeroText = styled.p`
  margin-top: 14px;
  color: #cbd5e1;
  line-height: 1.6;
  font-size: 1.02rem;
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
`;

const PrimaryButton = styled.button`
  border: none;
  border-radius: 12px;
  background: linear-gradient(90deg, #34d399 0%, #22c55e 100%);
  color: #0f172a;
  padding: 12px 18px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(34, 197, 94, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(34, 197, 94, 0.45); }
`;

const SecondaryButton = styled.button`
  border: 1px solid #ffffff33;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  color: #f8fafc;
  padding: 12px 18px;
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:hover { border-color: #38bdf8; }
`;

const HeroIllustration = styled.div`
  background: linear-gradient(135deg, #1e293b 0%, #111827 100%);
  border-radius: 16px;
  border: 1px solid #334155;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 240px;
  color: #e2e8f0;
  font-weight: 700;
  font-size: 0.95rem;
  text-align: center;
`;

const Section = styled.section`
  background: rgba(15, 23, 42, 0.74);
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 18px;
  margin-bottom: 14px;
`;

const SectionTitle = styled.h2`
  margin: 0 0 8px;
  color: #f8fafc;
`;

const SectionText = styled.p`
  margin: 0;
  color: #cbd5e1;
  line-height: 1.6;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
`;

const Card = styled.article`
  background: #111827;
  border: 1px solid #1f2937;
  border-radius: 12px;
  padding: 14px;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: #38bdf8;
  }
`;

const CardTitle = styled.h3`
  margin: 0 0 8px;
  color: #f8fafc;
  font-size: 1rem;
`;

const CardText = styled.p`
  margin: 0;
  color: #cbd5e1;
  font-size: 0.93rem;
`;

const Home = () => {
  return (
    <Page>
      <Toolbar>
        <div className="center">DocuPilot - IA para documentación técnica</div>
      </Toolbar>
      <PageWrapper>
        <Main>
          <Nav>
            <Logo>DocuPilot</Logo>
            <div style={{ color: '#94a3b8', fontWeight: 500 }}>Startup</div>
          </Nav>

          <Hero>
            <HeroContent>
              <Badge>📌 Objetivo: Diseñar una landing clara que explique el producto</Badge>
              <HeroTitle>DocuPilot: Documentación técnica en piloto automático</HeroTitle>
              <HeroText>
                La plataforma SaaS para equipos ágiles que automatiza doc técnica con IA, APIs y procesos de ingeniería.
                Desde commits a documentación lista para RL, reduce en promedio 80% del tiempo de documentación.
              </HeroText>
              <HeroText style={{ marginTop: 8, fontSize: '0.93rem', color: '#a5b4fc' }}>
                2x velocidad de entregas · 95% de satisfacción de QA · Integraciones 1-click con GitHub/Jira.
              </HeroText>
              <ActionRow>
                <PrimaryButton onClick={() => window.alert('Demo agendada')}>🚀 Solicitar demo gratis</PrimaryButton>
                <SecondaryButton onClick={() => window.alert('Ver funcionalidades')}>Ver características</SecondaryButton>
              </ActionRow>
            </HeroContent>
            <HeroIllustration>Panel de control elegante + generación automática de documentación.</HeroIllustration>
          </Hero>

          <Section>
            <SectionTitle>Descripción del producto</SectionTitle>
            <SectionText>
              Extracción de contexto de repositorios, PR, historial y tickets para generar documentación técnica en minutos.
              Copiloto técnico con LLMs personalizables para tu estilo de documentación.
            </SectionText>
          </Section>

          <Section>
            <SectionTitle>Cómo funciona</SectionTitle>
            <Grid>
              <Card>
                <CardTitle>01 Recopilación de datos</CardTitle>
                <CardText>Extrae automáticamente datos de GitHub, Jira y equipos para alimentar la IA.</CardText>
              </Card>
              <Card>
                <CardTitle>02 Entrenamiento de modelo</CardTitle>
                <CardText>Adapta el copiloto a tu lenguaje interno, plantillas y nivel técnico.</CardText>
              </Card>
              <Card>
                <CardTitle>03 Documentación continua</CardTitle>
                <CardText>Genera y actualiza documentación con cada release y sincroniza con Confluence.</CardText>
              </Card>
            </Grid>
          </Section>

          <Section>
            <SectionTitle>Beneficios principales</SectionTitle>
            <Grid>
              <Card>
                <CardTitle>⏱ Ahorro de tiempo</CardTitle>
                <CardText>Reduce hasta 80% del tiempo de documentación posteriores al desarrollo.</CardText>
              </Card>
              <Card>
                <CardTitle>⚙️ Automatización</CardTitle>
                <CardText>Documentación inmediata por PR, con versiones y borradores automáticos.</CardText>
              </Card>
              <Card>
                <CardTitle>💬 Mejor soporte</CardTitle>
                <CardText>Onboarding más rápido y soporte resuelto con documentación clara y actualizada.</CardText>
              </Card>
            </Grid>
          </Section>

          <Section>
            <SectionTitle>Call To Action</SectionTitle>
            <SectionText>
              Acelera tu equipo con DocuPilot. Activa tu demo gratuita y empieza a documentar de manera automática.
            </SectionText>
            <ActionRow>
              <PrimaryButton onClick={() => window.alert('Comenzamos')}>👉 Comenzar ahora</PrimaryButton>
            </ActionRow>
          </Section>
        </Main>
      </PageWrapper>
    </Page>
  );
};

export default Home;
