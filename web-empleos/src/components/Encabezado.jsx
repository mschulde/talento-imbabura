import { NavLink, Link } from 'react-router-dom';

function Encabezado() {
  const obtenerClaseEnlace = (estado) => {
    if (estado.isActive) {
      return 'nav-link active fw-bold text-white text-decoration-underline';
    } else {
      return 'nav-link text-white';
    }
  };

  return (
    <header>
      <nav
        className="navbar navbar-expand-lg navbar-dark py-3 shadow-sm"
        style={{ backgroundColor: '#0B5ED7' }}
        aria-label="Navegación principal"
      >
        <div className="container">
          <Link className="navbar-brand fw-bold fs-4" to="/">
            Talento Imbabura
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menuPrincipal"
            aria-controls="menuPrincipal"
            aria-expanded="false"
            aria-label="Abrir menú de navegación"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menuPrincipal">
            <ul className="navbar-nav ms-auto gap-lg-3">
              <li className="nav-item">
                <NavLink to="/" end className={obtenerClaseEnlace}>
                  Inicio
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/ofertas" className={obtenerClaseEnlace}>
                  Explorar Ofertas
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/nueva" className={obtenerClaseEnlace}>
                  Publicar Oferta
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Encabezado;