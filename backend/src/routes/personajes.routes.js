import express from "express";
import * as controller from "../controllers/personajes.controller.js";

const router = express.Router();

router.get("/", controller.getPersonajes);
router.get("/:id", controller.getPersonajeById);
router.post("/", controller.crearPersonaje);
router.put("/:id", controller.actualizarPersonaje);
router.delete("/:id", controller.eliminarPersonaje);

export default router;