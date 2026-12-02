import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mostrarPass, setMostrarPass] = useState(false); // Controla si se ve la contraseña
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Envía credenciales al backend para iniciar sesión
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('https://powerfuel-api.onrender.com/api/usuarios/login', {
        correo,
        contrasena_hash: contrasena,
      });

      login(res.data);
      alert(`¡Bienvenido, ${res.data.nombre_completo}!`);
      navigate('/productos');
    } catch (err) {
      setError('Correo o contraseña incorrectos.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', padding: '30px', border: '1px solid #ddd', borderRadius: '10px', color: '#000' }}>
      <h2 style={{ color: '#FF6B00', textAlign: 'center', marginBottom: '20px' }}>Iniciar Sesión</h2>

      {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '15px' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />

        {/* Contenedor del input y el botón del ojito */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input
            type={mostrarPass ? 'text' : 'password'}
            placeholder="Contraseña"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            required
            style={{ width: '100%', padding: '10px 40px 10px 10px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
          <button
            type="button"
            onClick={() => setMostrarPass(!mostrarPass)}
            style={{ position: 'absolute', right: '10px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}
          >
            {mostrarPass ? '🙈' : '👁️'}
          </button>
        </div>

        <button
          type="submit"
          style={{ padding: '12px', backgroundColor: '#FF6B00', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Entrar
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '15px' }}>
        ¿No tienes cuenta? <Link to="/registro" style={{ color: '#FF6B00', fontWeight: 'bold' }}>Regístrate aquí</Link>
      </p>
    </div>
  );
};

export default Login;
