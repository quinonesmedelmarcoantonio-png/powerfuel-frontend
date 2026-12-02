import React from 'react';
import { Link } from 'react-router-dom';

const AcercaDe = () => {
  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px', color: '#111111' }}>
      
      {/* Hero Banner Deportivo */}
      <div style={{
        background: 'linear-gradient(135deg, #0A0A0A 0%, #1F1F1F 100%)',
        color: '#FFFFFF',
        padding: '50px 40px',
        borderRadius: '16px',
        textAlign: 'center',
        borderBottom: '5px solid #FF6B00',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
      }}>
        <span style={{
          backgroundColor: '#FF6B00',
          color: '#FFFFFF',
          padding: '6px 14px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold',
          letterSpacing: '1px',
          textTransform: 'uppercase'
        }}>
          Nutrición Deportiva de Alto Rendimiento
        </span>

        <h1 style={{ fontSize: '42px', margin: '20px 0 15px 0', fontWeight: '900', letterSpacing: '-0.5px' }}>
          IMPULSA TU MÁXIMO POTENCIAL CON <span style={{ color: '#FF6B00' }}>POWERFUEL</span>
        </h1>

        <p style={{ fontSize: '18px', color: '#CCCCCC', maxWidth: '720px', margin: '0 auto 30px auto', lineHeight: '1.6' }}>
          Nacimos para equipar a atletas, levantadores y apasionados del fitness en México con suplementación auténtica, trazabilidad garantizada y transparencia total en cada scoop.
        </p>

        <Link
          to="/productos"
          style={{
            display: 'inline-block',
            backgroundColor: '#FF6B00',
            color: '#FFFFFF',
            padding: '14px 32px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '16px',
            boxShadow: '0 4px 15px rgba(255, 107, 0, 0.4)'
          }}
        >
          Explorar Catálogo 🔥
        </Link>
      </div>

      {/* Pilares de la Marca (3 Tarjetas) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px',
        marginTop: '35px'
      }}>
        <div style={{ backgroundColor: '#FFFFFF', padding: '25px', borderRadius: '12px', border: '1px solid #EAEAEA', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>⚡</div>
          <h3 style={{ color: '#0A0A0A', margin: '0 0 10px 0' }}>Calidad Certificada</h3>
          <p style={{ color: '#444', fontSize: '15px', lineHeight: '1.6', margin: 0 }}>
            Trabajamos únicamente con fórmulas comprobadas: proteínas aisladas, creatina monohidratada, BCAA y pre-entrenos de grado competitivo con control estricto de lotes y caducidad.
          </p>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', padding: '25px', borderRadius: '12px', border: '1px solid #EAEAEA', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>🛡️</div>
          <h3 style={{ color: '#0A0A0A', margin: '0 0 10px 0' }}>Transparencia y Ética</h3>
          <p style={{ color: '#444', fontSize: '15px', lineHeight: '1.6', margin: 0 }}>
            Sin letras chiquitas ni cargos ocultos. Cumplimos con la normativa mexicana (NOM-051, LFPDPPP y Derechos ARCO) para proteger tanto tu salud como tus datos personales.
          </p>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', padding: '25px', borderRadius: '12px', border: '1px solid #EAEAEA', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>🚀</div>
          <h3 style={{ color: '#0A0A0A', margin: '0 0 10px 0' }}>Envíos a Todo México</h3>
          <p style={{ color: '#444', fontSize: '15px', lineHeight: '1.6', margin: 0 }}>
            Gestión automatizada de inventario en tiempo real y seguimiento logístico directo hasta la puerta de tu gimnasio o domicilio.
          </p>
        </div>
      </div>

      {/* Sección Técnica / Ingeniería del Proyecto */}
      <div style={{
        marginTop: '35px',
        backgroundColor: '#FFF8F3',
        border: '1px solid #FFD8BC',
        borderRadius: '12px',
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <h2 style={{ color: '#FF6B00', margin: 0, fontSize: '24px' }}>⚙️ Arquitectura e Ingeniería del Sistema</h2>
          <span style={{ backgroundColor: '#0A0A0A', color: '#FFFFFF', padding: '5px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold' }}>
            Tecnológico Nacional de México · IT Orizaba
          </span>
        </div>

        <p style={{ color: '#222', fontSize: '15px', lineHeight: '1.6', margin: 0 }}>
          Esta plataforma de comercio electrónico y gestión empresarial fue diseñada y desarrollada para la materia de <strong>Desarrollo Web</strong> por <strong>Marco Antonio Quiñones Medel</strong> y <strong>Eduardo Durán Reyes</strong>, integrando un stack moderno, escalable y contenedorizado:
        </p>

        {/* Badges del Stack Tecnológico */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '5px' }}>
          {['React.js + Vite', 'Spring Boot (Java 21)', 'Spring Security', 'PostgreSQL 17 (25 Tablas)', 'Docker & Compose', 'API REST'].map((tech) => (
            <span
              key={tech}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #FF6B00',
                color: '#0A0A0A',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: 'bold'
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
};

export default AcercaDe;
