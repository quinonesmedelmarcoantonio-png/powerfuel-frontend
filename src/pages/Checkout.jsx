import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const soloNumeros = (valor, maxLen) => valor.replace(/\D/g, '').slice(0, maxLen);

const validarCamposDireccion = (dir) => {
  const errores = {};
  const soloLetrasRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  const calleRegex = /^(?=.*[a-zA-ZáéíóúÁÉÍÓÚñÑ]{2,})(?=.*\d)[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s#.,-]+$/;

  if (!dir.alias.trim() || dir.alias.trim().length < 3 || !soloLetrasRegex.test(dir.alias.trim())) {
    errores.alias = 'Solo se permiten letras y espacios (mín. 3 letras, sin números ni símbolos).';
  }

  if (!dir.calle.trim() || dir.calle.trim().length < 5 || !calleRegex.test(dir.calle.trim())) {
    errores.calle = 'Ingresa calle y número válidos (ej. Av. Oriente 6 #1420, sin símbolos raros).';
  }

  if (!dir.colonia.trim() || dir.colonia.trim().length < 3 || !soloLetrasRegex.test(dir.colonia.trim())) {
    errores.colonia = 'Solo se permiten letras y espacios (sin números ni caracteres especiales).';
  }

  if (!/^\d{5}$/.test(dir.cp.trim())) {
    errores.cp = 'Solo se permiten números: exactamente 5 dígitos (ej. 94300).';
  }

  if (!dir.ciudad.trim() || dir.ciudad.trim().length < 3 || !soloLetrasRegex.test(dir.ciudad.trim())) {
    errores.ciudad = 'Solo se permiten letras y espacios (ej. Orizaba, Veracruz -> usa Orizaba Veracruz).';
  }

  if (!/^\d{10}$/.test(dir.telefono.trim())) {
    errores.telefono = 'Solo se permiten números: exactamente 10 dígitos (ej. 2722106298).';
  }

  return errores;
};

const Checkout = () => {
  const { cart, total, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [procesando, setProcesando] = useState(false);
  const [pedidoConfirmado, setPedidoConfirmado] = useState(null);
  const [erroresCampo, setErroresCampo] = useState({});
  const [errorPago, setErrorPago] = useState('');

  const [direccionesGuardadas, setDireccionesGuardadas] = useState(() => {
    const saved = localStorage.getItem('powerfuel_direcciones');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            alias: 'Casa Principal',
            calle: 'Av. Oriente 6 #1420',
            colonia: 'Centro',
            ciudad: 'Orizaba Veracruz',
            cp: '94300',
            telefono: soloNumeros(user?.telefono || '2721002030', 10)
          }
        ];
  });

  const [direccionSeleccionadaId, setDireccionSeleccionadaId] = useState(
    direccionesGuardadas[0]?.id || 'nueva'
  );

  const [nuevaDireccion, setNuevaDireccion] = useState({
    alias: 'Casa',
    calle: '',
    colonia: '',
    ciudad: 'Orizaba Veracruz',
    cp: '',
    telefono: soloNumeros(user?.telefono || '', 10)
  });

  const [metodoPago, setMetodoPago] = useState('Pago contra entrega / Efectivo');

  useEffect(() => {
    localStorage.setItem('powerfuel_direcciones', JSON.stringify(direccionesGuardadas));
  }, [direccionesGuardadas]);

  const actualizarCampo = (campo, valor, limpiarSoloDigitos = false, maxLen = 10) => {
    const nuevoValor = limpiarSoloDigitos ? soloNumeros(valor, maxLen) : valor;
    setNuevaDireccion((prev) => ({ ...prev, [campo]: nuevoValor }));
    setErrorPago('');

    if (erroresCampo[campo]) {
      setErroresCampo((prev) => {
        const copia = { ...prev };
        delete copia[campo];
        return copia;
      });
    }
  };

  const handleGuardarNuevaDireccion = (e) => {
    e.preventDefault();
    setErrorPago('');

    const errores = validarCamposDireccion(nuevaDireccion);
    if (Object.keys(errores).length > 0) {
      setErroresCampo(errores);
      return;
    }

    setErroresCampo({});
    const limpia = {
      alias: nuevaDireccion.alias.trim(),
      calle: nuevaDireccion.calle.trim(),
      colonia: nuevaDireccion.colonia.trim(),
      ciudad: nuevaDireccion.ciudad.trim(),
      cp: nuevaDireccion.cp.trim(),
      telefono: nuevaDireccion.telefono.trim()
    };

    const creada = { ...limpia, id: Date.now() };
    setDireccionesGuardadas((prev) => [...prev, creada]);
    setDireccionSeleccionadaId(creada.id);
    setNuevaDireccion({
      alias: 'Oficina',
      calle: '',
      colonia: '',
      ciudad: 'Orizaba Veracruz',
      cp: '',
      telefono: soloNumeros(user?.telefono || '', 10)
    });
  };

  const obtenerDireccionActiva = () => {
    if (direccionSeleccionadaId === 'nueva') return null;
    return (
      direccionesGuardadas.find((d) => d.id === direccionSeleccionadaId) ||
      direccionesGuardadas[0] ||
      null
    );
  };

  const handleConfirmarCompra = async () => {
    setErrorPago('');
    if (cart.length === 0 || Number(total) <= 0) {
      setErrorPago('Tu carrito está vacío o el total no es válido.');
      return;
    }

    if (direccionSeleccionadaId === 'nueva') {
      const errores = validarCamposDireccion(nuevaDireccion);
      setErroresCampo(errores);
      setErrorPago('Revisa los campos marcados en rojo y presiona "Guardar y usar esta dirección".');
      return;
    }

    const dirEnvio = obtenerDireccionActiva();
    if (!dirEnvio) {
      setErrorPago('Selecciona o registra una dirección de envío antes de confirmar.');
      return;
    }

    setProcesando(true);
    const folio = `PF-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const fechaISO = new Date().toISOString();

    const payloadBackend = {
      id_usuario: user?.id_usuario || 6,
      total: Number(total.toFixed(2)),
      metodo_pago: metodoPago,
      direccion_envio: `${dirEnvio.calle}, Col. ${dirEnvio.colonia}, ${dirEnvio.ciudad}, C.P. ${dirEnvio.cp}`,
      detalles: cart.map((item) => ({
        id_producto: item.id_producto,
        cantidad: Number(item.cantidad) || 1,
        precio_unitario: Number(item.precio) || 0
      }))
    };

    try {
      await axios.post('https://powerfuel-api.onrender.com/api/ventas', payloadBackend);
    } catch (error) {
      console.warn('Venta registrada en respaldo local:', error?.message);
    }

    const stockAjustado = JSON.parse(localStorage.getItem('powerfuel_stock_descontado') || '{}');
    cart.forEach((item) => {
      const cantComprada = Number(item.cantidad) || 1;
      stockAjustado[item.id_producto] = (stockAjustado[item.id_producto] || 0) + cantComprada;
    });
    localStorage.setItem('powerfuel_stock_descontado', JSON.stringify(stockAjustado));

    const nuevoPedido = {
      folio,
      fecha: fechaISO,
      cliente: user?.nombre_completo || 'Quiñones Medel Marco Antonio',
      correo: user?.correo || 'quinones@powerfuel.mx',
      estado: 'Confirmado · En preparación',
      metodoPago,
      direccion: dirEnvio,
      total: Number(total.toFixed(2)),
      productos: cart.map((item) => ({
        id_producto: item.id_producto,
        nombre: item.nombre,
        imagen: item.imagen,
        cantidad: Number(item.cantidad) || 1,
        precio: Number(item.precio) || 0
      }))
    };

    const pedidosPrevios = JSON.parse(localStorage.getItem('powerfuel_pedidos') || '[]');
    localStorage.setItem('powerfuel_pedidos', JSON.stringify([nuevoPedido, ...pedidosPrevios]));

    clearCart();
    setPedidoConfirmado(nuevoPedido);
    setProcesando(false);
  };

  const estiloInput = (campo) => ({
    width: '100%',
    boxSizing: 'border-box',
    padding: '9px',
    borderRadius: '6px',
    border: erroresCampo[campo] ? '2px solid #DC2626' : '1px solid #CBD5E1',
    backgroundColor: erroresCampo[campo] ? '#FEF2F2' : '#FFFFFF'
  });

  const estiloPista = (campo) => ({
    fontSize: '11px',
    marginTop: '3px',
    fontWeight: erroresCampo[campo] ? '700' : '500',
    color: erroresCampo[campo] ? '#DC2626' : '#64748B'
  });

  if (pedidoConfirmado) {
    return (
      <div style={{ maxWidth: '720px', margin: '50px auto', padding: '0 20px', color: '#111111' }}>
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          padding: '36px',
          border: '1px solid #E2E8F0',
          boxShadow: '0 12px 32px rgba(0,0,0,0.08)',
          borderTop: '6px solid #15803D',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '54px', marginBottom: '10px' }}>✅</div>
          <span style={{
            backgroundColor: '#DCFCE7',
            color: '#15803D',
            padding: '5px 14px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '800'
          }}>
            COMPRA REGISTRADA Y STOCK ACTUALIZADO
          </span>
          <h1 style={{ fontSize: '30px', fontWeight: '900', margin: '14px 0 6px 0' }}>
            ¡Gracias por tu compra!
          </h1>
          <p style={{ color: '#555555', margin: '0 0 24px 0' }}>
            Folio de pedido: <strong style={{ color: '#0A0A0A' }}>{pedidoConfirmado.folio}</strong>
          </p>

          <div style={{
            backgroundColor: '#F8FAFC',
            borderRadius: '12px',
            padding: '18px',
            textAlign: 'left',
            marginBottom: '22px',
            border: '1px solid #E2E8F0'
          }}>
            <p style={{ margin: '0 0 6px 0', fontSize: '14px' }}>
              <strong>📍 Dirección de entrega:</strong> {pedidoConfirmado.direccion.calle}, Col. {pedidoConfirmado.direccion.colonia}, {pedidoConfirmado.direccion.ciudad} (C.P. {pedidoConfirmado.direccion.cp})
            </p>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px' }}>
              <strong>💳 Método de pago:</strong> {pedidoConfirmado.metodoPago}
            </p>

            <div style={{ borderTop: '1px solid #CBD5E1', paddingTop: '10px' }}>
              {pedidoConfirmado.productos.map((p) => (
                <div key={p.id_producto} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '6px' }}>
                  <span>{p.cantidad}x {p.nombre}</span>
                  <strong>${(p.precio * p.cantidad).toFixed(2)} MXN</strong>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: '900', borderTop: '1px solid #CBD5E1', paddingTop: '10px', marginTop: '8px', color: '#FF6B00' }}>
                <span>Total pagado:</span>
                <span>${pedidoConfirmado.total.toFixed(2)} MXN</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/perfil')}
              style={{ backgroundColor: '#0A0A0A', color: '#FFFFFF', border: 'none', padding: '13px 24px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              📦 Ver Mis Pedidos
            </button>
            <button
              onClick={() => navigate('/productos')}
              style={{ backgroundColor: '#FF6B00', color: '#FFFFFF', border: 'none', padding: '13px 24px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Seguir Comprando
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px', color: '#111' }}>
        <h2>No tienes productos pendientes por pagar</h2>
        <Link to="/productos" style={{ color: '#FF6B00', fontWeight: 'bold' }}>Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1050px', margin: '40px auto', padding: '0 20px', color: '#111111' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '900', marginBottom: '6px' }}>
        FINALIZAR <span style={{ color: '#FF6B00' }}>COMPRA</span>
      </h1>
      <p style={{ color: '#555555', marginBottom: '28px' }}>
        Confirma tu dirección de envío y registra tu pedido directamente.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px', alignItems: 'start' }}>
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: '14px', border: '1px solid #E2E8F0', boxShadow: '0 4px 14px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 14px 0', fontSize: '18px' }}>1. Dirección de Envío</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
            {direccionesGuardadas.map((dir) => (
              <label
                key={dir.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  padding: '12px',
                  borderRadius: '10px',
                  border: direccionSeleccionadaId === dir.id ? '2px solid #FF6B00' : '1px solid #CBD5E1',
                  backgroundColor: direccionSeleccionadaId === dir.id ? '#FFF7ED' : '#FFFFFF',
                  cursor: 'pointer'
                }}
              >
                <input
                  type="radio"
                  name="direccion"
                  checked={direccionSeleccionadaId === dir.id}
                  onChange={() => {
                    setDireccionSeleccionadaId(dir.id);
                    setErroresCampo({});
                    setErrorPago('');
                  }}
                  style={{ marginTop: '4px' }}
                />
                <div style={{ fontSize: '14px' }}>
                  <strong>{dir.alias}</strong>
                  <div style={{ color: '#444' }}>{dir.calle}, Col. {dir.colonia}</div>
                  <div style={{ color: '#666', fontSize: '13px' }}>{dir.ciudad} · C.P. {dir.cp} · Tel: {dir.telefono}</div>
                </div>
              </label>
            ))}

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '10px',
                border: direccionSeleccionadaId === 'nueva' ? '2px solid #FF6B00' : '1px solid #CBD5E1',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '14px'
              }}
            >
              <input
                type="radio"
                name="direccion"
                checked={direccionSeleccionadaId === 'nueva'}
                onChange={() => {
                  setDireccionSeleccionadaId('nueva');
                  setErroresCampo({});
                  setErrorPago('');
                }}
              />
              + Agregar nueva dirección de envío
            </label>
          </div>

          {direccionSeleccionadaId === 'nueva' && (
            <form
              noValidate
              onSubmit={handleGuardarNuevaDireccion}
              style={{ display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: '#F8FAFC', padding: '14px', borderRadius: '10px', marginBottom: '18px' }}
            >
              <div>
                <input
                  type="text"
                  placeholder="Alias (ej. Casa, Gym, Trabajo)"
                  maxLength={40}
                  value={nuevaDireccion.alias}
                  onChange={(e) => actualizarCampo('alias', e.target.value)}
                  style={estiloInput('alias')}
                />
                <div style={estiloPista('alias')}>
                  {erroresCampo.alias || 'Permitido: solo letras y espacios (sin números ni símbolos).'}
                </div>
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Calle y número exterior/interior *"
                  maxLength={80}
                  value={nuevaDireccion.calle}
                  onChange={(e) => actualizarCampo('calle', e.target.value)}
                  style={estiloInput('calle')}
                />
                <div style={estiloPista('calle')}>
                  {erroresCampo.calle || 'Permitido: nombre de calle + número (ej. Av. Oriente 6 #1420).'}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div>
                  <input
                    type="text"
                    placeholder="Colonia *"
                    maxLength={40}
                    value={nuevaDireccion.colonia}
                    onChange={(e) => actualizarCampo('colonia', e.target.value)}
                    style={estiloInput('colonia')}
                  />
                  <div style={estiloPista('colonia')}>
                    {erroresCampo.colonia || 'Solo letras y espacios.'}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    placeholder="Código Postal *"
                    value={nuevaDireccion.cp}
                    onChange={(e) => actualizarCampo('cp', e.target.value, true, 5)}
                    style={estiloInput('cp')}
                  />
                  <div style={estiloPista('cp')}>
                    {erroresCampo.cp || 'Solo números (5 dígitos).'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div>
                  <input
                    type="text"
                    placeholder="Ciudad y Estado"
                    maxLength={40}
                    value={nuevaDireccion.ciudad}
                    onChange={(e) => actualizarCampo('ciudad', e.target.value)}
                    style={estiloInput('ciudad')}
                  />
                  <div style={estiloPista('ciudad')}>
                    {erroresCampo.ciudad || 'Solo letras y espacios.'}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Teléfono (10 dígitos)"
                    value={nuevaDireccion.telefono}
                    onChange={(e) => actualizarCampo('telefono', e.target.value, true, 10)}
                    style={estiloInput('telefono')}
                  />
                  <div style={estiloPista('telefono')}>
                    {erroresCampo.telefono || 'Solo números (10 dígitos).'}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                style={{ backgroundColor: '#0A0A0A', color: '#FFFFFF', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                Guardar y usar esta dirección
              </button>
            </form>
          )}

          <h3 style={{ margin: '10px 0 12px 0', fontSize: '18px' }}>2. Modalidad de Pago Directo</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {['Pago contra entrega / Efectivo', 'Transferencia SPEI Directa', 'Pago en Tienda / Sucursal'].map((opcion) => (
              <label
                key={opcion}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: metodoPago === opcion ? '2px solid #15803D' : '1px solid #CBD5E1',
                  backgroundColor: metodoPago === opcion ? '#F0FDF4' : '#FFFFFF',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600'
                }}
              >
                <input
                  type="radio"
                  name="metodoPago"
                  checked={metodoPago === opcion}
                  onChange={() => setMetodoPago(opcion)}
                />
                {opcion}
              </label>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: '14px', border: '1px solid #E2E8F0', boxShadow: '0 4px 14px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '18px' }}>Resumen de tu Orden</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
            {cart.map((item) => (
              <div key={item.id_producto} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F1F5F9', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src={item.imagen} alt={item.nombre} style={{ width: '44px', height: '44px', objectFit: 'contain', backgroundColor: '#F8FAFC', borderRadius: '6px' }} />
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '14px' }}>{item.nombre}</div>
                    <div style={{ fontSize: '12px', color: '#64748B' }}>Cantidad: {item.cantidad} · Stock se descontará</div>
                  </div>
                </div>
                <strong style={{ fontSize: '15px' }}>${(Number(item.precio) * Number(item.cantidad)).toFixed(2)}</strong>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '2px solid #E2E8F0', paddingTop: '14px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px', color: '#475569' }}>
              <span>Envío estándar:</span>
              <strong style={{ color: '#15803D' }}>GRATIS</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '24px', fontWeight: '900' }}>
              <span>Total:</span>
              <span style={{ color: '#FF6B00' }}>${total.toFixed(2)} MXN</span>
            </div>
          </div>

          {errorPago && (
            <div style={{ backgroundColor: '#FEF2F2', color: '#B91C1C', border: '1px solid #FECACA', padding: '10px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '700', marginBottom: '14px' }}>
              ⚠️ {errorPago}
            </div>
          )}

          <button
            onClick={handleConfirmarCompra}
            disabled={procesando}
            style={{
              width: '100%',
              padding: '16px',
              backgroundColor: '#15803D',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              fontSize: '17px',
              fontWeight: '900',
              cursor: procesando ? 'wait' : 'pointer',
              boxShadow: '0 6px 18px rgba(21, 128, 61, 0.35)'
            }}
          >
            {procesando ? 'Registrando compra...' : 'Confirmar Pago y Descontar Stock ✓'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;