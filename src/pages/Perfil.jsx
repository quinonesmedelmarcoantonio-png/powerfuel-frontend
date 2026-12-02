import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const DIAS_LIMITE_DEVOLUCION = 15;
const MAX_DEVOLUCIONES_MENSUALES = 4;

const DIRECCION_PRINCIPAL_DEFAULT = {
  id: 'dir-principal-orizaba',
  alias: 'Casa / Principal',
  calle: 'Av. Oriente 6 #1420',
  colonia: 'Centro',
  ciudad: 'Orizaba, Veracruz',
  cp: '94300',
  telefono: '2722106298'
};

const Perfil = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [tabActiva, setTabActiva] = useState('direcciones');
  const [pedidos] = useState(() => JSON.parse(localStorage.getItem('powerfuel_pedidos') || '[]'));
  const [direcciones, setDirecciones] = useState(() =>
    JSON.parse(localStorage.getItem('powerfuel_direcciones') || '[]')
  );
  const [devoluciones, setDevoluciones] = useState(() =>
    JSON.parse(localStorage.getItem('powerfuel_devoluciones') || '[]')
  );

  // Estado para agregar dirección desde Mis Direcciones
  const [nuevaDir, setNuevaDir] = useState({
    alias: '',
    calle: '',
    colonia: '',
    ciudad: 'Orizaba, Veracruz',
    cp: '',
    telefono: user?.telefono || '2722106298'
  });

  const [formDev, setFormDev] = useState({
    folioPedido: '',
    producto: '',
    motivo: 'Producto dañado o sello roto',
    comentarios: '',
    correoContacto: user?.correo || '',
    aceptaPolitica: false
  });

  const calcularDiasDesdeCompra = (fechaISO) => {
    const compra = new Date(fechaISO);
    const hoy = new Date();
    const diffMs = hoy - compra;
    return Math.floor(diffMs / (1000 * 60 * 60 * 24));
  };

  const devolucionesUltimos30Dias = devoluciones.filter((d) => {
    if (!d.fechaISO) return true;
    return calcularDiasDesdeCompra(d.fechaISO) <= 30;
  }).length;

  const pedidoYaTieneDevolucion = (folio) =>
    devoluciones.some((d) => d.folioPedido.trim().toUpperCase() === folio.trim().toUpperCase());

  const iniciarDevolucionDesdePedido = (pedido) => {
    if (pedidoYaTieneDevolucion(pedido.folio)) {
      alert(`El pedido ${pedido.folio} ya cuenta con una solicitud de devolución registrada.`);
      return;
    }
    const dias = calcularDiasDesdeCompra(pedido.fecha);
    if (dias > DIAS_LIMITE_DEVOLUCION) {
      alert(`Plazo vencido: este pedido tiene ${dias} días y el límite de garantía es de ${DIAS_LIMITE_DEVOLUCION} días naturales.`);
      return;
    }

    setFormDev({
      folioPedido: pedido.folio,
      producto: pedido.productos?.[0]?.nombre || '',
      motivo: 'Producto dañado o sello roto',
      comentarios: '',
      correoContacto: user?.correo || pedido.correo || '',
      aceptaPolitica: false
    });
    setTabActiva('devoluciones');
  };

  const enviarSolicitudDevolucion = (e) => {
    e.preventDefault();
    const folioLimpio = formDev.folioPedido.trim().toUpperCase();

    if (devolucionesUltimos30Dias >= MAX_DEVOLUCIONES_MENSUALES) {
      alert(`Límite alcanzado: solo se permiten máximo ${MAX_DEVOLUCIONES_MENSUALES} solicitudes de devolución cada 30 días por cuenta.`);
      return;
    }

    const pedidoReal = pedidos.find((p) => p.folio.toUpperCase() === folioLimpio);
    if (!pedidoReal) {
      alert(`Folio inválido: no encontramos el pedido "${folioLimpio}" en tu historial de compras.`);
      return;
    }

    if (pedidoYaTieneDevolucion(folioLimpio)) {
      alert(`Este pedido (${folioLimpio}) ya tiene una devolución registrada. No se permiten solicitudes duplicadas.`);
      return;
    }

    const diasTranscurridos = calcularDiasDesdeCompra(pedidoReal.fecha);
    if (diasTranscurridos > DIAS_LIMITE_DEVOLUCION) {
      alert(`Fuera de plazo: han pasado ${diasTranscurridos} días desde tu compra (límite máximo: ${DIAS_LIMITE_DEVOLUCION} días).`);
      return;
    }

    if (!formDev.aceptaPolitica) {
      alert('Debes confirmar que el suplemento no ha sido abierto ni consumido (salvo defecto de fábrica).');
      return;
    }

    if (!formDev.comentarios.trim()) {
      alert('Explica brevemente el motivo de la devolución.');
      return;
    }

    const nuevaDev = {
      id: `DEV-${Math.floor(1000 + Math.random() * 9000)}`,
      fecha: new Date().toLocaleDateString('es-MX'),
      fechaISO: new Date().toISOString(),
      estado: 'En revisión · Sujeto a validación física',
      folioPedido: folioLimpio,
      producto: formDev.producto || pedidoReal.productos?.[0]?.nombre || 'Suplemento',
      motivo: formDev.motivo,
      comentarios: formDev.comentarios,
      correoContacto: formDev.correoContacto
    };

    const actualizadas = [nuevaDev, ...devoluciones];
    setDevoluciones(actualizadas);
    localStorage.setItem('powerfuel_devoluciones', JSON.stringify(actualizadas));
    setFormDev({
      folioPedido: '',
      producto: '',
      motivo: 'Producto dañado o sello roto',
      comentarios: '',
      correoContacto: user?.correo || '',
      aceptaPolitica: false
    });
    alert(`Solicitud ${nuevaDev.id} registrada (${actualizadas.length}/${MAX_DEVOLUCIONES_MENSUALES} permitidas en el mes).`);
  };

  const guardarDireccion = (e) => {
    e.preventDefault();
    const cpLimpio = nuevaDir.cp.replace(/\D/g, '');
    const telLimpio = nuevaDir.telefono.replace(/\D/g, '');

    if (!nuevaDir.calle.trim() || !nuevaDir.colonia.trim() || !nuevaDir.ciudad.trim()) {
      alert('Completa calle, colonia y ciudad.');
      return;
    }
    if (!/^\d{5}$/.test(cpLimpio)) {
      alert('El código postal debe contener exactamente 5 números.');
      return;
    }
    if (telLimpio.length < 10) {
      alert('Ingresa un teléfono válido de 10 dígitos.');
      return;
    }

    const registrada = {
      id: `dir-${Date.now()}`,
      alias: nuevaDir.alias.trim() || 'Dirección guardada',
      calle: nuevaDir.calle.trim(),
      colonia: nuevaDir.colonia.trim(),
      ciudad: nuevaDir.ciudad.trim(),
      cp: cpLimpio,
      telefono: telLimpio
    };

    const actualizadas = [registrada, ...direcciones];
    setDirecciones(actualizadas);
    localStorage.setItem('powerfuel_direcciones', JSON.stringify(actualizadas));
    localStorage.setItem('powerfuel_direccion_activa', JSON.stringify(registrada));
    setNuevaDir({
      alias: '',
      calle: '',
      colonia: '',
      ciudad: 'Orizaba, Veracruz',
      cp: '',
      telefono: telLimpio
    });
    alert('Dirección guardada correctamente.');
  };

  const restaurarDireccionPrincipal = () => {
    const existe = direcciones.some((d) => d.id === DIRECCION_PRINCIPAL_DEFAULT.id);
    if (existe) {
      alert('Tu dirección principal ya está en la lista.');
      return;
    }
    const actualizadas = [DIRECCION_PRINCIPAL_DEFAULT, ...direcciones];
    setDirecciones(actualizadas);
    localStorage.setItem('powerfuel_direcciones', JSON.stringify(actualizadas));
  };

  const eliminarDireccion = (id) => {
    const filtradas = direcciones.filter((d) => d.id !== id);
    setDirecciones(filtradas);
    localStorage.setItem('powerfuel_direcciones', JSON.stringify(filtradas));
  };

  const handleEliminarCuenta = async () => {
    if (!window.confirm('¿Seguro que deseas eliminar tu cuenta permanentemente?')) return;
    try {
      await axios.delete(`https://powerfuel-api.onrender.com/api/usuarios/${user.id_usuario}`);
      alert('Tu cuenta ha sido eliminada.');
      logout();
      navigate('/registro');
    } catch (err) {
      alert('No se pudo eliminar la cuenta. Verifica que el backend esté corriendo.');
    }
  };

  if (!user) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#000' }}>
        <h2 style={{ color: '#FF6B00' }}>No has iniciado sesión</h2>
        <p>Inicia sesión para consultar tus pedidos y direcciones.</p>
      </div>
    );
  }

  const limiteMensualAlcanzado = devolucionesUltimos30Dias >= MAX_DEVOLUCIONES_MENSUALES;

  return (
    <div style={{ maxWidth: '960px', margin: '40px auto', padding: '0 20px', color: '#111111' }}>
      <div style={{
        backgroundColor: '#0A0A0A',
        color: '#FFFFFF',
        padding: '26px 30px',
        borderRadius: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px',
        marginBottom: '24px'
      }}>
        <div>
          <span style={{ color: '#FF6B00', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase' }}>
            Panel de Cliente · PowerFuel
          </span>
          <h1 style={{ margin: '4px 0', fontSize: '28px' }}>{user.nombre_completo}</h1>
          <p style={{ margin: 0, color: '#CBD5E1', fontSize: '14px' }}>
            {user.correo} · Tel: {user.telefono || 'Sin teléfono'}
          </p>
        </div>

        <button
          onClick={handleEliminarCuenta}
          style={{ padding: '10px 16px', backgroundColor: '#DC2626', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '13px' }}
        >
          Eliminar cuenta
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
        {[
          { id: 'pedidos', label: `📦 Mis Pedidos (${pedidos.length})` },
          { id: 'devoluciones', label: `🔄 Devoluciones (${devolucionesUltimos30Dias}/${MAX_DEVOLUCIONES_MENSUALES} mes)` },
          { id: 'direcciones', label: `📍 Mis Direcciones (${direcciones.length})` }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setTabActiva(tab.id)}
            style={{
              padding: '12px 20px',
              borderRadius: '10px',
              border: tabActiva === tab.id ? '2px solid #FF6B00' : '1px solid #CBD5E1',
              backgroundColor: tabActiva === tab.id ? '#FF6B00' : '#FFFFFF',
              color: tabActiva === tab.id ? '#FFFFFF' : '#0A0A0A',
              fontWeight: '800',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* PESTAÑA 1: MIS PEDIDOS */}
      {tabActiva === 'pedidos' && (
        <div>
          {pedidos.length === 0 ? (
            <div style={{ backgroundColor: '#FFFFFF', padding: '40px', borderRadius: '14px', textAlign: 'center', border: '1px solid #E2E8F0' }}>
              <h3>Aún no tienes pedidos registrados</h3>
              <p style={{ color: '#64748B', marginBottom: '20px' }}>Cuando confirmes una compra en el carrito aparecerá aquí tu historial completo.</p>
              <button
                onClick={() => navigate('/productos')}
                style={{ backgroundColor: '#FF6B00', color: '#FFFFFF', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                Ir a Comprar Suplementos
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {pedidos.map((ped) => {
                const yaDevuelto = pedidoYaTieneDevolucion(ped.folio);
                const diasCompra = calcularDiasDesdeCompra(ped.fecha);
                const fueraDePlazo = diasCompra > DIAS_LIMITE_DEVOLUCION;
                const bloqueado = yaDevuelto || fueraDePlazo || limiteMensualAlcanzado;

                return (
                  <div key={ped.folio} style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #E2E8F0', padding: '22px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px', marginBottom: '14px' }}>
                      <div>
                        <span style={{ fontWeight: '900', fontSize: '17px', color: '#0A0A0A' }}>Pedido #{ped.folio}</span>
                        <div style={{ fontSize: '13px', color: '#64748B' }}>
                          Fecha: {new Date(ped.fecha).toLocaleString('es-MX')} · {ped.metodoPago}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ backgroundColor: '#DCFCE7', color: '#15803D', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '800' }}>
                          {ped.estado}
                        </span>
                        <div style={{ fontWeight: '900', fontSize: '18px', color: '#FF6B00', marginTop: '4px' }}>
                          ${ped.total.toFixed(2)} MXN
                        </div>
                      </div>
                    </div>

                    <div style={{ fontSize: '13px', color: '#475569', marginBottom: '12px' }}>
                      <strong>📍 Enviado a:</strong> {ped.direccion?.calle}, Col. {ped.direccion?.colonia}, {ped.direccion?.ciudad} (C.P. {ped.direccion?.cp})
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                      {ped.productos?.map((prod, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F8FAFC', padding: '8px 12px', borderRadius: '8px' }}>
                          <span style={{ fontWeight: '600', fontSize: '14px' }}>{prod.cantidad}x {prod.nombre}</span>
                          <span style={{ fontWeight: '700', fontSize: '14px' }}>${(prod.precio * prod.cantidad).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                      <span style={{ fontSize: '12px', color: '#64748B' }}>
                        Garantía vigente: {Math.max(0, DIAS_LIMITE_DEVOLUCION - diasCompra)} días restantes
                      </span>

                      <button
                        onClick={() => iniciarDevolucionDesdePedido(ped)}
                        disabled={bloqueado}
                        style={{
                          backgroundColor: bloqueado ? '#F1F5F9' : '#FFF0E6',
                          color: bloqueado ? '#94A3B8' : '#FF6B00',
                          border: bloqueado ? '1px solid #CBD5E1' : '1px solid #FF6B00',
                          padding: '8px 16px',
                          borderRadius: '8px',
                          fontWeight: 'bold',
                          fontSize: '13px',
                          cursor: bloqueado ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {yaDevuelto
                          ? '✓ Devolución ya solicitada'
                          : fueraDePlazo
                            ? 'Plazo de 15 días vencido'
                            : limiteMensualAlcanzado
                              ? 'Límite mensual alcanzado'
                              : '🔄 Solicitar Devolución de este Pedido'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* PESTAÑA 2: FORMULARIO DE DEVOLUCIÓN */}
      {tabActiva === 'devoluciones' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          <form onSubmit={enviarSolicitudDevolucion} style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: '14px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <h3 style={{ margin: 0, fontSize: '20px' }}>Formulario de Devolución</h3>
              <span style={{
                backgroundColor: limiteMensualAlcanzado ? '#FEE2E2' : '#FFF0E6',
                color: limiteMensualAlcanzado ? '#DC2626' : '#FF6B00',
                padding: '4px 10px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: '800'
              }}>
                Cupo mensual: {devolucionesUltimos30Dias} / {MAX_DEVOLUCIONES_MENSUALES} usadas
              </span>
            </div>

            <div style={{ backgroundColor: '#F8FAFC', padding: '10px 12px', borderRadius: '8px', fontSize: '12px', color: '#475569', borderLeft: '4px solid #0A0A0A' }}>
              <strong>Política Anti-Abuso PowerFuel:</strong> Máximo {MAX_DEVOLUCIONES_MENSUALES} devoluciones cada 30 días, 1 sola solicitud por folio dentro de los primeros {DIAS_LIMITE_DEVOLUCION} días naturales y envase con sello de seguridad intacto.
            </div>

            <label style={{ fontSize: '13px', fontWeight: '700' }}>Selecciona un Pedido Elegible *</label>
            <select
              value={formDev.folioPedido}
              disabled={limiteMensualAlcanzado}
              onChange={(e) => {
                const sel = pedidos.find((p) => p.folio === e.target.value);
                setFormDev({
                  ...formDev,
                  folioPedido: e.target.value,
                  producto: sel?.productos?.[0]?.nombre || ''
                });
              }}
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
              required
            >
              <option value="">-- Elige un folio de compra válido --</option>
              {pedidos.map((p) => {
                const usado = pedidoYaTieneDevolucion(p.folio);
                const vencido = calcularDiasDesdeCompra(p.fecha) > DIAS_LIMITE_DEVOLUCION;
                return (
                  <option key={p.folio} value={p.folio} disabled={usado || vencido}>
                    {p.folio} (${p.total.toFixed(2)}) {usado ? '— Ya devuelto' : vencido ? '— Plazo vencido' : ''}
                  </option>
                );
              })}
            </select>

            <label style={{ fontSize: '13px', fontWeight: '700' }}>Producto a devolver</label>
            <input
              type="text"
              placeholder="Nombre del suplemento"
              value={formDev.producto}
              disabled={limiteMensualAlcanzado}
              onChange={(e) => setFormDev({ ...formDev, producto: e.target.value })}
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
            />

            <label style={{ fontSize: '13px', fontWeight: '700' }}>Motivo de la devolución *</label>
            <select
              value={formDev.motivo}
              disabled={limiteMensualAlcanzado}
              onChange={(e) => setFormDev({ ...formDev, motivo: e.target.value })}
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
            >
              <option>Producto dañado o sello roto</option>
              <option>Recibí un suplemento o sabor equivocado</option>
              <option>Pedido incompleto</option>
            </select>

            <label style={{ fontSize: '13px', fontWeight: '700' }}>Descripción del problema *</label>
            <textarea
              rows="3"
              placeholder="Describe detalladamente qué ocurrió con tu pedido..."
              value={formDev.comentarios}
              disabled={limiteMensualAlcanzado}
              onChange={(e) => setFormDev({ ...formDev, comentarios: e.target.value })}
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontFamily: 'inherit' }}
              required
            />

            <label style={{ fontSize: '13px', fontWeight: '700' }}>Correo electrónico para guía de retorno *</label>
            <input
              type="email"
              value={formDev.correoContacto}
              disabled={limiteMensualAlcanzado}
              onChange={(e) => setFormDev({ ...formDev, correoContacto: e.target.value })}
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
              required
            />

            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px', color: '#334155', cursor: 'pointer', marginTop: '4px' }}>
              <input
                type="checkbox"
                checked={formDev.aceptaPolitica}
                disabled={limiteMensualAlcanzado}
                onChange={(e) => setFormDev({ ...formDev, aceptaPolitica: e.target.checked })}
                style={{ marginTop: '2px' }}
              />
              Confirmo bajo protesta que el suplemento no ha sido abierto ni consumido y que adjuntaré evidencia fotográfica del sello/empaque al recibir la guía.
            </label>

            <button
              type="submit"
              disabled={limiteMensualAlcanzado}
              style={{
                backgroundColor: limiteMensualAlcanzado ? '#94A3B8' : '#FF6B00',
                color: '#FFFFFF',
                border: 'none',
                padding: '13px',
                borderRadius: '8px',
                fontWeight: '900',
                fontSize: '15px',
                cursor: limiteMensualAlcanzado ? 'not-allowed' : 'pointer',
                marginTop: '6px'
              }}
            >
              {limiteMensualAlcanzado
                ? 'Límite mensual de devoluciones alcanzado'
                : 'Enviar Solicitud de Devolución'}
            </button>
          </form>

          <div>
            <h3 style={{ marginTop: 0 }}>Historial de Devoluciones</h3>
            {devoluciones.length === 0 ? (
              <p style={{ color: '#64748B', backgroundColor: '#FFFFFF', padding: '20px', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                No tienes solicitudes de devolución registradas.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {devoluciones.map((dev) => (
                  <div key={dev.id} style={{ backgroundColor: '#FFFFFF', padding: '16px', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <strong>{dev.id} · Pedido {dev.folioPedido}</strong>
                      <span style={{ fontSize: '12px', backgroundColor: '#FEF3C7', color: '#B45309', padding: '3px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
                        {dev.estado}
                      </span>
                    </div>
                    <div style={{ fontSize: '13px', color: '#334155' }}><strong>Motivo:</strong> {dev.motivo}</div>
                    <div style={{ fontSize: '13px', color: '#64748B', marginTop: '4px' }}>{dev.comentarios}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PESTAÑA 3: MIS DIRECCIONES (CON ALTA + RESTAURAR PRINCIPAL) */}
      {tabActiva === 'direcciones' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          <form onSubmit={guardarDireccion} style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: '14px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '19px' }}>Agregar Nueva Dirección</h3>

            <label style={{ fontSize: '12px', fontWeight: '700' }}>Alias (opcional)</label>
            <input
              type="text"
              placeholder="Ej. Casa, Gimnasio, Trabajo"
              value={nuevaDir.alias}
              onChange={(e) => setNuevaDir({ ...nuevaDir, alias: e.target.value })}
              style={{ padding: '9px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
            />

            <label style={{ fontSize: '12px', fontWeight: '700' }}>Calle y número *</label>
            <input
              type="text"
              placeholder="Ej. Av. Colón #450"
              value={nuevaDir.calle}
              onChange={(e) => setNuevaDir({ ...nuevaDir, calle: e.target.value })}
              style={{ padding: '9px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
              required
            />

            <label style={{ fontSize: '12px', fontWeight: '700' }}>Colonia *</label>
            <input
              type="text"
              placeholder="Ej. Centro"
              value={nuevaDir.colonia}
              onChange={(e) => setNuevaDir({ ...nuevaDir, colonia: e.target.value })}
              style={{ padding: '9px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
              required
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '700' }}>Ciudad / Estado *</label>
                <input
                  type="text"
                  value={nuevaDir.ciudad}
                  onChange={(e) => setNuevaDir({ ...nuevaDir, ciudad: e.target.value })}
                  style={{ width: '100%', padding: '9px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '700' }}>Código Postal (solo números) *</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  placeholder="94300"
                  value={nuevaDir.cp}
                  onChange={(e) => setNuevaDir({ ...nuevaDir, cp: e.target.value.replace(/\D/g, '') })}
                  style={{ width: '100%', padding: '9px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}
                  required
                />
              </div>
            </div>

            <label style={{ fontSize: '12px', fontWeight: '700' }}>Teléfono de contacto (10 dígitos) *</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={10}
              placeholder="2722106298"
              value={nuevaDir.telefono}
              onChange={(e) => setNuevaDir({ ...nuevaDir, telefono: e.target.value.replace(/\D/g, '') })}
              style={{ padding: '9px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
              required
            />

            <button
              type="submit"
              style={{ backgroundColor: '#FF6B00', color: '#FFFFFF', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: '800', cursor: 'pointer', marginTop: '6px' }}
            >
              Guardar Dirección
            </button>
          </form>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
              <h3 style={{ margin: 0 }}>Direcciones Guardadas</h3>
              <button
                type="button"
                onClick={restaurarDireccionPrincipal}
                style={{ backgroundColor: '#0A0A0A', color: '#FFFFFF', border: 'none', padding: '7px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}
              >
                + Restaurar Principal (Orizaba)
              </button>
            </div>

            {direcciones.length === 0 ? (
              <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: '12px', border: '1px solid #E2E8F0', color: '#64748B' }}>
                No hay direcciones en la lista. Agrega una a la izquierda o haz clic en <strong>+ Restaurar Principal (Orizaba)</strong>.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {direcciones.map((dir) => (
                  <div key={dir.id} style={{ backgroundColor: '#FFFFFF', padding: '18px', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <strong style={{ color: '#FF6B00', fontSize: '16px' }}>📍 {dir.alias}</strong>
                      <button
                        onClick={() => eliminarDireccion(dir.id)}
                        style={{ background: 'none', border: 'none', color: '#DC2626', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}
                      >
                        Eliminar
                      </button>
                    </div>
                    <p style={{ margin: '0 0 4px 0', fontSize: '14px' }}>{dir.calle}, Col. {dir.colonia}</p>
                    <p style={{ margin: '0 0 4px 0', fontSize: '13px', color: '#64748B' }}>{dir.ciudad} · C.P. {dir.cp}</p>
                    <p style={{ margin: 0, fontSize: '13px', color: '#64748B' }}>Tel: {dir.telefono}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Perfil;