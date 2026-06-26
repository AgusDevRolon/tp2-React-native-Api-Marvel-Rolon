import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Personaje = sequelize.define('Personaje', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  alias: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  universo: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Marvel'
  },
  poderes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'personajes',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});