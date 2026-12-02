import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

const INFO_SUPLEMENTOS = {
  // 1. Proteína de suero Gold (PF001)
  whey: {
    titulo: 'Proteína 100% Whey Gold Standard',
    queHace: 'Aporta 24 g de proteína de suero de rápida absorción (aislada, concentrada e hidrolizada) con aminoácidos esenciales para reparar fibras musculares y acelerar el crecimiento de masa magra tras entrenar.',
    beneficios: [
      'Favorece el desarrollo y recuperación muscular',
      'Alta biodisponibilidad y fácil digestión',
      'Ayuda a controlar el apetito y mantener músculo'
    ],
    comoTomar: 'Mezclar 1 scoop (30 g) en 240 ml de agua fría o leche dentro de los 30 minutos posteriores al entrenamiento.'
  },
  // 2. Creatina Monohidratada (PF002)
  creatina: {
    titulo: 'Creatina Monohidratada Micronizada',
    queHace: 'Incrementa las reservas de fosfocreatina en el músculo para producir energía rápida (ATP) durante levantamientos pesados y esfuerzos explosivos de alta intensidad.',
    beneficios: [
      'Aumenta la fuerza máxima y la potencia',
      'Mejora el rendimiento en series repetidas',
      'Partículas micronizadas que se disuelven sin grumos'
    ],
    comoTomar: 'Tomar 5 g diarios (1 scoop) disueltos en agua o tu batido, todos los días de forma constante.'
  },
  // 3. Pre-Entreno Xplode (PF003)
  xplode: {
    titulo: 'Pre-Entreno N.O.-Xplode',
    queHace: 'Fórmula pre-entrenamiento con cafeína, beta-alanina, citrulina y creatina diseñada para disparar la energía, el enfoque mental y el bombeo sanguíneo desde la primera serie.',
    beneficios: [
      'Energía explosiva y concentración intensa',
      'Retrasa la fatiga muscular durante rutinas exigentes',
      'Favorece la vasodilatación y resistencia'
    ],
    comoTomar: 'Mezclar 1 scoop en 150-180 ml de agua fría y tomar 20 a 30 minutos antes de entrenar (revolver, no agitar).'
  },
  // 4. BCAA 2:1:1 (PF004)
  bcaa: {
    titulo: 'BCAA + Glutamina Xpress (2:1:1)',
    queHace: 'Combina 5 g de aminoácidos ramificados (Leucina, Isoleucina y Valina) con 5 g de L-Glutamina y taurina para proteger la masa muscular y acelerar la recuperación.',
    beneficios: [
      'Previene el catabolismo (pérdida de músculo)',
      'Reduce el cansancio físico y mental',
      'Fórmula sin azúcar de rápida hidratación'
    ],
    comoTomar: 'Mezclar 12 g en 500-600 ml de agua fría y beber antes, durante o después del entrenamiento.'
  },
  // 5. Infusiones ISOPURE 1.98 libras (PF005)
  isopure: {
    titulo: 'ISOPURE Infusions 1.98 lbs',
    queHace: 'Proteína 100% aislada de suero en formato ligero y refrescante tipo agua frutal, libre de grasas, azúcares y lactosa para hidratar y nutrir el músculo sin pesadez estomacal.',
    beneficios: [
      '20 g de proteína aislada ultra limpia por porción',
      'Textura ligera y refrescante sin sensación cremosa',
      'Cero azúcar y apta para intolerantes a la lactosa'
    ],
    comoTomar: 'Agitar 1 scoop en 300-350 ml de agua fría durante 15 segundos, dejar reposar un minuto y beber.'
  },
  // 6. Suero de leche Gold Standard 100%, 5 libras (PF006)
  gold5lb: {
    titulo: 'Gold Standard 100% Whey 5 Libras',
    queHace: 'Presentación de rendimiento extendido con 24 g de proteína aislada e hidrolizada por toma para sostener la síntesis proteica y el crecimiento muscular a largo plazo.',
    beneficios: [
      'Más de 70 porciones de proteína de alta pureza',
      '5.5 g de BCAAs naturales por servicio',
      'Excelente solubilidad y bajo contenido de grasa'
    ],
    comoTomar: 'Mezclar 1 scoop en 240 ml de agua fría después de entrenar o como complemento proteico entre comidas.'
  },
  // 7. ISO 100 Dymatize 3 libras (PF007)
  iso100: {
    titulo: 'ISO 100 Dymatize 3 lbs',
    queHace: 'Proteína de suero aislada e hidrolizada enzimáticamente para una digestión y absorción ultra rápida, ideal para detener el desgaste muscular justo al terminar de entrenar.',
    beneficios: [
      '25 g de proteína hidrolizada de absorción inmediata',
      '5.5 g de BCAAs y 2.7 g de Leucina para síntesis proteica',
      'Menos de 1 g de azúcar y grasa por toma'
    ],
    comoTomar: 'Mezclar 1 scoop en 180-240 ml de agua fría inmediatamente después de entrenar o al despertar.'
  },
  // 8. Proteína de res Carnivor 4 libras (PF008)
  carnivor: {
    titulo: 'Carnivor Beef Protein Isolate 4 lbs',
    queHace: 'Proteína aislada de carne de res con mayor concentración de aminoácidos que el suero tradicional, enriquecida con creatina natural y libre de lactosa, grasa y colesterol.',
    beneficios: [
      '23 g de proteína aislada de carne de alta pureza',
      '100% libre de lactosa y derivados lácteos',
      'Aporta creatina y aminoácidos anabólicos naturales'
    ],
    comoTomar: 'Mezclar 1 scoop en 240-300 ml de agua fría y consumir después del entrenamiento o entre comidas.'
  },
  // 9. Syntha-6 Edge 4 libras (PF009)
  syntha6: {
    titulo: 'Syntha-6 Edge 4 lbs',
    queHace: 'Matriz proteica multifase que combina proteínas de absorción rápida, media y lenta para mantener un flujo continuo de aminoácidos en el músculo durante varias horas.',
    beneficios: [
      'Liberación sostenida ideal para entre comidas o antes de dormir',
      'Textura cremosa tipo malteada con 24 g de proteína',
      'Apoya la recuperación muscular prolongada'
    ],
    comoTomar: 'Mezclar 1 scoop en 180-240 ml de agua o leche fría a cualquier hora del día para cubrir tus requerimientos.'
  },
  // 10. Creatina Birdman Falcon 450g (PF010)
  birdman: {
    titulo: 'Creatina Birdman Falcon 450g',
    queHace: 'Creatina monohidratada 100% pura de grado farmacéutico, sin saborizantes ni rellenos, diseñada para maximizar la fuerza explosiva y el volumen celular en cada entrenamiento.',
    beneficios: [
      '90 porciones de 5 g de creatina monohidratada pura',
      'Mejora la recuperación entre series de alta carga',
      'Apta para dietas veganas y sin gluten'
    ],
    comoTomar: 'Disolver 1 scoop (5 g) en 250 ml de agua, jugo o tu proteína diaria todos los días a la misma hora.'
  },
  // 11. Creatina Platino MuscleTech 400g (PF011)
  platinum: {
    titulo: 'Creatina Platinum MuscleTech 400g',
    queHace: 'Creatina micronizada de alta pureza probada por HPLC que satura directamente las fibras musculares para incrementar la fuerza, resistencia y ganancias de masa magra.',
    beneficios: [
      'Aumenta la producción de energía muscular (ATP)',
      'Promueve la hidratación intracelular y plenitud muscular',
      'Sin sabor para combinarla fácilmente con cualquier bebida'
    ],
    comoTomar: 'Tomar 1 porción (5 g) diaria mezclada en agua o bebida deportiva, incluso en días de descanso.'
  },
  // 12. Glutamina Micronizada 300g (PF012)
  glutamina: {
    titulo: 'L-Glutamina Micronizada 300g',
    queHace: 'Aminoácido más abundante en el tejido muscular que acelera la reparación post-entrenamiento, reduce el dolor muscular tardío y fortalece el sistema inmunológico y digestivo.',
    beneficios: [
      'Acelera la recuperación después de sesiones intensas',
      'Refuerza las defensas y la salud intestinal',
      'Evita la degradación muscular en etapas de definición'
    ],
    comoTomar: 'Mezclar 1 scoop (5 g) en 250 ml de agua fría después de entrenar y/o antes de acostarte.'
  },
  // 13. Xtend Original BCAA 30 porciones (PF013)
  xtend: {
    titulo: 'Xtend Original BCAA 30 porciones',
    queHace: 'Fórmula intra-entrenamiento con 7 g de BCAAs en proporción clínica 2:1:1 más citrulina y electrolitos esenciales para mantener el rendimiento y la hidratación durante toda la rutina.',
    beneficios: [
      '7 g de aminoácidos ramificados sin azúcar ni calorías',
      'Repone electrolitos perdidos por el sudor',
      'Reduce la fatiga y acelera la reparación muscular'
    ],
    comoTomar: 'Mezclar 1 scoop en 350-450 ml de agua fría y beber durante el entrenamiento (intra-entreno).'
  },
  // 14. Amino Energy Optimum 30 porciones (PF014)
  aminoenergy: {
    titulo: 'Amino Energy Optimum Nutrition 30 serv',
    queHace: 'Combina 5 g de aminoácidos esenciales en forma libre con 100 mg de cafeína natural de té verde y café verde para brindar energía limpia, enfoque mental y recuperación muscular.',
    beneficios: [
      'Energía graduable sin nerviosismo ni bajón posterior',
      'Apoya la síntesis de proteína y recuperación',
      'Solo 5 calorías y cero azúcar por porción'
    ],
    comoTomar: 'Mezclar 2 scoops en 300 ml de agua fría por la mañana para activarte o 20 minutos antes de entrenar.'
  },
  // 15. C4 Original Pre-Entrenamiento 30 porciones (PF015)
  c4: {
    titulo: 'C4 Original Pre-Workout 30 porciones',
    queHace: 'Pre-entreno clásico con CarnoSyn Beta-Alanina, nitrato de creatina y 150 mg de cafeína que enciende la energía explosiva, la resistencia muscular y la concentración.',
    beneficios: [
      'Impulso inmediato de energía y resistencia en el gimnasio',
      'Ayuda a sacar repeticiones extra antes del fallo muscular',
      'Fácil disolución y sabores intensos'
    ],
    comoTomar: 'Mezclar 1 scoop raso en 180-240 ml de agua fría y tomar 20 a 30 minutos antes de entrenar.'
  },
  // 16. Psychotic Insane Labz 35 servicios (PF016)
  psychotic: {
    titulo: 'Psychotic Insane Labz 35 servicios',
    queHace: 'Pre-entrenamiento de potencia extrema formulado con estimulantes de larga duración, beta-alanina y AMPiberry para atletas avanzados que buscan máxima intensidad y enfoque túnel.',
    beneficios: [
      'Energía de alta intensidad que dura hasta 3 horas',
      'Enfoque mental extremo y agresividad deportiva',
      'Ideal para entrenamientos pesados de fuerza o piernas'
    ],
    comoTomar: 'Comenzar con medio scoop en 240 ml de agua fría 30 minutos antes de entrenar para evaluar tolerancia (no exceder 1 scoop en 24 h).'
  },
  // 17. Total War Redcon1 30 servicios (PF017)
  totalwar: {
    titulo: 'Total War Redcon1 30 servicios',
    queHace: 'Fórmula pre-entreno todo en uno con 6 g de L-Citrulina malato, 3.2 g de Beta-Alanina y doble fuente de cafeína para lograr bombeos musculares intensos y resistencia sostenida.',
    beneficios: [
      'Dosis clínicas completas para máximo bombeo sanguíneo',
      'Combina cafeína rápida y de liberación prolongada',
      'Mejora la resistencia cardiovascular y muscular'
    ],
    comoTomar: 'Mezclar 1 scoop en 200-250 ml de agua fría 30 minutos antes de iniciar tu rutina.'
  },
  // 18. Opti-Men Multivitamínico 90 comprimidos (PF018)
  optimen: {
    titulo: 'Opti-Men Multivitamínico 90 tabletas',
    queHace: 'Complejo multivitamínico y mineral de alto rendimiento con más de 75 ingredientes activos (vitaminas B, zinc, aminoácidos y antioxidantes) diseñado para cubrir el desgaste físico diario.',
    beneficios: [
      'Optimiza el metabolismo energético y la vitalidad diaria',
      'Fortalece el sistema inmunológico y salud hormonal',
      'Compensa micronutrientes perdidos por entrenamiento intenso'
    ],
    comoTomar: 'Tomar 1 tableta con cada comida principal (hasta 3 tabletas al día) acompañada de abundante agua.'
  },
  // 19. Aceite de pescado Omega 3, 100 cápsulas blandas (PF019)
  omega3: {
    titulo: 'Omega 3 Fish Oil 100 cápsulas blandas',
    queHace: 'Aporta ácidos grasos esenciales EPA y DHA purificados de aceite de pescado para reducir la inflamación articular post-entreno y proteger la salud cardiovascular y cerebral.',
    beneficios: [
      'Desinflama articulaciones y mejora la movilidad',
      'Apoya la salud del corazón, circulación y memoria',
      'Cápsulas recubiertas que evitan el sabor residual a pescado'
    ],
    comoTomar: 'Tomar 1 cápsula blanda de 1 a 2 veces al día junto con tus alimentos principales.'
  },
  // 20. ZMA Recuperación Nocturna 90 cápsulas (PF020)
  zma: {
    titulo: 'ZMA Recuperación Nocturna 90 cápsulas',
    queHace: 'Fórmula sinérgica de Zinc, Magnesio aspartato y Vitamina B6 que mejora la calidad del sueño profundo, favorece la recuperación muscular nocturna y mantiene niveles hormonales óptimos.',
    beneficios: [
      'Promueve un descanso profundo y reparador',
      'Apoya la producción natural de testosterona y fuerza',
      'Previene calambres musculares nocturnos'
    ],
    comoTomar: 'Tomar 2 a 3 cápsulas con el estómago vacío de 30 a 60 minutos antes de dormir (evitar tomar junto con lácteos o calcio).'
  }
};

