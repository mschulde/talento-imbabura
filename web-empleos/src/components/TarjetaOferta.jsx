import { Link } from 'react-router-dom';

function TarjetaOferta({ oferta }) {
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

  const textoAlt =
    'Ilustración representativa de oferta de ' +
    oferta.tipo_oferta +
    ' para el cargo de ' +
    oferta.cargo;

  return (
    <article className="card h-100 shadow-sm border-secondary-subtle rounded-3 overflow-hidden">
      <img
        src={rutaImagen}
        alt={textoAlt}
        className="card-img-top"
        style={{ height: '120px', objectFit: 'cover' }}
      />

      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex flex-wrap gap-2 mb-3">
          <span
            className="badge px-2 py-1"
            style={{ backgroundColor: fondoTipo, color: colorTipo }}
          >
            {oferta.tipo_oferta.toUpperCase()}
          </span>

          <span
            className="badge px-2 py-1"
            style={{ backgroundColor: fondoVacantes, color: colorVacantes }}
          >
            {textoVacantes}
          </span>
        </div>

        <h2 className="h5 fw-bold mb-1" style={{ color: '#1E293B' }}>
          {oferta.cargo}
        </h2>

        <p className="fw-semibold mb-3" style={{ color: '#0B5ED7' }}>
          {oferta.empresa}
        </p>

        <ul className="list-unstyled small mb-4" style={{ color: '#475569' }}>
          <li className="mb-1">
            <strong>Área:</strong> {oferta.area_carrera}
          </li>
          <li className="mb-1">
            <strong>Modalidad:</strong> {oferta.modalidad} · {oferta.jornada}
          </li>
          <li>
            <strong>Fecha límite:</strong> {oferta.fecha_limite}
          </li>
        </ul>

        <div className="mt-auto pt-3 border-top">
          <Link
            to={'/oferta/' + oferta.id}
            className="btn w-100 fw-semibold text-white"
            style={{ backgroundColor: '#0B5ED7' }}
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}

export default TarjetaOferta;