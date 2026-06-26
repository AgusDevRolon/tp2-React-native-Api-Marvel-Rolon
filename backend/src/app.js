import express from 'express';
import cors from 'cors';
import personajesRoutes from './routes/personajes.routes.js';
import { connectDB } from './config/database.js';

const app = express();

// Conectar a la base de datos
connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/personajes", personajesRoutes);

export default app;