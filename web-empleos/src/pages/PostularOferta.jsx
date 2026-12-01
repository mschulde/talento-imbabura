import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MensajeAlerta from '../components/MensajeAlerta';

function PostularOferta() {
  const { id } = useParams();
  const [oferta, setOferta] = useState(null);
  const [cargando, setCargando] = useState(true);

  const [nombreCompleto, setNombreCompleto] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [nivelFormacion, setNivelFormacion] = useState('Estudiante universitario');
  const [carreraEspecialidad, setCarreraEspecialidad] = useState('');
  const [aniosExperiencia, setAniosExperiencia] = useState('0');
  const [competenciasCumplidas, setCompetenciasCumplidas] = useState([]);
  const [experienciaProyectos, setExperienciaProyectos] = useState('');
  const [habilidadesBlandas, setHabilidadesBlandas] = useState('');

  const [errores, setErrores] = useState({});
  const [mensajeExito, setMensajeExito] = useState('');
  const [mensajeErrorApi, setMensajeErrorApi] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    const cargarOferta = async () => {
      try {
        const respuesta = await fetch('http://localhost:3000/ofertas/' + id);
        if (respuesta.ok) {
          const datos = await respuesta.json();
          setOferta(datos);
        }
      } catch (err) {
        setMensajeErrorApi('Error al cargar los datos de la oferta.');
      } finally {
        setCargando(false);
      }
    };

    cargarOferta();
  }, [id]);

  const alternarCompetencia = (competencia) => {
    if (competenciasCumplidas.includes(competencia)) {
      const nuevaLista = [];
      for (let i = 0; i < competenciasCumplidas.length; i++) {
        if (competenciasCumplidas[i] !== competencia) {
          nuevaLista.push(competenciasCumplidas[i]);
        }
      }
      setCompetenciasCumplidas(nuevaLista);
    } else {
      setCompetenciasCumplidas([...competenciasCumplidas, competencia]);
    }
  };

  const esSoloNumeros = (texto) => {
    for (let i = 0; i < texto.length; i++) {
      const letra = texto[i];
      if (letra < '0' || letra > '9') {
        return false;
      }
    }
    return true;
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (nombreCompleto.trim().length < 4) {
      nuevosErrores.nombreCompleto = 'Ingresa tu nombre (mínimo 4 caracteres).';
    }

    const correoLimpio = correo.trim();
    if (!correoLimpio.includes('@') || !correoLimpio.includes('.') || correoLimpio.includes(' ')) {
      nuevosErrores.correo = 'Ingresa un correo electrónico válido (ejemplo@dominio.com).';
    }

    const telefonoLimpio = telefono.trim();
    if (telefonoLimpio.length !== 10 || !esSoloNumeros(telefonoLimpio)) {
      nuevosErrores.telefono = 'El teléfono debe tener exactamente 10 dígitos numéricos.';
    }

    if (carreraEspecialidad.trim().length < 3) {
      nuevosErrores.carreraEspecialidad = 'Indica tu carrera o especialidad técnica.';
    }

    if (aniosExperiencia === '' || parseInt(aniosExperiencia) < 0) {
      nuevosErrores.aniosExperiencia = 'Los años de experiencia deben ser 0 o más.';
    }

    if (competenciasCumplidas.length === 0) {
      nuevosErrores.competencias = 'Selecciona al menos una competencia técnica que domines.';
    }

    if (experienciaProyectos.trim().length < 15) {
      nuevosErrores.experienciaProyectos =
        'Describe brevemente tu experiencia o proyectos (mínimo 15 caracteres).';
    }

    if (habilidadesBlandas.trim().length < 10) {
      nuevosErrores.habilidadesBlandas =
        'Describe tus habilidades blandas (mínimo 10 caracteres).';
    }

    setErrores(nuevosErrores);

    const listaClavesErrores = Object.keys(nuevosErrores);
    if (listaClavesErrores.length === 0) {
      return true;
    } else {
      return false;
    }
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setMensajeExito('');
    setMensajeErrorApi('');

    if (!validarFormulario()) {
      return;
    }

    setEnviando(true);

    try {
      const respuesta = await fetch('http://localhost:3000/postulaciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          oferta_id: parseInt(id),
          nombre_completo: nombreCompleto,
          correo: correo,
          telefono: telefono,
          nivel_formacion: nivelFormacion,
          carrera_especialidad: carreraEspecialidad,
          anios_experiencia: parseInt(aniosExperiencia),
          competencias_cumplidas: competenciasCumplidas,
          experiencia_proyectos: experienciaProyectos,
          habilidades_blandas: habilidadesBlandas
        })
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        let errorServidor = 'No se pudo enviar la postulación.';
        if (resultado.error) {
          errorServidor = resultado.error;
        }
        setMensajeErrorApi(errorServidor);
      } else {
        setMensajeExito(
          'Postulación enviada con éxito para ' +
            oferta.cargo +
            '. Vacantes restantes: ' +
            resultado.vacantes_restantes +
            '.'
        );
        setNombreCompleto('');
        setCorreo('');
        setTelefono('');
        setNivelFormacion('Estudiante universitario');
        setCarreraEspecialidad('');
        setAniosExperiencia('0');
        setCompetenciasCumplidas([]);
        setExperienciaProyectos('');
        setHabilidadesBlandas('');
        setErrores({});
        setOferta({ ...oferta, vacantes: resultado.vacantes_restantes });
      }
    } catch (err) {
      setMensajeErrorApi('Error de conexión con el servidor al enviar la postulación.');
    } finally {
      setEnviando(false);
    }
  };

  if (cargando) {
    return <MensajeAlerta tipo="info" mensaje="Cargando..." />;
  }

  if (!oferta) {
    return <MensajeAlerta tipo="danger" mensaje="No se encontró la oferta para postular." />;
  }

  const hoy = new Date().toISOString().split('T')[0];
  const bloqueada = oferta.vacantes <= 0 || oferta.fecha_limite < hoy;

  let mensajeBloqueo = '';
  if (bloqueada && !mensajeExito) {
    mensajeBloqueo =
      'Esta oferta ya no admite postulaciones porque no tiene vacantes o venció su plazo.';
  }

  let textoBoton = 'Confirmar postulación';
  if (enviando) {
    textoBoton = 'Enviando postulación...';
  }

  return (
    <section aria-labelledby="titulo-postular">
      <div className="mb-3">
        <Link
          to={'/oferta/' + oferta.id}
          className="fw-semibold text-decoration-none"
          style={{ color: '#0B5ED7' }}
        >
          ← Volver al detalle de la oferta
        </Link>
      </div>

      <div className="card shadow-sm border-secondary-subtle rounded-3 p-4 p-md-5">
        <h1 id="titulo-postular" className="h2 fw-bold mb-1" style={{ color: '#1E293B' }}>
          Postulación: {oferta.cargo}
        </h1>
        <p className="fw-semibold mb-4" style={{ color: '#0B5ED7' }}>
          {oferta.empresa} · Vacantes disponibles: {oferta.vacantes}
        </p>

        <MensajeAlerta tipo="success" mensaje={mensajeExito} />
        <MensajeAlerta tipo="danger" mensaje={mensajeErrorApi} />
        <MensajeAlerta tipo="warning" mensaje={mensajeBloqueo} />

        <form onSubmit={manejarEnvio} noValidate>
          <div className="row g-3 mb-4">
            <div className="col-12 col-md-6">
              <label htmlFor="nombreCompleto" className="form-label fw-semibold">
                Nombre completo *
              </label>
              <input
                id="nombreCompleto"
                type="text"
                className="form-control"
                value={nombreCompleto}
                onChange={(e) => setNombreCompleto(e.target.value)}
                disabled={bloqueada}
              />
              {errores.nombreCompleto && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.nombreCompleto}
                </div>
              )}
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="correo" className="form-label fw-semibold">
                Correo electrónico *
              </label>
              <input
                id="correo"
                type="email"
                className="form-control"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                disabled={bloqueada}
              />
              {errores.correo && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.correo}
                </div>
              )}
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="telefono" className="form-label fw-semibold">
                Teléfono (10 dígitos) *
              </label>
              <input
                id="telefono"
                type="tel"
                maxLength="10"
                className="form-control"
                placeholder="0991234567"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                disabled={bloqueada}
              />
              {errores.telefono && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.telefono}
                </div>
              )}
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="nivelFormacion" className="form-label fw-semibold">
                Nivel de formación *
              </label>
              <select
                id="nivelFormacion"
                className="form-select"
                value={nivelFormacion}
                onChange={(e) => setNivelFormacion(e.target.value)}
                disabled={bloqueada}
              >
                <option value="Estudiante universitario">Estudiante universitario</option>
                <option value="Egresado / Titulado">Egresado / Titulado</option>
                <option value="Técnico / Tecnólogo">Técnico / Tecnólogo</option>
                <option value="Autodidacta / Empírico">Autodidacta / Empírico</option>
              </select>
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="aniosExperiencia" className="form-label fw-semibold">
                Años de experiencia *
              </label>
              <input
                id="aniosExperiencia"
                type="number"
                min="0"
                className="form-control"
                value={aniosExperiencia}
                onChange={(e) => setAniosExperiencia(e.target.value)}
                disabled={bloqueada}
              />
              {errores.aniosExperiencia && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.aniosExperiencia}
                </div>
              )}
            </div>

            <div className="col-12">
              <label htmlFor="carreraEspecialidad" className="form-label fw-semibold">
                Carrera o especialidad *
              </label>
              <input
                id="carreraEspecialidad"
                type="text"
                className="form-control"
                placeholder="Ej. Ingeniería de Software, Contabilidad, Diseño Gráfico..."
                value={carreraEspecialidad}
                onChange={(e) => setCarreraEspecialidad(e.target.value)}
                disabled={bloqueada}
              />
              {errores.carreraEspecialidad && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.carreraEspecialidad}
                </div>
              )}
            </div>
          </div>

          <fieldset className="border rounded-3 p-3 mb-4" style={{ backgroundColor: '#F8FAFC' }}>
            <legend className="float-none w-auto px-2 fs-6 fw-bold">
              Marca las competencias requeridas que dominas ({competenciasCumplidas.length} de{' '}
              {oferta.competencias_requeridas.length}) *
            </legend>

            <div className="row g-2">
              {oferta.competencias_requeridas.map((comp, index) => {
                const checkId = 'comp-' + index;
                return (
                  <div key={index} className="col-12 col-sm-6 col-md-4">
                    <div className="form-check">
                      <input
                        id={checkId}
                        type="checkbox"
                        className="form-check-input"
                        checked={competenciasCumplidas.includes(comp)}
                        onChange={() => alternarCompetencia(comp)}
                        disabled={bloqueada}
                      />
                      <label htmlFor={checkId} className="form-check-label">
                        {comp}
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>

            {errores.competencias && (
              <div className="text-danger small mt-2" role="alert">
                {errores.competencias}
              </div>
            )}
          </fieldset>

          <div className="mb-3">
            <label htmlFor="experienciaProyectos" className="form-label fw-semibold">
              Experiencia laboral o proyectos realizados *
            </label>
            <textarea
              id="experienciaProyectos"
              rows="3"
              className="form-control"
              placeholder="Detalla tus prácticas, trabajos previos o proyectos académicos destacados..."
              value={experienciaProyectos}
              onChange={(e) => setExperienciaProyectos(e.target.value)}
              disabled={bloqueada}
            ></textarea>
            {errores.experienciaProyectos && (
              <div className="text-danger small mt-1" role="alert">
                {errores.experienciaProyectos}
              </div>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="habilidadesBlandas" className="form-label fw-semibold">
              Habilidades blandas y disponibilidad *
            </label>
            <textarea
              id="habilidadesBlandas"
              rows="3"
              className="form-control"
              placeholder="Ej. Trabajo en equipo, comunicación asertiva, disponibilidad inmediata en horario matutino..."
              value={habilidadesBlandas}
              onChange={(e) => setHabilidadesBlandas(e.target.value)}
              disabled={bloqueada}
            ></textarea>
            {errores.habilidadesBlandas && (
              <div className="text-danger small mt-1" role="alert">
                {errores.habilidadesBlandas}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-lg fw-semibold text-white px-4"
            style={{ backgroundColor: '#0B5ED7' }}
            disabled={bloqueada || enviando}
          >
            {textoBoton}
          </button>
        </form>
      </div>
    </section>
  );
}

export default PostularOferta;