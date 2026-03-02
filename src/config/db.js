// na pasta db.js devemos ter a configuração do banco de dados, utilizando o Sequelize para conectar ao MySQL.

import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();  

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
    process.env.DB_PASS,
    {
    host: process.env.DB_HOST,
    dialect: 'mysql2'
  }
);