const obtenerFichaProducto = (prod) => {
  const nombre = (prod.nombre || '').toLowerCase();
  const codigo = (prod.codigo_barras || '').toUpperCase();

  if (codigo === 'PF006' || nombre.includes('gold standard')) return INFO_SUPLEMENTOS.gold5lb;
  if (codigo === 'PF007' || nombre.includes('iso 100') || nombre.includes('dymatize 3')) return INFO_SUPLEMENTOS.iso100;
  if (codigo === 'PF008' || nombre.includes('carnivor') || nombre.includes('res')) return INFO_SUPLEMENTOS.carnivor;
  if (codigo === 'PF009' || nombre.includes('syntha')) return INFO_SUPLEMENTOS.syntha6;
  if (nombre.includes('isopure')) return INFO_SUPLEMENTOS.isopure;
  if (nombre.includes('whey') || nombre.includes('prote')) return INFO_SUPLEMENTOS.whey;

  if (codigo === 'PF010' || nombre.includes('birdman') || nombre.includes('falcon')) return INFO_SUPLEMENTOS.birdman;
  if (codigo === 'PF011' || nombre.includes('platinum') || nombre.includes('platino') || nombre.includes('muscletech')) return INFO_SUPLEMENTOS.platinum;
  if (nombre.includes('creatina')) return INFO_SUPLEMENTOS.creatina;

  if (codigo === 'PF012' || nombre.includes('glutam')) return INFO_SUPLEMENTOS.glutamina;
  if (codigo === 'PF013' || nombre.includes('xtend')) return INFO_SUPLEMENTOS.xtend;
  if (codigo === 'PF014' || nombre.includes('amino energy')) return INFO_SUPLEMENTOS.aminoenergy;
  if (nombre.includes('bcaa')) return INFO_SUPLEMENTOS.bcaa;

  if (codigo === 'PF015' || nombre.includes('c4')) return INFO_SUPLEMENTOS.c4;
  if (codigo === 'PF016' || nombre.includes('psychotic') || nombre.includes('psicótico')) return INFO_SUPLEMENTOS.psychotic;
  if (codigo === 'PF017' || nombre.includes('total war')) return INFO_SUPLEMENTOS.totalwar;
  if (nombre.includes('xplode') || nombre.includes('pre')) return INFO_SUPLEMENTOS.xplode;

  if (codigo === 'PF018' || nombre.includes('opti-men') || nombre.includes('multivitam')) return INFO_SUPLEMENTOS.optimen;
  if (codigo === 'PF019' || nombre.includes('omega')) return INFO_SUPLEMENTOS.omega3;
  if (codigo === 'PF020' || nombre.includes('zma')) return INFO_SUPLEMENTOS.zma;

  return {
    titulo: prod.nombre,
    queHace: prod.descripcion || 'Suplemento deportivo formulado para complementar tu nutrición, mejorar el rendimiento físico y apoyar la recuperación muscular.',
    beneficios: ['Calidad certificada con control de lote', 'Ideal para deportistas y entrenamiento de fuerza'],
    comoTomar: 'Seguir la porción indicada en la etiqueta del envase acompañada de agua.'
  };
};

