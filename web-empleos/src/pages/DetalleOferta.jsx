import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MensajeAlerta from '../components/MensajeAlerta';

function DetalleOferta() {
  const { id } = useParams();
  const [oferta, setOferta] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const obtenerDetalle = async () => {
      setCargando(true);
      setError('');

      try {
        const respuesta = await fetch('http://localhost:3000/ofertas/' + id);
        if (!respuesta.ok) {
          throw new Error('No se encontró la oferta solicitada');
        }

        const datos = await respuesta.json();
        setOferta(datos);
      } catch (err) {
        setError('Error al cargar los datos de la oferta.');
      } finally {
        setCargando(false);
      }
    };

    obtenerDetalle();
  }, [id]);

  if (cargando) {
    return <MensajeAlerta tipo="info" mensaje="Cargando..." />;
  }

  if (error || !oferta) {
    let mensajeError = 'Oferta no encontrada.';
    if (error !== '') {
      mensajeError = error;
    }

    return (
      <section>
        <MensajeAlerta tipo="danger" mensaje={mensajeError} />
        <Link to="/ofertas" className="btn btn-outline-primary">
          Volver a ofertas
        </Link>
      </section>
    );
  }

  const hoy = new Date().toISOString().split('T')[0];
  const estaVencida = oferta.fecha_limite < hoy;
  const sinCupos = oferta.vacantes <= 0;
  const convocatoriaCerrada = estaVencida || sinCupos;

  let rutaImagen = '/img/empleo.svg';
  let fondoTipo = '#FEF3C7';
  let colorTipo = '#92400E';

  if (oferta.tipo_oferta === 'Pasantía') {
    rutaImagen = '/img/pasantia.svg';
    fondoTipo = '#DBEAFE';
    colorTipo = '#1E40AF';
  }

  let textoVacantes = 'Sin vacantes disponibles';
  let fondoVacantes = '#FEE2E2';
  let colorVacantes = '#991B1B';

  if (oferta.vacantes === 1) {
    textoVacantes = 'Queda 1 vacante';
    fondoVacantes = '#DCFCE7';
    colorVacantes = '#166534';
  } else if (oferta.vacantes > 1) {
    textoVacantes = 'Quedan ' + oferta.vacantes + ' vacantes';
    fondoVacantes = '#DCFCE7';
    colorVacantes = '#166534';
  }

  let mensajeCierre = 'Convocatoria cerrada: La fecha límite de postulación ha finalizado.';
  if (sinCupos) {
    mensajeCierre = 'Convocatoria cerrada: Esta oferta ya cubrió todas sus vacantes disponibles.';
  }

  const textoAlt =
    'Ilustración representativa de oferta de ' +
    oferta.tipo_oferta +
    ' para el cargo de ' +
    oferta.cargo;

  return (
    <section aria-labelledby="titulo-detalle">
      <div className="mb-3">
        <Link to="/ofertas" className="fw-semibold text-decoration-none" style={{ color: '#0B5ED7' }}>
          ← Volver a ofertas
        </Link>
      </div>

      <article className="card shadow-sm border-secondary-subtle rounded-3 p-4 p-md-5">
        <img
          src={rutaImagen}
          alt={textoAlt}
          className="img-fluid rounded-3 mb-4 w-100"
          style={{ maxHeight: '160px', objectFit: 'cover' }}
        />

        <div className="d-flex flex-wrap gap-2 mb-3">
          <span
            className="badge px-3 py-2"
            style={{ backgroundColor: fondoTipo, color: colorTipo }}
          >
            {oferta.tipo_oferta.toUpperCase()}
          </span>

          <span
            className="badge px-3 py-2"
            style={{ backgroundColor: fondoVacantes, color: colorVacantes }}
          >
            {textoVacantes}
          </span>
        </div>

        <h1 id="titulo-detalle" className="fw-bold mb-1" style={{ color: '#1E293B' }}>
          {oferta.cargo}
        </h1>
        <p className="fs-5 fw-semibold mb-4" style={{ color: '#0B5ED7' }}>
          {oferta.empresa}
        </p>

        <div
          className="row g-3 p-3 rounded-3 border mb-4"
          style={{ backgroundColor: '#F8FAFC' }}
        >
          <div className="col-12 col-sm-6 col-lg-3">
            <span className="d-block small text-muted">Área / Carrera</span>
            <strong>{oferta.area_carrera}</strong>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <span className="d-block small text-muted">Modalidad</span>
            <strong>{oferta.modalidad}</strong>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <span className="d-block small text-muted">Jornada laboral</span>
            <strong>{oferta.jornada}</strong>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <span className="d-block small text-muted">Fecha límite</span>
            <strong>{oferta.fecha_limite}</strong>
          </div>
        </div>

        <h2 className="h5 fw-bold mb-3" style={{ color: '#1E293B' }}>
          Competencias técnicas requeridas
        </h2>
        <div className="d-flex flex-wrap gap-2 mb-4">
          {oferta.competencias_requeridas.map((comp, index) => (
            <span
              key={index}
              className="badge rounded-pill px-3 py-2 fw-semibold"
              style={{
                backgroundColor: '#EFF6FF',
                color: '#1E40AF',
                border: '1px solid #BFDBFE'
              }}
            >
              {comp}
            </span>
          ))}
        </div>

        <h2 className="h5 fw-bold mb-2" style={{ color: '#1E293B' }}>
          Descripción del puesto
        </h2>
        <p className="mb-4" style={{ color: '#475569', lineHeight: '1.6' }}>
          {oferta.descripcion}
        </p>

        <hr className="my-4" />

        {convocatoriaCerrada && <MensajeAlerta tipo="warning" mensaje={mensajeCierre} />}

        {!convocatoriaCerrada && (
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <p className="mb-0" style={{ color: '#475569' }}>
              ¿Cumples con estas competencias? Completa tu ficha profesional para postular
            </p>
            <Link
              to={'/postular/' + oferta.id}
              className="btn btn-lg fw-semibold text-white px-4"
              style={{ backgroundColor: '#0B5ED7' }}
            >
              Postular a esta oferta
            </Link>
          </div>
        )}
      </article>
    </section>
  );
}

export default DetalleOferta;