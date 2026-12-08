'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class DrawItem extends Model {
    static associate(models) {
      DrawItem.belongsTo(models.Draw, {
        foreignKey: 'draw_id',
        as: 'draw'
      });
      DrawItem.belongsTo(models.User, {
        foreignKey: 'user_id',
        as: 'user'
      });
    }
  }
  DrawItem.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    draw_id: { type: DataTypes.INTEGER, allowNull: false },
    number: { type: DataTypes.INTEGER, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: true }
  }, {
    sequelize,
    modelName: 'DrawItem',
    tableName: 'DrawItems',
    timestamps: true
  });
  return DrawItem;
};