import { DataTypes } from 'sequelize';
import sequelize from '../config.js';

const Categoria = sequelize.define('Categoria', {
  idCategoria: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  descricaoCategoria: {
    type: DataTypes.STRING,
    allowNull: false
  },
  dataCad: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'Categoria',
  timestamps: false
});

export default Categoria;