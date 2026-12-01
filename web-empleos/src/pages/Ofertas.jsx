import { useState, useEffect } from 'react';
import TarjetaOferta from '../components/TarjetaOferta';
import MensajeAlerta from '../components/MensajeAlerta';

function Ofertas() {
  const [ofertas, setOfertas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarOfertas = async (textoBuscar = '') => {
    setCargando(true);
    setError('');

    try {
      let url = 'http://localhost:3000/ofertas';
      if (textoBuscar.trim() !== '') {
        url = 'http://localhost:3000/ofertas?buscar=' + encodeURIComponent(textoBuscar.trim());
      }

      const respuesta = await fetch(url);
      if (!respuesta.ok) {
        throw new Error('No se pudieron cargar las ofertas');
      }

      const datos = await respuesta.json();
      setOfertas(datos);
    } catch (err) {
      setError('Error al cargar los datos. Verifica que el servidor Express esté encendido.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarOfertas();
  }, []);

  const manejarBuscar = (e) => {
    e.preventDefault();
    cargarOfertas(busqueda);
  };

  const manejarLimpiar = () => {
    setBusqueda('');
    cargarOfertas('');
  };

  let mensajeCarga = '';
  if (cargando) {
    mensajeCarga = 'Cargando...';
  }

  let mensajeVacio = '';
  if (!cargando && !error && ofertas.length === 0) {
    mensajeVacio = 'No se encontraron ofertas que coincidan con tu búsqueda.';
  }

  return (
    <section aria-labelledby="titulo-ofertas">
      <div className="mb-4">
        <h1 id="titulo-ofertas" className="fw-bold mb-1" style={{ color: '#1E293B' }}>
          Ofertas de Pasantías y Empleo
        </h1>
        <p style={{ color: '#475569' }}>
          Explora las convocatorias disponibles en Imbabura o filtra por cargo, empresa o área.
        </p>
      </div>

      <form onSubmit={manejarBuscar} className="row g-2 mb-4" role="search">
        <div className="col-12 col-md-8">
          <label htmlFor="campo-busqueda" className="visually-hidden">
            Buscar ofertas por cargo, empresa, área o tipo
          </label>
          <input
            id="campo-busqueda"
            type="text"
            className="form-control form-control-lg"
            placeholder="Buscar por cargo, empresa, área o tipo (ej. Software, Pasantía, Otavalo)..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="col-6 col-md-2 d-grid">
          <button
            type="submit"
            className="btn btn-lg fw-semibold text-white"
            style={{ backgroundColor: '#0B5ED7' }}
          >
            Buscar
          </button>
        </div>

        <div className="col-6 col-md-2 d-grid">
          <button
            type="button"
            onClick={manejarLimpiar}
            className="btn btn-lg btn-outline-secondary fw-semibold"
          >
            Limpiar
          </button>
        </div>
      </form>

      <MensajeAlerta tipo="info" mensaje={mensajeCarga} />
      <MensajeAlerta tipo="danger" mensaje={error} />
      <MensajeAlerta tipo="warning" mensaje={mensajeVacio} />

      {!cargando && !error && ofertas.length > 0 && (
        <>
          <p className="small fw-semibold mb-3" style={{ color: '#475569' }}>
            Mostrando {ofertas.length} convocatoria(s)
          </p>
          <div className="row g-4">
            {ofertas.map((oferta) => (
              <div key={oferta.id} className="col-12 col-md-6 col-lg-4">
                <TarjetaOferta oferta={oferta} />
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Ofertas;