import { Personaje } from '../models/Personaje.js';

const parsePoderes = (poderesStr) => {
  if (!poderesStr) return null;
  try {
    return JSON.parse(poderesStr);
  } catch (e) {
    return null;
  }
};

const getPersonajes = async (req, res) => {
  try {
    const personajes = await Personaje.findAll({
      order: [['id', 'ASC']]
    });

    // Convertir poderes manualmente
    const personajesFormateados = personajes.map(personaje => {
      const data = personaje.toJSON();
      data.poderes = parsePoderes(data.poderes);
      return data;
    });

    res.json(personajesFormateados);
  } catch (error) {
    console.error('Error obteniendo personajes:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const getPersonajeById = async (req, res) => {
  try {
    const personaje = await Personaje.findByPk(req.params.id);

    if (!personaje) {
      return res.status(404).json({ error: "Personaje no encontrado" });
    }

    const data = personaje.toJSON();
    data.poderes = parsePoderes(data.poderes);
    res.json(data);
  } catch (error) {
    console.error('Error obteniendo personaje:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const crearPersonaje = async (req, res) => {
  try {
    const { nombre, alias, descripcion, url, universo, poderes } = req.body;

    if (!nombre || !alias) {
      return res.status(400).json({ error: "Nombre y alias son obligatorios" });
    }

    if (url && !url.startsWith("http")) {
      return res.status(400).json({ error: "URL inválida" });
    }

    const nuevoPersonaje = await Personaje.create({
      nombre,
      alias,
      descripcion: descripcion || null,
      url: url || null,
      universo: universo || 'Marvel',
      poderes: poderes ? JSON.stringify(poderes) : null
    });

    const data = nuevoPersonaje.toJSON();
    data.poderes = parsePoderes(data.poderes);
    res.status(201).json(data);
  } catch (error) {
    console.error('Error creando personaje:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const actualizarPersonaje = async (req, res) => {
  try {
    const { nombre, alias, descripcion, url, universo, poderes } = req.body;

    const personaje = await Personaje.findByPk(req.params.id);

    if (!personaje) {
      return res.status(404).json({ error: "Personaje no encontrado" });
    }

    if (url && !url.startsWith("http")) {
      return res.status(400).json({ error: "URL inválida" });
    }

    await personaje.update({
      nombre,
      alias,
      descripcion: descripcion || null,
      url: url || null,
      universo: universo || 'Marvel',
      poderes: poderes ? JSON.stringify(poderes) : null
    });

    const data = personaje.toJSON();
    data.poderes = parsePoderes(data.poderes);
    res.json(data);
  } catch (error) {
    console.error('Error actualizando personaje:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const eliminarPersonaje = async (req, res) => {
  try {
    const personaje = await Personaje.findByPk(req.params.id);

    if (!personaje) {
      return res.status(404).json({ error: "Personaje no encontrado" });
    }

    await personaje.destroy();
    res.json({ mensaje: "Personaje eliminado correctamente" });
  } catch (error) {
    console.error('Error eliminando personaje:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export {
  getPersonajes,
  getPersonajeById,
  crearPersonaje,
  actualizarPersonaje,
  eliminarPersonaje
};