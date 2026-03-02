import {  } from "module";
import express from 'express';
import categoriaRoutes from './routes/categoriaRoutes.js';
import produtoRoutes from './routes/produtoRoutes.js';
import 'dotenv/config';

const app = express();


app.use(express.json());


app.use('/api/categorias', categoriaRoutes);
app.use('/api/produtos', produtoRoutes);

export default app;