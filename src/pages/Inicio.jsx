import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Inicio = () => {
  const [recomendados, setRecomendados] = useState([]);
  const [copiado, setCopiado] = useState(false);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext); // Lee si ya hay sesión iniciada

  // Carga los productos reales del backend y toma los 3 primeros como más vendidos
  useEffect(() => {
    axios.get('https://powerfuel-api.onrender.com/api/productos')
      .then((res) => setRecomendados(res.data.slice(0, 3)))
      .catch((err) => console.error('Error al cargar recomendados:', err));
  }, []);

  // Copia el cupón de descuento al portapapeles
  const copiarCupon = () => {
    navigator.clipboard.writeText('POWERFUEL10');
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '30px auto', padding: '0 20px', color: '#111111' }}>
      
      {/* 1. HERO BANNER PRINCIPAL */}
      <div style={{
        background: 'linear-gradient(135deg, #0A0A0A 0%, #1C1C1C 100%)',
        color: '#FFFFFF',
        padding: '55px 40px',
        borderRadius: '16px',
        borderBottom: '5px solid #FF6B00',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}>
        <span style={{
          backgroundColor: 'rgba(255, 107, 0, 0.15)',
          border: '1px solid #FF6B00',
          color: '#FF6B00',
          padding: '6px 16px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: 'bold',
          letterSpacing: '1px',
          textTransform: 'uppercase'
        }}>
          ⚡ Tienda Oficial de Suplementos Deportivos
        </span>

        <h1 style={{ fontSize: '44px', fontWeight: '900', margin: '20px 0 15px 0', lineHeight: '1.15' }}>
          ENTRENA FUERTE. RECUPERA RÁPIDO. <br />
          <span style={{ color: '#FF6B00' }}>DOMINA CON POWERFUEL.</span>
        </h1>

        <p style={{ fontSize: '18px', color: '#CCCCCC', maxWidth: '680px', margin: '0 0 30px 0', lineHeight: '1.6' }}>
          Proteínas, creatina monohidratada, aminoácidos y pre-entrenos de grado competitivo con envío a todo México.
        </p>

        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link
            to="/productos"
            style={{
              backgroundColor: '#FF6B00',
              color: '#FFFFFF',
              padding: '14px 30px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '16px',
              boxShadow: '0 4px 15px rgba(255, 107, 0, 0.4)'
            }}
          >
            Ver Catálogo Completo 🛒
          </Link>

          {/* Si ya inició sesión muestra su nombre; si no, invita a crear cuenta */}
          {user ? (
            <Link
              to="/perfil"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '2px solid #FF6B00',
                color: '#FFFFFF',
                padding: '12px 26px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '16px'
              }}
            >
              👤 Mi Perfil ({user.nombre_completo.split(' ')[0]})
            </Link>
          ) : (
            <Link
              to="/registro"
              style={{
                backgroundColor: 'transparent',
                border: '2px solid #FFFFFF',
                color: '#FFFFFF',
                padding: '12px 26px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '16px'
              }}
            >
              Crear Cuenta Gratis
            </Link>
          )}
        </div>
      </div>

      {/* 2. PRODUCTOS RECOMENDADOS (MÁS VENDIDOS) */}
      <section style={{ marginTop: '50px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '25px' }}>
          <div>
            <h2 style={{ fontSize: '28px', margin: 0, color: '#0A0A0A' }}>🔥 Productos Recomendados (Más Vendidos)</h2>
            <p style={{ color: '#555', margin: '5px 0 0 0' }}>Los favoritos de nuestra comunidad fitness esta semana.</p>
          </div>
          <Link to="/productos" style={{ color: '#FF6B00', fontWeight: 'bold', textDecoration: 'none' }}>
            Ver todos →
          </Link>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '25px'
        }}>
          {recomendados.length === 0 ? (
            <p style={{ color: '#666' }}>Cargando suplementos recomendados...</p>
          ) : (
            recomendados.map((prod) => (
              <div key={prod.id_producto} style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #EAEAEA',
                borderRadius: '12px',
                padding: '20px',
                textAlign: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}>
                <div>
                  <span style={{
                    display: 'inline-block',
                    backgroundColor: '#FFF0E6',
                    color: '#FF6B00',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    marginBottom: '10px'
                  }}>
                    ⭐ Top Ventas
                  </span>

                  <img
                    src={prod.imagen || 'https://via.placeholder.com/200x200?text=PowerFuel'}
                    alt={prod.nombre}
                    style={{ width: '160px', height: '160px', objectFit: 'contain', margin: '10px auto', display: 'block' }}
                  />

                  <h3 style={{ fontSize: '18px', margin: '10px 0 5px 0', color: '#0A0A0A' }}>{prod.nombre}</h3>
                  <p style={{ color: '#666', fontSize: '13px', margin: '0 0 10px 0' }}>{prod.marca || 'PowerFuel'}</p>
                </div>

                <div>
                  <p style={{ fontSize: '24px', fontWeight: '900', color: '#FF6B00', margin: '10px 0' }}>${prod.precio}</p>
                  <button
                    onClick={() => addToCart(prod)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      backgroundColor: '#0A0A0A',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Agregar al Carrito
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 3. BANNER DE DESCUENTOS ESPECIALES */}
      <section style={{
        marginTop: '50px',
        background: 'linear-gradient(90deg, #FF6B00 0%, #E05A00 100%)',
        color: '#FFFFFF',
        padding: '35px 40px',
        borderRadius: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        boxShadow: '0 8px 20px rgba(255, 107, 0, 0.25)'
      }}>
        <div>
          <h2 style={{ fontSize: '28px', margin: '0 0 8px 0' }}>🏷️ Descuentos Especiales de Primera Compra</h2>
          <p style={{ margin: 0, fontSize: '16px', opacity: 0.95 }}>
            Obtén un <strong>10% de descuento</strong> inmediato en tu pedido usando nuestro código promocional oficial.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#0A0A0A', padding: '10px 18px', borderRadius: '10px' }}>
          <span style={{ fontFamily: 'monospace', fontSize: '20px', fontWeight: 'bold', letterSpacing: '2px', color: '#FF6B00' }}>
            POWERFUEL10
          </span>
          <button
            onClick={copiarCupon}
            style={{
              backgroundColor: '#FFFFFF',
              color: '#0A0A0A',
              border: 'none',
              padding: '8px 14px',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            {copiado ? '¡Copiado! ✓' : 'Copiar'}
          </button>
        </div>
      </section>

      {/* 4. PIE DE PÁGINA CON ACERCA DE Y TÉRMINOS */}
      <footer style={{
        marginTop: '50px',
        paddingTop: '25px',
        borderTop: '1px solid #E0E0E0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px',
        color: '#555',
        fontSize: '14px'
      }}>
        <p style={{ margin: 0 }}>© 2026 <strong>PowerFuel México</strong> · Todos los derechos reservados.</p>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/acerca-de" style={{ color: '#0A0A0A', textDecoration: 'none', fontWeight: 'bold' }}>Acerca de Nosotros</Link>
          <Link to="/terminos" style={{ color: '#0A0A0A', textDecoration: 'none', fontWeight: 'bold' }}>Términos y Condiciones (LFPDPPP)</Link>
        </div>
      </footer>

    </div>
  );
};

export default Inicio;
