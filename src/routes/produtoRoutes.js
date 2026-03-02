import express from 'express';
import controller from '../controllers/produtoController.js';
import upload from '../middlewaresUpload.js';

const router = express.Router();

router.post('/produto/criar', upload.single('imagem'), controller.criar);
router.get('/produto/listar', controller.listar);
router.get('/produto/buscar/:id', controller.buscarPorId);
router.put('/produto/atualizar/:id', controller.atualizar);
router.delete('/produto/excluir/:id', controller.excluir);

export default ProdutoRouter;