import React from 'react';
import { Link } from 'react-router-dom';

const Terminos = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '35px', backgroundColor: '#FFFFFF', color: '#111111', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', lineHeight: '1.7' }}>
      
      {/* Encabezado Legal */}
      <div style={{ borderBottom: '3px solid #FF6B00', paddingBottom: '15px', marginBottom: '25px' }}>
        <h1 style={{ color: '#FF6B00', fontSize: '32px', margin: 0 }}>Términos, Condiciones y Aviso de Privacidad</h1>
        <p style={{ color: '#555', fontSize: '14px', marginTop: '5px' }}>
          Última actualización: Noviembre 2026 | Cumplimiento Normativo Mexicano (PowerFuel México)
        </p>
      </div>

      {/* Sección 1: Uso de la Plataforma */}
      <section style={{ marginBottom: '25px' }}>
        <h2 style={{ fontSize: '20px', color: '#000', borderLeft: '4px solid #FF6B00', paddingLeft: '10px' }}>
          1. Aceptación y Uso de la Plataforma
        </h2>
        <p>
          Bienvenido a <strong>PowerFuel</strong>. Al navegar, registrarte o adquirir suplementos deportivos en este portal, aceptas los presentes Términos y Condiciones. El uso de la plataforma está destinado a mayores de 18 años o menores bajo supervisión de un adulto o profesional de la salud.
        </p>
      </section>

      {/* Sección 2: Suplementos y NOM-051 */}
      <section style={{ marginBottom: '25px' }}>
        <h2 style={{ fontSize: '20px', color: '#000', borderLeft: '4px solid #FF6B00', paddingLeft: '10px' }}>
          2. Información de Suplementos y Salud (NOM-051-SCFI/SSA1-2010)
        </h2>
        <p>
          En estricto apego a la norma <strong>NOM-051-SCFI/SSA1-2010</strong> sobre etiquetado de alimentos y suplementos:
        </p>
        <ul style={{ paddingLeft: '20px' }}>
          <li>Los suplementos comercializados en PowerFuel (proteínas, creatinas, aminoácidos y pre-entrenos) <strong>no son medicamentos</strong> y no están destinados a diagnosticar, tratar, curar o prevenir ninguna enfermedad.</li>
          <li>El consumo de estos productos es responsabilidad de quien los recomienda y de quien los usa. Consulta a tu médico o nutriólogo antes de iniciar cualquier régimen de suplementación.</li>
          <li>Todos nuestros productos cuentan con control de <strong>lote y fecha de caducidad</strong> verificados antes de su envío.</li>
        </ul>
      </section>

      {/* Sección 3: Precios, Pagos y Facturación */}
      <section style={{ marginBottom: '25px' }}>
        <h2 style={{ fontSize: '20px', color: '#000', borderLeft: '4px solid #FF6B00', paddingLeft: '10px' }}>
          3. Transparencia de Precios, Envíos y Facturación (Código de Comercio y SAT)
        </h2>
        <p>
          De conformidad con el <strong>Código de Comercio</strong> vigente y las disposiciones fiscales del <strong>SAT</strong>:
        </p>
        <ul style={{ paddingLeft: '20px' }}>
          <li><strong>Sin cobros ocultos:</strong> Todos los precios mostrados en el catálogo y en el carrito de compras están expresados en Pesos Mexicanos (MXN) e incluyen el desglose total antes de confirmar la orden.</li>
          <li><strong>Facturación electrónica:</strong> El cliente podrá solicitar su comprobante fiscal (CFDI) proporcionando su RFC, Razón Social y Régimen Fiscal al momento de concretar su compra.</li>
          <li><strong>Rastreo de envíos:</strong> Una vez acreditado el pago, se generará una orden de envío con paquetería y número de guía rastreable.</li>
        </ul>
      </section>

      {/* Sección 4: Privacidad y Derechos ARCO */}
      <section style={{ marginBottom: '25px', backgroundColor: '#FFF8F3', padding: '20px', borderRadius: '8px', border: '1px solid #FFD8BC' }}>
        <h2 style={{ fontSize: '20px', color: '#FF6B00', marginTop: 0 }}>
          4. Protección de Datos Personales y Derechos ARCO (LFPDPPP)
        </h2>
        <p>
          En cumplimiento con la <strong>Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)</strong>, PowerFuel resguarda tus datos (nombre, correo electrónico, teléfono y contraseñas cifradas) únicamente para procesar pedidos, gestionar programas de lealtad y brindar soporte técnico.
        </p>
        <p style={{ marginBottom: 0 }}>
          <strong>Ejercicio de Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición):</strong> Como usuario registrado, tienes el derecho absoluto de cancelar y eliminar permanentemente tu cuenta y registros personales de nuestra base de datos en cualquier momento desde la sección <Link to="/perfil" style={{ color: '#FF6B00', fontWeight: 'bold' }}>Mi Perfil</Link>.
        </p>
      </section>

      {/* Sección 5: Propiedad Intelectual y Soporte */}
      <section>
        <h2 style={{ fontSize: '20px', color: '#000', borderLeft: '4px solid #FF6B00', paddingLeft: '10px' }}>
          5. Propiedad Intelectual y Atención a Clientes
        </h2>
        <p style={{ marginBottom: 0 }}>
          Las marcas, logotipos, fotografías y contenido digital de <strong>PowerFuel</strong> están protegidos por la legislación aplicable. Para aclaraciones sobre pedidos, devoluciones por producto dañado o soporte técnico, comunícate a través de nuestro sistema de atención al cliente.
        </p>
      </section>

    </div>
  );
};

export default Terminos;
