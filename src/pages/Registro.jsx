import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Registro = () => {
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Envía los datos del nuevo usuario al backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await axios.post('https://powerfuel-api.onrender.com/api/usuarios/registro', {
        nombre_completo: nombreCompleto,
        correo,
        telefono,
        rol: 'Cliente',
        contrasena_hash: contrasena,
      });

      alert('¡Cuenta creada con éxito! Ahora inicia sesión.');
      navigate('/login');
    } catch (err) {
      // Muestra el mensaje si el correo ya existe o falla algo
      setError(err.response?.data || 'Error al registrar el usuario.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', padding: '30px', border: '1px solid #ddd', borderRadius: '10px', color: '#000' }}>
      <h2 style={{ color: '#FF6B00', textAlign: 'center', marginBottom: '20px' }}>Crear Cuenta</h2>

      {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '15px' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="text"
          placeholder="Nombre completo"
          value={nombreCompleto}
          onChange={(e) => setNombreCompleto(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />

        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />

        <input
          type="tel"
          placeholder="Teléfono (10 dígitos)"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />

        <button
          type="submit"
          style={{ padding: '12px', backgroundColor: '#FF6B00', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Registrarse
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '15px' }}>
        ¿Ya tienes cuenta? <Link to="/login" style={{ color: '#FF6B00', fontWeight: 'bold' }}>Inicia sesión</Link>
      </p>
    </div>
  );
};

// Exporta el componente para usarlo en App.jsx
export default Registro;
