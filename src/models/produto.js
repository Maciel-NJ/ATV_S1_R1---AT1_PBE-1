import { DataTypes } from 'sequelize';
import sequelize from '../config.js';
import Categoria from './categoria.js';

const Produto = sequelize.define('Produto', {
  idProduto: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  idCategoria: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  nomeProduto: {
    type: DataTypes.STRING,
    allowNull: false
  },
  valorProduto: {
    type: DataTypes.DECIMAL(10,2),
    allowNull: false
  },
  vinculoImagem: {
    type: DataTypes.STRING
  },
  dataCad: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'Produto',
  timestamps: false
});

Produto.belongsTo(Categoria, { foreignKey: 'idCategoria' });
Categoria.hasMany(Produto, { foreignKey: 'idCategoria' });

export default  Produto;