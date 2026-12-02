import React, { useContext, useState } from 'react';
// === INICIO MODIFICACIÓN: Se deja un solo import de react-router-dom con useNavigate ===
import { Link, useNavigate } from 'react-router-dom';
// === FIN MODIFICACIÓN ===
import { CartContext } from '../context/CartContext';

const Carrito = () => {
  const { cart, addToCart, decreaseQuantity, clearCart, total } = useContext(CartContext);
  // === INICIO MODIFICACIÓN: Se agrega navigate para ir a /checkout ===
  const navigate = useNavigate();
  // === FIN MODIFICACIÓN ===
  const [cuponInput, setCuponInput] = useState('');
  const [descuentoAplicado, setDescuentoAplicado] = useState(false);

  // Valida el cupón POWERFUEL10 del Inicio
  const aplicarCupon = (e) => {
    e.preventDefault();
    if (cuponInput.trim().toUpperCase() === 'POWERFUEL10') {
      setDescuentoAplicado(true);
    } else {
      alert('Código no válido. Prueba con: POWERFUEL10');
    }
  };

  const montoDescuento = descuentoAplicado ? total * 0.1 : 0;
  const totalFinal = total - montoDescuento;

  return (
    <div style={{ maxWidth: '1000px', margin: '45px auto', padding: '0 20px', color: '#111111' }}>
      
      {/* Encabezado Deportivo Centrado */}
      <div style={{ textAlign: 'center', marginBottom: '35px' }}>
        <span style={{
          backgroundColor: '#FFF0E6',
          color: '#FF6B00',
          padding: '5px 14px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold',
          letterSpacing: '1px',
          textTransform: 'uppercase'
        }}>
          Checkout Seguro · PowerFuel México
        </span>
        <h1 style={{ color: '#0A0A0A', fontSize: '38px', fontWeight: '900', margin: '10px 0 6px 0' }}>
          TU <span style={{ color: '#FF6B00' }}>CARRITO</span>
        </h1>
        <p style={{ color: '#666666', fontSize: '15px', margin: 0 }}>
          Revisa tus suplementos, ajusta las cantidades y confirma tu orden.
        </p>
      </div>

      {cart.length === 0 ? (
        /* Vista cuando el carrito está vacío */
        <div style={{
          textAlign: 'center',
          padding: '60px 30px',
          backgroundColor: '#FFFFFF',
          border: '1px solid #EAEAEA',
          borderRadius: '16px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.06)'
        }}>
          <div style={{ fontSize: '50px', marginBottom: '15px' }}>🛒</div>
          <h2 style={{ margin: '0 0 10px 0', fontSize: '24px', color: '#0A0A0A' }}>Tu carrito está vacío</h2>
          <p style={{ fontSize: '16px', color: '#666666', marginBottom: '25px' }}>
            Aún no has agregado suplementos a tu pedido.
          </p>
          <Link
            to="/productos"
            style={{
              display: 'inline-block',
              backgroundColor: '#FF6B00',
              color: '#FFFFFF',
              padding: '14px 30px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '15px',
              boxShadow: '0 4px 15px rgba(255, 107, 0, 0.35)'
            }}
          >
            Explorar Suplementos 🔥
          </Link>
        </div>
      ) : (
        /* Contenedor Principal Estilizado */
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          border: '1px solid #EAEAEA',
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
          overflow: 'hidden'
        }}>
          
          {/* Tabla con encabezados oscuros y texto centrado */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
              <thead>
                <tr style={{ backgroundColor: '#0A0A0A', color: '#FFFFFF' }}>
                  <th style={{ padding: '16px', fontSize: '14px', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                    Productos
                  </th>
                  <th style={{ padding: '16px', fontSize: '14px', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                    Cantidad de productos
                  </th>
                  <th style={{ padding: '16px', fontSize: '14px', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                    Precio Unitario
                  </th>
                  <th style={{ padding: '16px', fontSize: '14px', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                    Subtotal
                  </th>
                </tr>
              </thead>

              <tbody>
                {cart.map((prod, index) => {
                  const cantidad = prod.cantidad || 1;
                  const subtotalFila = Number(prod.precio || 0) * cantidad;

                  return (
                    <tr
                      key={prod.id_producto}
                      style={{
                        borderBottom: '1px solid #F0F0F0',
                        backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#FAFAFA'
                      }}
                    >
                      {/* Columna 1: Imagen miniatura + Nombre centrado */}
                      <td style={{ padding: '18px 15px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
                          <img
                            src={prod.imagen || 'https://via.placeholder.com/60?text=PF'}
                            alt={prod.nombre}
                            style={{
                              width: '52px',
                              height: '52px',
                              objectFit: 'contain',
                              backgroundColor: '#F5F5F5',
                              borderRadius: '8px',
                              padding: '4px'
                            }}
                          />
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '16px', fontWeight: '700', color: '#0A0A0A' }}>
                              {prod.nombre}
                            </div>
                            <div style={{ fontSize: '12px', color: '#777777' }}>
                              {prod.marca || 'PowerFuel'}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Columna 2: Control - y + centrado */}
                      <td style={{ padding: '18px 15px' }}>
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          border: '2px solid #0A0A0A',
                          borderRadius: '8px',
                          overflow: 'hidden'
                        }}>
                          <button
                            onClick={() => decreaseQuantity(prod.id_producto)}
                            style={{
                              width: '34px',
                              height: '34px',
                              backgroundColor: '#0A0A0A',
                              color: '#FFFFFF',
                              border: 'none',
                              fontWeight: 'bold',
                              fontSize: '18px',
                              cursor: 'pointer'
                            }}
                          >
                            -
                          </button>

                          <span style={{
                            padding: '0 16px',
                            fontSize: '16px',
                            fontWeight: '900',
                            color: '#0A0A0A'
                          }}>
                            {cantidad}
                          </span>

                          <button
                            onClick={() => addToCart(prod, 1)}
                            disabled={prod.stock && cantidad >= prod.stock}
                            style={{
                              width: '34px',
                              height: '34px',
                              backgroundColor: prod.stock && cantidad >= prod.stock ? '#CCCCCC' : '#FF6B00',
                              color: '#FFFFFF',
                              border: 'none',
                              fontWeight: 'bold',
                              fontSize: '18px',
                              cursor: prod.stock && cantidad >= prod.stock ? 'not-allowed' : 'pointer'
                            }}
                          >
                            +
                          </button>
                        </div>
                      </td>

                      {/* Columna 3: Precio unitario centrado */}
                      <td style={{ padding: '18px 15px', fontSize: '16px', fontWeight: '600', color: '#444444' }}>
                        ${prod.precio}
                      </td>

                      {/* Columna 4: Subtotal de la fila centrado */}
                      <td style={{ padding: '18px 15px', fontSize: '17px', fontWeight: '800', color: '#0A0A0A' }}>
                        ${subtotalFila}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Zona inferior: Cupón + Resumen de Totales + Botones */}
          <div style={{
            padding: '28px 30px',
            backgroundColor: '#F9FAFB',
            borderTop: '2px solid #EEEEEE',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '22px'
          }}>
            
            {/* Caja para aplicar código de descuento */}
            <form onSubmit={aplicarCupon} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <input
                type="text"
                placeholder="Código promocional (ej. POWERFUEL10)"
                value={cuponInput}
                onChange={(e) => setCuponInput(e.target.value)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '8px',
                  border: '1px solid #CCCCCC',
                  fontSize: '14px',
                  width: '250px',
                  textAlign: 'center',
                  textTransform: 'uppercase'
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: '#0A0A0A',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                Aplicar Cupón
              </button>
            </form>

            {/* Desglose de Total Centrado */}
            <div style={{ textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '15px', color: '#555555' }}>
                Subtotal: <strong>${total}</strong> · Envío: <strong style={{ color: '#15803D' }}>GRATIS</strong>
              </p>

              {descuentoAplicado && (
                <p style={{ margin: '0 0 6px 0', fontSize: '15px', color: '#15803D', fontWeight: 'bold' }}>
                  🏷️ Descuento POWERFUEL10 (10%): -${montoDescuento.toFixed(2)}
                </p>
              )}

              <h2 style={{ fontSize: '34px', fontWeight: '900', margin: '8px 0 0 0', color: '#0A0A0A' }}>
                Total a Pagar: <span style={{ color: '#FF6B00' }}>${totalFinal.toFixed(2)}</span>
              </h2>
            </div>

            {/* Botones de acción centrados */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
              <button
                onClick={clearCart}
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#DC2626',
                  border: '2px solid #DC2626',
                  padding: '13px 26px',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '15px',
                  cursor: 'pointer'
                }}
              >
                🗑️ Vaciar Carrito
              </button>

              {/* === INICIO MODIFICACIÓN: Redirige a la vista /checkout === */}
              <button
                onClick={() => navigate('/checkout')}
                style={{
                  backgroundColor: '#15803D',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '14px 36px',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '16px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(21, 128, 61, 0.35)'
                }}
              >
                Finalizar Compra ✓
              </button>
              {/* === FIN MODIFICACIÓN === */}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Carrito;
