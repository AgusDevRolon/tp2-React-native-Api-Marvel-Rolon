import express from 'express';
import cors from 'cors';
import personajesRoutes from './routes/personajes.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/personajes", personajesRoutes);

export default app;