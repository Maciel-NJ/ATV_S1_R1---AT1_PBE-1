import express from 'express';
const router = express.Router();
import controller from '../controllers/categoriaController.js';

router.post('/categoria/criar', controller.criar);
router.get('/categoria/listar', controller.listar);
router.get('/categoria/buscar/:id', controller.buscarPorId);
router.put('/categoria/atualizar/:id', controller.atualizar);
router.delete('/categoria/excluir/:id', controller.excluir);

export default router;