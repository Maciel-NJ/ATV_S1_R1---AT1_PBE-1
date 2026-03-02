import express from 'express';
import ProdutoRouter from './routes/produtoRoutes.js';
import path from 'path';
import 'dotenv/config';


const app = express();

app.use('/', ProdutoRouter);
app.use('/', categoriaRoutes);

app.listen(process.env.SERVER_PORT, () => {
    console.log(`Servidor rodando em http://localhost:${process.env.SERVER_PORT}`);
})