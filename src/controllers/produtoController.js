import Produto from '../models/produto.js';
import Categoria from '../models/categoria.js';

exports.criar = async (req, res) => {
  try {
    const produto = await Produto.create({
      ...req.body,
      vinculoImagem: req.file ? req.file.filename : null
    });
    res.status(201).json(produto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listar = async (req, res) => {
  const produtos = await Produto.findAll({ include: Categoria });
  res.json(produtos);
};

exports.buscarPorId = async (req, res) => {
  const produto = await Produto.findByPk(req.params.id, { include: Categoria });
  res.json(produto);
};

exports.atualizar = async (req, res) => {
  await Produto.update(req.body, { where: { idProduto: req.params.id }});
  res.json({ message: 'Produto atualizado' });
};

exports.excluir = async (req, res) => {
  await Produto.destroy({ where: { idProduto: req.params.id }});
  res.json({ message: 'Produto excluído' });
};


export default produtoController;