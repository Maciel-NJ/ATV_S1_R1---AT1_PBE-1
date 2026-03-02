import Categoria from '../models/categoria.js';
exports.criar = async (req, res) => {
  try {
    const categoria = await Categoria.create(req.body);
    res.status(201).json(categoria);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listar = async (req, res) => {
  const categorias = await Categoria.findAll();
  res.json(categorias);
};

exports.buscarPorId = async (req, res) => {
  const categoria = await Categoria.findByPk(req.params.id);
  res.json(categoria);
};

exports.atualizar = async (req, res) => {
  await Categoria.update(req.body, { where: { idCategoria: req.params.id }});
  res.json({ message: 'Categoria atualizada' });
};

exports.excluir = async (req, res) => {
  await Categoria.destroy({ where: { idCategoria: req.params.id }});
  res.json({ message: 'Categoria excluída' });
};


export default categoriaController;