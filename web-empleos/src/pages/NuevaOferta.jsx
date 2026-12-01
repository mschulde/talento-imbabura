import { useState } from 'react';
import MensajeAlerta from '../components/MensajeAlerta';

function NuevaOferta() {
  const [tipoOferta, setTipoOferta] = useState('Pasantía');
  const [cargo, setCargo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [areaCarrera, setAreaCarrera] = useState('');
  const [modalidad, setModalidad] = useState('Presencial');
  const [jornada, setJornada] = useState('Medio tiempo (4h)');
  const [competenciasTexto, setCompetenciasTexto] = useState('');
  const [fechaLimite, setFechaLimite] = useState('');
  const [vacantes, setVacantes] = useState('1');
  const [descripcion, setDescripcion] = useState('');

  const [errores, setErrores] = useState({});
  const [mensajeExito, setMensajeExito] = useState('');
  const [mensajeErrorApi, setMensajeErrorApi] = useState('');
  const [enviando, setEnviando] = useState(false);

  const obtenerListaCompetencias = () => {
    const partes = competenciasTexto.split(',');
    const listaLimpia = [];

    for (let i = 0; i < partes.length; i++) {
      const texto = partes[i].trim();
      if (texto !== '') {
        listaLimpia.push(texto);
      }
    }

    return listaLimpia;
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (cargo.trim().length < 3) {
      nuevosErrores.cargo = 'Ingresa el nombre del cargo (mínimo 3 caracteres).';
    }

    if (empresa.trim().length < 3) {
      nuevosErrores.empresa = 'Ingresa el nombre de la empresa o institución y cantón.';
    }

    if (areaCarrera.trim().length < 3) {
      nuevosErrores.areaCarrera = 'Indica el área profesional o carrera afín.';
    }

    const lista = obtenerListaCompetencias();
    if (lista.length === 0) {
      nuevosErrores.competenciasTexto =
        'Ingresa al menos una competencia separada por comas (ej. React, SQL, Git).';
    }

    const hoy = new Date().toISOString().split('T')[0];
    if (fechaLimite === '') {
      nuevosErrores.fechaLimite = 'Selecciona una fecha límite de convocatoria.';
    } else if (fechaLimite < hoy) {
      nuevosErrores.fechaLimite = 'La fecha límite no puede ser anterior a la fecha actual.';
    }

    if (vacantes === '' || parseInt(vacantes) < 1) {
      nuevosErrores.vacantes = 'Debe haber al menos 1 vacante disponible.';
    }

    if (descripcion.trim().length < 15) {
      nuevosErrores.descripcion = 'Escribe una descripción completa (mínimo 15 caracteres).';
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

    const listaCompetencias = obtenerListaCompetencias();

    try {
      const respuesta = await fetch('http://localhost:3000/ofertas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tipo_oferta: tipoOferta,
          cargo: cargo,
          empresa: empresa,
          area_carrera: areaCarrera,
          modalidad: modalidad,
          jornada: jornada,
          competencias_requeridas: listaCompetencias,
          fecha_limite: fechaLimite,
          vacantes: parseInt(vacantes),
          descripcion: descripcion
        })
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        let errorServidor = 'No se pudo publicar la oferta.';
        if (resultado.error) {
          errorServidor = resultado.error;
        }
        setMensajeErrorApi(errorServidor);
      } else {
        setMensajeExito('Oferta publicada con éxito. Ya aparece disponible en Explorar Ofertas.');
        setTipoOferta('Pasantía');
        setCargo('');
        setEmpresa('');
        setAreaCarrera('');
        setModalidad('Presencial');
        setJornada('Medio tiempo (4h)');
        setCompetenciasTexto('');
        setFechaLimite('');
        setVacantes('1');
        setDescripcion('');
        setErrores({});
      }
    } catch (err) {
      setMensajeErrorApi('Error de conexión con el servidor al publicar la oferta.');
    } finally {
      setEnviando(false);
    }
  };

  let textoBoton = 'Publicar oferta';
  if (enviando) {
    textoBoton = 'Publicando oferta...';
  }

  return (
    <section aria-labelledby="titulo-nueva-oferta">
      <div className="mb-4">
        <h1 id="titulo-nueva-oferta" className="fw-bold mb-1" style={{ color: '#1E293B' }}>
          Publicar Nueva Oferta
        </h1>
        <p style={{ color: '#475569' }}>
          Completa los datos de la vacante para que los candidatos de Imbabura puedan postular.
        </p>
      </div>

      <div className="card shadow-sm border-secondary-subtle rounded-3 p-4 p-md-5">
        <MensajeAlerta tipo="success" mensaje={mensajeExito} />
        <MensajeAlerta tipo="danger" mensaje={mensajeErrorApi} />

        <form onSubmit={manejarEnvio} noValidate>
          <div className="row g-3 mb-3">
            <div className="col-12 col-md-4">
              <label htmlFor="tipoOferta" className="form-label fw-semibold">
                Tipo de oferta *
              </label>
              <select
                id="tipoOferta"
                className="form-select"
                value={tipoOferta}
                onChange={(e) => setTipoOferta(e.target.value)}
              >
                <option value="Pasantía">Pasantía</option>
                <option value="Empleo">Empleo</option>
              </select>
            </div>

            <div className="col-12 col-md-8">
              <label htmlFor="cargo" className="form-label fw-semibold">
                Cargo o puesto *
              </label>
              <input
                id="cargo"
                type="text"
                className="form-control"
                placeholder="Ej. Desarrollador Frontend React"
                value={cargo}
                onChange={(e) => setCargo(e.target.value)}
              />
              {errores.cargo && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.cargo}
                </div>
              )}
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="empresa" className="form-label fw-semibold">
                Empresa o institución y cantón *
              </label>
              <input
                id="empresa"
                type="text"
                className="form-control"
                placeholder="Ej. ImbaTech Soluciones · Ibarra"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
              />
              {errores.empresa && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.empresa}
                </div>
              )}
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="areaCarrera" className="form-label fw-semibold">
                Área o carrera afín *
              </label>
              <input
                id="areaCarrera"
                type="text"
                className="form-control"
                placeholder="Ej. Ingeniería de Software / TI"
                value={areaCarrera}
                onChange={(e) => setAreaCarrera(e.target.value)}
              />
              {errores.areaCarrera && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.areaCarrera}
                </div>
              )}
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="modalidad" className="form-label fw-semibold">
                Modalidad *
              </label>
              <select
                id="modalidad"
                className="form-select"
                value={modalidad}
                onChange={(e) => setModalidad(e.target.value)}
              >
                <option value="Presencial">Presencial</option>
                <option value="Híbrido">Híbrido</option>
                <option value="Remoto">Remoto</option>
              </select>
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="jornada" className="form-label fw-semibold">
                Jornada laboral *
              </label>
              <select
                id="jornada"
                className="form-select"
                value={jornada}
                onChange={(e) => setJornada(e.target.value)}
              >
                <option value="Medio tiempo (4h)">Medio tiempo (4h)</option>
                <option value="Tiempo completo (8h)">Tiempo completo (8h)</option>
                <option value="Por horas">Por horas</option>
              </select>
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="vacantes" className="form-label fw-semibold">
                Número de vacantes *
              </label>
              <input
                id="vacantes"
                type="number"
                min="1"
                className="form-control"
                value={vacantes}
                onChange={(e) => setVacantes(e.target.value)}
              />
              {errores.vacantes && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.vacantes}
                </div>
              )}
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="fechaLimite" className="form-label fw-semibold">
                Fecha límite de postulación *
              </label>
              <input
                id="fechaLimite"
                type="date"
                className="form-control"
                value={fechaLimite}
                onChange={(e) => setFechaLimite(e.target.value)}
              />
              {errores.fechaLimite && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.fechaLimite}
                </div>
              )}
            </div>

            <div className="col-12 col-md-8">
              <label htmlFor="competenciasTexto" className="form-label fw-semibold">
                Competencias requeridas (separadas por comas) *
              </label>
              <input
                id="competenciasTexto"
                type="text"
                className="form-control"
                placeholder="Ej. React, Node.js, PostgreSQL, Git"
                value={competenciasTexto}
                onChange={(e) => setCompetenciasTexto(e.target.value)}
              />
              {errores.competenciasTexto && (
                <div className="text-danger small mt-1" role="alert">
                  {errores.competenciasTexto}
                </div>
              )}
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="descripcion" className="form-label fw-semibold">
              Descripción completa de la oferta *
            </label>
            <textarea
              id="descripcion"
              rows="4"
              className="form-control"
              placeholder="Detalla las actividades, requisitos adicionales y beneficios..."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            ></textarea>
            {errores.descripcion && (
              <div className="text-danger small mt-1" role="alert">
                {errores.descripcion}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-lg fw-semibold text-white px-4"
            style={{ backgroundColor: '#0B5ED7' }}
            disabled={enviando}
          >
            {textoBoton}
          </button>
        </form>
      </div>
    </section>
  );
}

export default NuevaOferta;