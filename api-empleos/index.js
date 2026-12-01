const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

app.get('/', (req, res) => {
  res.json({ mensaje: 'API Talento Imbabura activa' });
});

app.get('/ofertas', async (req, res) => {
  try {
    const buscar = req.query.buscar;

    let consulta = supabase
      .from('ofertas')
      .select('*')
      .order('id', { ascending: true });

    if (buscar && buscar.trim() !== '') {
      const palabra = buscar.trim();
      consulta = consulta.or(
        `cargo.ilike.%${palabra}%,empresa.ilike.%${palabra}%,area_carrera.ilike.%${palabra}%,tipo_oferta.ilike.%${palabra}%`
      );
    }

    const { data, error } = await consulta;

    if (error) {
      console.error('Error de Supabase:', error);
      return res.status(500).json({ error: 'Error al consultar las ofertas', detalle: error.message });
    }

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.get('/ofertas/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const { data, error } = await supabase
      .from('ofertas')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      return res.status(404).json({ error: 'Oferta no encontrada' });
    }

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener el detalle de la oferta' });
  }
});

app.post('/ofertas', async (req, res) => {
  try {
    const {
      tipo_oferta,
      cargo,
      empresa,
      area_carrera,
      modalidad,
      jornada,
      competencias_requeridas,
      fecha_limite,
      vacantes,
      descripcion
    } = req.body;

    if (!tipo_oferta || !cargo || !empresa || !area_carrera || !modalidad || !jornada || !fecha_limite || !descripcion) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    if (!vacantes || vacantes < 1) {
      return res.status(400).json({ error: 'Debe existir al menos 1 vacante disponible' });
    }

    const hoy = new Date().toISOString().split('T')[0];
    if (fecha_limite < hoy) {
      return res.status(400).json({ error: 'La fecha límite no puede ser anterior a hoy' });
    }

    let listaCompetencias = competencias_requeridas;
    if (typeof competencias_requeridas === 'string') {
      listaCompetencias = competencias_requeridas.split(',').map((item) => item.trim());
    }

    if (!listaCompetencias || listaCompetencias.length === 0) {
      return res.status(400).json({ error: 'Debes ingresar al menos una competencia' });
    }

    const { data, error } = await supabase
      .from('ofertas')
      .insert([
        {
          tipo_oferta: tipo_oferta.trim(),
          cargo: cargo.trim(),
          empresa: empresa.trim(),
          area_carrera: area_carrera.trim(),
          modalidad: modalidad.trim(),
          jornada: jornada.trim(),
          competencias_requeridas: listaCompetencias,
          fecha_limite: fecha_limite,
          vacantes: parseInt(vacantes),
          descripcion: descripcion.trim()
        }
      ])
      .select()
      .single();

    if (error) {
      return res.status(500).json({ error: 'No se pudo guardar la oferta' });
    }

    res.status(201).json({
      mensaje: 'Oferta publicada correctamente',
      oferta: data
    });
  } catch (err) {
    res.status(500).json({ error: 'Error interno al publicar la oferta' });
  }
});

app.post('/postulaciones', async (req, res) => {
  try {
    const {
      oferta_id,
      nombre_completo,
      correo,
      telefono,
      nivel_formacion,
      carrera_especialidad,
      anios_experiencia,
      competencias_cumplidas,
      experiencia_proyectos,
      habilidades_blandas
    } = req.body;

    if (!oferta_id || !nombre_completo || !correo || !telefono || !nivel_formacion || !carrera_especialidad || !experiencia_proyectos || !habilidades_blandas) {
      return res.status(400).json({ error: 'Todos los campos del formulario son obligatorios' });
    }

    if (anios_experiencia === '' || anios_experiencia < 0) {
      return res.status(400).json({ error: 'Los años de experiencia no pueden ser negativos' });
    }

    if (!competencias_cumplidas || competencias_cumplidas.length === 0) {
      return res.status(400).json({ error: 'Debes marcar al menos una competencia' });
    }

    const { data: oferta, error: errorOferta } = await supabase
      .from('ofertas')
      .select('*')
      .eq('id', oferta_id)
      .single();

    if (errorOferta || !oferta) {
      return res.status(404).json({ error: 'La oferta no existe' });
    }

    if (oferta.vacantes <= 0) {
      return res.status(400).json({ error: 'Ya no quedan vacantes disponibles para esta oferta' });
    }

    const hoy = new Date().toISOString().split('T')[0];
    if (oferta.fecha_limite < hoy) {
      return res.status(400).json({ error: 'Esta convocatoria ya expiró' });
    }

    const { data: postulacionGuardada, error: errorGuardar } = await supabase
      .from('postulaciones')
      .insert([
        {
          oferta_id: parseInt(oferta_id),
          nombre_completo: nombre_completo.trim(),
          correo: correo.trim(),
          telefono: telefono.trim(),
          nivel_formacion: nivel_formacion.trim(),
          carrera_especialidad: carrera_especialidad.trim(),
          anios_experiencia: parseInt(anios_experiencia),
          competencias_cumplidas: competencias_cumplidas,
          experiencia_proyectos: experiencia_proyectos.trim(),
          habilidades_blandas: habilidades_blandas.trim()
        }
      ])
      .select()
      .single();

    if (errorGuardar) {
      return res.status(500).json({ error: 'Error al registrar la postulación' });
    }

    const cuposRestantes = oferta.vacantes - 1;
    await supabase
      .from('ofertas')
      .update({ vacantes: cuposRestantes })
      .eq('id', oferta_id);

    res.status(201).json({
      mensaje: 'Postulación enviada correctamente',
      postulacion: postulacionGuardada,
      vacantes_restantes: cuposRestantes
    });
  } catch (err) {
    res.status(500).json({ error: 'Error interno al procesar la postulación' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});