const detectarCategoria = (prod) => {
  const catId = prod.id_categoria || prod.idCategoria;
  if (catId === 1) return 'Proteínas';
  if (catId === 2) return 'Creatina y Aminoácidos';
  if (catId === 3) return 'Pre-Entrenos';
  if (catId === 4) return 'Vitaminas y Salud';

  const n = (prod.nombre || '').toLowerCase();
  if (n.includes('whey') || n.includes('prote') || n.includes('iso') || n.includes('carnivor') || n.includes('syntha')) return 'Proteínas';
  if (n.includes('creatina') || n.includes('bcaa') || n.includes('glutam') || n.includes('amino') || n.includes('xtend')) return 'Creatina y Aminoácidos';
  if (n.includes('pre') || n.includes('xplode') || n.includes('c4') || n.includes('psychotic') || n.includes('war')) return 'Pre-Entrenos';
  return 'Vitaminas y Salud';
};

const CATEGORIAS = ['Todas', 'Proteínas', 'Creatina y Aminoácidos', 'Pre-Entrenos', 'Vitaminas y Salud'];

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [cantidades, setCantidades] = useState({});
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 4;

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios.get('https://powerfuel-api.onrender.com/api/productos')
      .then((res) => {
        const descontados = JSON.parse(localStorage.getItem('powerfuel_stock_descontado') || '{}');
        const normalizados = (res.data || []).map((p) => {
          const precioReal = Number(p.precio) || Number(p.precio_venta) || Number(p.precioVenta) || 499;
          const stockBase = Number(p.stock) > 0 ? Number(p.stock) : 25;
          const stockReal = Math.max(0, stockBase - (descontados[p.id_producto] || 0));
          return {
            ...p,
            precio: precioReal,
            stock: stockReal,
            categoriaNombre: detectarCategoria(p)
          };
        });
        setProductos(normalizados);
      })
      .catch((err) => console.error('Error al cargar productos:', err));
  }, []);

  const productosFiltrados = productos.filter((prod) => {
    const coincideCategoria = categoriaActiva === 'Todas' || prod.categoriaNombre === categoriaActiva;
    const texto = busqueda.toLowerCase();
    const coincideTexto =
      (prod.nombre || '').toLowerCase().includes(texto) ||
      (prod.descripcion || '').toLowerCase().includes(texto);
    return coincideCategoria && coincideTexto;
  });

  const totalPaginas = Math.max(1, Math.ceil(productosFiltrados.length / productosPorPagina));
  const paginaSegura = Math.min(paginaActual, totalPaginas);
  const indiceUltimo = paginaSegura * productosPorPagina;
  const indicePrimero = indiceUltimo - productosPorPagina;
  const productosPaginados = productosFiltrados.slice(indicePrimero, indiceUltimo);

  const irAPagina = (num) => {
    setPaginaActual(num);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cambiarCantidad = (id_producto, delta, maxStock) => {
    setCantidades((prev) => {
      const actual = prev[id_producto] || 0;
      const nueva = Math.max(0, Math.min(maxStock, actual + delta));
      return { ...prev, [id_producto]: nueva };
    });
  };

  const confirmarAgregar = (prod) => {
    const cantidadElegida = cantidades[prod.id_producto] || 0;
    if (cantidadElegida > 0) {
      addToCart(prod, cantidadElegida);
      setCantidades((prev) => ({ ...prev, [prod.id_producto]: 0 }));
    }
  };

  const fichaActiva = productoSeleccionado ? obtenerFichaProducto(productoSeleccionado) : null;

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 25px', color: '#000000' }}>
      
      <h1 style={{ fontSize: '36px', fontWeight: '900', margin: '0 0 8px 0', textTransform: 'uppercase' }}>
        SUPLEMENTOS Y PROTEÍNAS
      </h1>
      <p style={{ color: '#555555', fontSize: '16px', margin: '0 0 24px 0' }}>
        Haz clic en cualquier producto para ver qué hace, sus beneficios y cómo tomarlo.
      </p>

      {/* Barra de búsqueda y filtro por categorías */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F8FAFC',
        padding: '16px',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        marginBottom: '20px'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {CATEGORIAS.map((cat) => {
            const activa = categoriaActiva === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setCategoriaActiva(cat);
                  setPaginaActual(1);
                }}
                style={{
                  padding: '8px 14px',
                  borderRadius: '20px',
                  border: activa ? '2px solid #FF6B00' : '1px solid #CBD5E1',
                  backgroundColor: activa ? '#FF6B00' : '#FFFFFF',
                  color: activa ? '#FFFFFF' : '#1E293B',
                  fontWeight: '700',
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          placeholder="🔍 Buscar suplemento..."
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value);
            setPaginaActual(1);
          }}
          style={{
            padding: '9px 14px',
            borderRadius: '8px',
            border: '1px solid #CBD5E1',
            fontSize: '14px',
            minWidth: '230px',
            outline: 'none'
          }}
        />
      </div>

      {/* Barra superior de paginación y conteo de resultados */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
        marginBottom: '20px'
      }}>
        <span style={{ fontSize: '14px', color: '#475569', fontWeight: '600' }}>
          Mostrando {productosFiltrados.length === 0 ? 0 : indicePrimero + 1} - {Math.min(indiceUltimo, productosFiltrados.length)} de {productosFiltrados.length} productos (Página {paginaSegura} de {totalPaginas})
        </span>

        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map((num) => (
            <button
              key={num}
              onClick={() => irAPagina(num)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                border: paginaSegura === num ? '2px solid #FF6B00' : '1px solid #CBD5E1',
                backgroundColor: paginaSegura === num ? '#0A0A0A' : '#FFFFFF',
                color: paginaSegura === num ? '#FF6B00' : '#000000',
                fontWeight: '900',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* Cuadrícula de 4 tarjetas por página */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: '25px'
      }}>
        {productosPaginados.map((prod) => {
          const cantidad = cantidades[prod.id_producto] || 0;

          return (
            <div
              key={prod.id_producto}
              style={{
                border: '1px solid #E2E8F0',
                borderRadius: '14px',
                padding: '16px',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div
                  onClick={() => setProductoSeleccionado(prod)}
                  title="Clic para ver descripción y beneficios"
                  style={{
                    backgroundColor: '#F5F5F5',
                    borderRadius: '10px',
                    height: '210px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '12px',
                    marginBottom: '14px',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                >
                  <span style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    backgroundColor: '#FFF0E6',
                    color: '#FF6B00',
                    fontSize: '11px',
                    padding: '3px 8px',
                    borderRadius: '6px',
                    fontWeight: '800'
                  }}>
                    {prod.categoriaNombre}
                  </span>

                  <img
                    src={prod.imagen || 'https://via.placeholder.com/200x200?text=PowerFuel'}
                    alt={prod.nombre}
                    style={{ maxHeight: '185px', maxWidth: '100%', objectFit: 'contain' }}
                  />
                  <span style={{
                    position: 'absolute',
                    bottom: '8px',
                    right: '8px',
                    backgroundColor: 'rgba(10, 10, 10, 0.75)',
                    color: '#FFFFFF',
                    fontSize: '11px',
                    padding: '3px 8px',
                    borderRadius: '6px',
                    fontWeight: 'bold'
                  }}>
                    ℹ️ Ver info
                  </span>
                </div>

                <div style={{ fontSize: '24px', fontWeight: '900', color: '#000000', marginBottom: '4px' }}>
                  $ {prod.precio} MXN
                </div>

                <div style={{ fontSize: '16px', fontWeight: '700', color: '#000000', marginBottom: '2px' }}>
                  {prod.nombre}
                </div>

                <div style={{ fontSize: '14px', color: '#666666', marginBottom: '6px' }}>
                  {prod.marca || 'Nutrición óptima'}
                </div>

                <div style={{ fontSize: '14px', fontWeight: '700', color: prod.stock > 0 ? '#15803D' : '#DC2626', marginBottom: '14px' }}>
                  {prod.stock > 0 ? `En stock (${prod.stock} disp.)` : 'Agotado'}
                </div>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  border: '2px solid #000000',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  height: '42px'
                }}>
                  <button
                    onClick={() => cambiarCantidad(prod.id_producto, -1, prod.stock)}
                    disabled={cantidad === 0}
                    style={{
                      width: '48px',
                      height: '100%',
                      backgroundColor: cantidad === 0 ? '#CCCCCC' : '#000000',
                      color: '#FFFFFF',
                      border: 'none',
                      fontSize: '20px',
                      fontWeight: 'bold',
                      cursor: cantidad === 0 ? 'not-allowed' : 'pointer'
                    }}
                  >
                    -
                  </button>

                  <span style={{ fontWeight: '900', fontSize: '16px', color: '#000000' }}>
                    {cantidad}
                  </span>

                  <button
                    onClick={() => cambiarCantidad(prod.id_producto, 1, prod.stock)}
                    disabled={cantidad >= prod.stock}
                    style={{
                      width: '48px',
                      height: '100%',
                      backgroundColor: cantidad >= prod.stock ? '#999999' : '#FF6B00',
                      color: '#FFFFFF',
                      border: 'none',
                      fontSize: '20px',
                      fontWeight: 'bold',
                      cursor: cantidad >= prod.stock ? 'not-allowed' : 'pointer'
                    }}
                  >
                    +
                  </button>
                </div>

                {cantidad > 0 && (
                  <button
                    onClick={() => confirmarAgregar(prod)}
                    style={{
                      width: '100%',
                      marginTop: '10px',
                      padding: '10px',
                      backgroundColor: '#15803D',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      cursor: 'pointer'
                    }}
                  >
                    Confirmar ({cantidad}) ✓
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Barra inferior de paginación (Anterior | 1 2 3 4 5 | Siguiente) */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
        marginTop: '36px',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => irAPagina(Math.max(1, paginaSegura - 1))}
          disabled={paginaSegura === 1}
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: '1px solid #CBD5E1',
            backgroundColor: paginaSegura === 1 ? '#F1F5F9' : '#FFFFFF',
            color: paginaSegura === 1 ? '#94A3B8' : '#000000',
            fontWeight: '700',
            cursor: paginaSegura === 1 ? 'not-allowed' : 'pointer'
          }}
        >
          ← Anterior
        </button>

        {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map((num) => (
          <button
            key={num}
            onClick={() => irAPagina(num)}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '8px',
              border: paginaSegura === num ? '2px solid #FF6B00' : '1px solid #CBD5E1',
              backgroundColor: paginaSegura === num ? '#FF6B00' : '#FFFFFF',
              color: paginaSegura === num ? '#FFFFFF' : '#000000',
              fontWeight: '900',
              fontSize: '15px',
              cursor: 'pointer'
            }}
          >
            {num}
          </button>
        ))}

        <button
          onClick={() => irAPagina(Math.min(totalPaginas, paginaSegura + 1))}
          disabled={paginaSegura === totalPaginas}
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: '1px solid #CBD5E1',
            backgroundColor: paginaSegura === totalPaginas ? '#F1F5F9' : '#FFFFFF',
            color: paginaSegura === totalPaginas ? '#94A3B8' : '#000000',
            fontWeight: '700',
            cursor: paginaSegura === totalPaginas ? 'not-allowed' : 'pointer'
          }}
        >
          Siguiente →
        </button>
      </div>

      {/* Modal de detalle del producto */}
      {productoSeleccionado && fichaActiva && (
        <div
          onClick={() => setProductoSeleccionado(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              maxWidth: '550px',
              width: '100%',
              padding: '30px',
              boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
              borderTop: '6px solid #FF6B00',
              position: 'relative',
              color: '#111111'
            }}
          >
            <button
              onClick={() => setProductoSeleccionado(null)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: '#F5F5F5',
                border: 'none',
                borderRadius: '50%',
                width: '34px',
                height: '34px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              ✕
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <img
                src={productoSeleccionado.imagen || 'https://via.placeholder.com/150'}
                alt={productoSeleccionado.nombre}
                style={{ width: '110px', height: '110px', objectFit: 'contain', backgroundColor: '#F5F5F5', borderRadius: '10px', padding: '8px' }}
              />
              <div>
                <span style={{ backgroundColor: '#FFF0E6', color: '#FF6B00', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                  {productoSeleccionado.categoriaNombre || 'PowerFuel'}
                </span>
                <h2 style={{ margin: '8px 0 4px 0', fontSize: '22px' }}>{fichaActiva.titulo}</h2>
                <p style={{ margin: 0, fontSize: '20px', fontWeight: '900', color: '#FF6B00' }}>$ {productoSeleccionado.precio} MXN</p>
              </div>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <h4 style={{ margin: '0 0 6px 0', color: '#0A0A0A' }}>⚡ ¿Para qué sirve?</h4>
              <p style={{ margin: 0, color: '#444', lineHeight: '1.6', fontSize: '15px' }}>{fichaActiva.queHace}</p>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <h4 style={{ margin: '0 0 6px 0', color: '#0A0A0A' }}>✅ Beneficios principales:</h4>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#444', lineHeight: '1.6', fontSize: '14px' }}>
                {fichaActiva.beneficios.map((ben, i) => (
                  <li key={i}>{ben}</li>
                ))}
              </ul>
            </div>

            <div style={{ backgroundColor: '#F8FAFC', padding: '12px 15px', borderRadius: '8px', borderLeft: '4px solid #0A0A0A' }}>
              <strong style={{ fontSize: '14px', display: 'block', marginBottom: '4px' }}>🥤 Modo de uso recomendado:</strong>
              <span style={{ fontSize: '14px', color: '#333' }}>{fichaActiva.comoTomar}</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Productos;