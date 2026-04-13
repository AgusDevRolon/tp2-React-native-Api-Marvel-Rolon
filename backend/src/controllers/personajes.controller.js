import personajesData from "../data/personajes.js";

let personajes = personajesData;
let idActual = 3;

//Get para listar a todos los personajes:
const getPersonajes = (req, res) => {
  res.json(personajes);
};

//Get por id para obtener un personaje por especifico:
const getPersonajeById = (req, res) => {
  const personaje = personajes.find(p => p.id == req.params.id);

  if (!personaje) {
    return res.status(404).json({ error: "No encontrado" });
  }

  res.json(personaje);
};

//Post para crear un nuevo personaje:
const crearPersonaje = (req, res) => {
  const { nombre, alias } = req.body;

  if (!nombre || !alias) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }

  const nuevo = {
    id: idActual++,
    ...req.body
  };

  personajes.push(nuevo);

  res.status(201).json(nuevo);
};

//Put para actualizar personaje:
const actualizarPersonaje = (req, res) => {
  const personaje = personajes.find(p => p.id == req.params.id);

  if (!personaje) {
    return res.status(404).json({ error: "No encontrado" });
  }

  Object.assign(personaje, req.body);

  res.json(personaje);
};

//Delete para eliminar personaje:
const eliminarPersonaje = (req, res) => {
  personajes = personajes.filter(p => p.id != req.params.id);

  res.json({ mensaje: "Eliminado" });
};

export {
  getPersonajes,
  getPersonajeById,
  crearPersonaje,
  actualizarPersonaje,
  eliminarPersonaje
};