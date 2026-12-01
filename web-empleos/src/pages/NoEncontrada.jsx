import { Link } from 'react-router-dom';

function NoEncontrada() {
  return (
    <section className="text-center py-5" aria-labelledby="titulo-404">
      <h1 id="titulo-404" className="display-5 fw-bold mb-3" style={{ color: '#1E293B' }}>
        404 · Página no encontrada
      </h1>
      <p className="lead mb-4" style={{ color: '#475569' }}>
        La dirección que ingresaste no existe o fue movida dentro de Talento Imbabura.
      </p>
      <Link
        to="/"
        className="btn fw-semibold text-white px-4 py-2"
        style={{ backgroundColor: '#0B5ED7' }}
      >
        Volver al inicio
      </Link>
    </section>
  );
}

export default NoEncontrada;