import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import AcercaDe from './pages/AcercaDe';
import Productos from './pages/Productos';
import Terminos from './pages/Terminos';
import Carrito from './pages/Carrito';
import Perfil from './pages/Perfil';
import Login from './pages/Login';
import Registro from './pages/Registro';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Checkout from './pages/Checkout';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <Navbar />
              <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/productos" element={<Productos />} />
                <Route path="/acerca-de" element={<AcercaDe />} />
                <Route path="/terminos" element={<Terminos />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/perfil" element={<Perfil />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </div>

            {/* Pie de página comercial realista */}
            <footer style={{
              marginTop: '60px',
              backgroundColor: '#0A0A0A',
              color: '#FFFFFF',
              padding: '32px 25px',
              textAlign: 'center',
              borderTop: '3px solid #FF6B00'
            }}>
              <h3 style={{ color: '#FF6B00', margin: '0 0 6px 0', fontSize: '20px' }}>
                PowerFuel México · Nutrición y Suplementación Deportiva
              </h3>
              <p style={{ margin: '0 0 6px 0', color: '#CBD5E1', fontSize: '13px' }}>
                📍 Sucursal Matriz: Av. Oriente 6 #1420, Col. Centro, C.P. 94300, Orizaba, Veracruz · Horario: Lun–Sáb 9:00 a 20:00 hrs
              </p>
              <p style={{ margin: '0 0 14px 0', color: '#94A3B8', fontSize: '12px' }}>
                🔒 Compra 100% Protegida · Productos Originales con Lote y Caducidad Verificada
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', fontSize: '14px' }}>
                <a href="mailto:quinonesmedelmarcoantonio@gmail.com" style={{ color: '#FFFFFF', textDecoration: 'none', fontWeight: 'bold' }}>
                  ✉️ quinonesmedelmarcoantonio@gmail.com
                </a>
                <a
                  href="https://wa.me/522722106298?text=Hola%20PowerFuel,%20tengo%20una%20consulta%20sobre%20mi%20pedido"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#25D366', textDecoration: 'none', fontWeight: 'bold' }}
                >
                  💬 WhatsApp Atención a Clientes: +52 272 210 6298
                </a>
              </div>
            </footer>
          </div>

          {/* Botón flotante de WhatsApp con tu número real */}
          <a
            href="https://wa.me/522722106298?text=Hola%20PowerFuel,%20necesito%20asesor%C3%ADa%20sobre%20un%20suplemento"
            target="_blank"
            rel="noreferrer"
            title="Chatea con asesoría PowerFuel por WhatsApp"
            style={{
              position: 'fixed',
              bottom: '22px',
              right: '22px',
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              padding: '12px 18px',
              borderRadius: '50px',
              fontWeight: 'bold',
              fontSize: '14px',
              textDecoration: 'none',
              boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
              zIndex: 999,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            💬 WhatsApp
          </a>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
