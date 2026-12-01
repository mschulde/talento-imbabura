import { Link } from 'react-router-dom';

function Inicio() {
  return (
    <section aria-labelledby="titulo-inicio">
      <div className="row align-items-center g-4 mb-5">
        <div className="col-12 col-lg-7">
          <h1 id="titulo-inicio" className="fw-bold mb-3" style={{ color: '#1E293B' }}>
            Bolsa de Pasantías y Empleo de Imbabura
          </h1>
          <p className="lead mb-0" style={{ color: '#475569' }}>
            Conecta con empresas, instituciones y proyectos de la provincia. Postula evaluando tus
            competencias o publica vacantes para tu organización.
          </p>
        </div>

        <div className="col-12 col-lg-5 text-center">
          <img
            src="/img/banner-imbabura.svg"
            alt="Ilustración de las montañas de Imbabura representando la conexión laboral y de pasantías en la provincia"
            className="img-fluid rounded-3 shadow-sm"
            width="420"
            height="220"
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-md-6">
          <article className="card h-100 shadow-sm border-secondary-subtle rounded-3 p-4">
            <div className="card-body d-flex flex-column p-0">
              <div className="mb-3">
                <span
                  className="badge px-2 py-1"
                  style={{ backgroundColor: '#DBEAFE', color: '#1E40AF' }}
                >
                  PARA CANDIDATOS
                </span>
              </div>

              <h2 className="h4 fw-bold mb-3" style={{ color: '#1E293B' }}>
                Busco Pasantía o Empleo
              </h2>

              <p className="mb-4" style={{ color: '#475569' }}>
                Explora convocatorias activas, revisa las competencias técnicas requeridas y
                postula con tu ficha profesional sin depender de redes externas.
              </p>

              <div className="mt-auto">
                <Link
                  to="/ofertas"
                  className="btn fw-semibold text-white px-4 py-2"
                  style={{ backgroundColor: '#0B5ED7' }}
                >
                  Explorar ofertas
                </Link>
              </div>
            </div>
          </article>
        </div>

        <div className="col-12 col-md-6">
          <article className="card h-100 shadow-sm border-secondary-subtle rounded-3 p-4">
            <div className="card-body d-flex flex-column p-0">
              <div className="mb-3">
                <span
                  className="badge px-2 py-1"
                  style={{ backgroundColor: '#DCFCE7', color: '#166534' }}
                >
                  PARA RECLUTADORES
                </span>
              </div>

              <h2 className="h4 fw-bold mb-3" style={{ color: '#1E293B' }}>
                Busco Talento para mi Empresa
              </h2>

              <p className="mb-4" style={{ color: '#475569' }}>
                Publica ofertas de pasantías o empleo especificando jornada, vacantes y
                competencias clave para recibir postulaciones estructuradas.
              </p>

              <div className="mt-auto">
                <Link
                  to="/nueva"
                  className="btn fw-semibold px-4 py-2"
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: '#0B5ED7',
                    border: '2px solid #0B5ED7'
                  }}
                >
                  Publicar nueva oferta
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Inicio;