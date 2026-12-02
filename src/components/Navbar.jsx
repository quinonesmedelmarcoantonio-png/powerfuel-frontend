import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { totalItems } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '15px',
      padding: '15px 30px',
      borderBottom: '2px solid #FF6B00',
      backgroundColor: '#FFFFFF'
    }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h2 style={{ color: '#FF6B00', margin: 0 }}>PowerFuel</h2>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <Link to="/" style={{ color: '#000000', textDecoration: 'none', fontWeight: 'bold' }}>Inicio</Link>
        <Link to="/productos" style={{ color: '#000000', textDecoration: 'none', fontWeight: 'bold' }}>Productos</Link>
        <Link to="/acerca-de" style={{ color: '#000000', textDecoration: 'none', fontWeight: 'bold' }}>Acerca de</Link>
        <Link to="/terminos" style={{ color: '#000000', textDecoration: 'none', fontWeight: 'bold' }}>Términos</Link>

        {user ? (
          <>
            <Link to="/perfil" style={{ color: '#000000', textDecoration: 'none', fontWeight: 'bold' }}>
              👤 {user.nombre_completo.split(' ')[0]}
            </Link>
            <button
              onClick={handleLogout}
              style={{ background: 'none', border: '1px solid #FF6B00', color: '#FF6B00', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Salir
            </button>
          </>
        ) : (
          <Link to="/login" style={{ color: '#000000', textDecoration: 'none', fontWeight: 'bold' }}>
            Iniciar Sesión
          </Link>
        )}

        <Link to="/carrito" style={{ color: '#FF6B00', textDecoration: 'none', fontWeight: 'bold' }}>
          🛒 Carrito ({totalItems})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
